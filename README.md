# MUSEUM OF ME

> *Your life. Your story. Your museum.*

**MUSEUM OF ME**, insanların hayatlarındaki önemli anları, anıları, deneyimleri, öğrendiklerini ve hedeflerini interaktif dijital müzelere dönüştürmelerini sağlayan kişisel bir müze platformudur.

![Açılış sayfası](docs/screenshots/landing.jpg)

## İçindekiler

- [Ürünün amacı](#ürünün-amacı)
- [Özellikler](#özellikler)
- [Ekran görüntüleri](#ekran-görüntüleri)
- [Teknolojiler](#teknolojiler)
- [Kurulum](#kurulum)
- [Komutlar](#komutlar)
- [Demo hesap](#demo-hesap)
- [Mimari](#mimari)
- [Klasör yapısı](#klasör-yapısı)
- [Tasarım uygulaması](#tasarım-uygulaması)
- [Mock veri ve backend durumu](#mock-veri-ve-backend-durumu)
- [Test ve kalite kontrolü](#test-ve-kalite-kontrolü)
- [Bilinen eksikler](#bilinen-eksikler)
- [Gelecek geliştirmeler](#gelecek-geliştirmeler)
- [Lisans](#lisans)

## Ürünün amacı

MUSEUM OF ME sıradan bir profil sayfası, blog ya da fotoğraf galerisi değildir. Kullanıcı hayatını **salonlara** ayırır (çocukluk, yolculuklar, ilk iş, öğrendikleri, hedefleri). Her anı, duvara asılı bir eser gibi paspartulu bir çerçevede ve yanında bir **müze duvar etiketiyle** sergilenir. Ziyaretçiler bu müzeyi bir sergi gibi salon salon gezer.

Temel ilkeler:

- **Duvar ve eser metaforu:** Her anı bir eser, her bölüm kendi duvar renginde bir salondur.
- **Kat planı:** Müzenin yapısı küçük bir salon planıyla tek bakışta görülür.
- **Sessiz hareket:** Tek orkestre edilmiş an, salonlar arası 520 ms'lik duvar rengi geçişidir.
- **Kullanıcının kontrolü:** Müze, sahibi yayınlayana kadar yalnızca ona görünür.

## Özellikler

### Landing sayfası

- Duvara asılı eserlerden oluşan editoryal hero alanı.
- Salon planlı bordo müze önizlemesi.
- "Bu ay sergide" öne çıkan müzeler.
- Üç adımda "Nasıl çalışır" bölümü ve özellik listesi.
- Kategori filtreli keşif bölümü, CTA bandı ve footer.
- Mobilde hamburger menü.

### Kimlik doğrulama (mock)

- Kayıt, giriş, çıkış, şifremi unuttum ve yeni şifre belirleme.
- Zod ile form doğrulama, satır içi hata mesajları ve şifre gücü göstergesi.
- "Beni hatırla": işaretliyse localStorage, değilse sessionStorage kullanılır.
- Korumalı rotalar, `?redirect=` ile istenen sayfaya geri dönüş ve misafir rotaları.

### Müze yönetimi

- Hesap başına bir müze oluşturma.
- Ad, açıklama, karşılama metni ve kategori düzenleme.
- Kapak görseli: hazır görseller, dosya seçme ya da sürükle-bırak.
- Yayınla/yayından kaldır (herkese açık / gizli), önizleme, onay penceresiyle müze silme.

### Salon (sergi) yönetimi

- Salon ekleme, düzenleme ve silme (içindeki anılarla birlikte).
- Beş duvar rengi: fildişi, bordo, yeşil pas, adaçayı, okra.
- İsteğe bağlı salon kapağı.
- **Sürükle-bırak sıralama:** fare, dokunmatik ve klavye desteği; Türkçe ekran okuyucu duyuruları; iyimser güncelleme ve hata durumunda geri alma.

### Anılar

- Anı ekleme, düzenleme ve silme.
- Görsel yükleme: tarayıcıda 1600 px'e küçültülür, JPG/PNG/WEBP, en fazla 10 MB.
- Ay/yıl tarihi (gelecek tarih engellenir), yer, duvar etiketi (280 karakter) ve görsel alt metni.
- Anıyı başka salona taşıma ve "öne çıkan" olarak işaretleme.
- Salon içinde sürükle-bırak sıralama.
- Editördeki yükleme alanına bırakılan görsel doğrudan yeni bir anı açar.
- Mobilde düzenleyici alttan açılan bir sayfa olarak gösterilir.

### Ziyaretçi deneyimi

- **Müze sayfası:**
  - Kapak ve bilgi kartı; beğen, paylaş ve düzenle eylemleri.
  - Karşılama metni ve salon planı.
  - Her salon için kendi duvar renginde bir bant.
  - Öne çıkan anı, dönüm noktaları zaman çizgisi, başarılar, hedefler ve öğrenme yolculuğu.
  - Salona göre filtrelenen galeri ve lightbox.
  - Ziyaretçi defteri.
- **Sergi salonu (tam ekran):**
  - Duvar rengi geçişi ve salon ilerleme göstergesi.
  - Büyük eser ve duvar etiketi.
  - Önceki/sonraki anı (← → tuşlarıyla da), büyütme, küçük resim şeridi.
  - Salonun zaman çizgisi ve önceki/sonraki salona geçiş.
- Gizli ya da olmayan müzede tasarlanmış bir "Bu müze kapalı" sayfası gösterilir.

### Keşfet

- Müze adı, açıklama, salon başlığı ve kişi adına göre arama.
- Sayılı kategori filtreleri ve sıralama (en çok ziyaret edilen, en yeni, en çok beğenilen, en çok salonu olan).
- Arama, kategori ve sıralama URL'de tutulur; sonuçlar paylaşılabilir.
- Haftanın müzesi, yeni açılanlar, popüler salonlar ve tüm müzeler.
- Sonuç yok ve yükleniyor durumları.

### Profil

- Profil fotoğrafı, ad, kullanıcı adı, biyografi, konum ve sosyal bağlantılar.
- İstatistikler, kişisel müze kartı ve yayındaki sergiler.
- Profil düzenleme formu.
- Ziyaretçi görünümü (`/u/:kullaniciadi`).

## Ekran görüntüleri

| Müze sayfası | Salon bantları |
|---|---|
| ![Müze sayfası](docs/screenshots/museum.jpg) | ![Salon bantları](docs/screenshots/museum-rooms.jpg) |

| Sergi salonu | Müze editörü |
|---|---|
| ![Sergi salonu](docs/screenshots/exhibition.jpg) | ![Müze editörü](docs/screenshots/studio.jpg) |

| Keşfet | Profil |
|---|---|
| ![Keşfet](docs/screenshots/explore.jpg) | ![Profil](docs/screenshots/profile.jpg) |

| Giriş | Mobil müze | Mobil salon | Mobil editör |
|---|---|---|---|
| ![Giriş](docs/screenshots/login.jpg) | ![Mobil müze](docs/screenshots/mobile-museum.jpg) | ![Mobil salon](docs/screenshots/mobile-exhibition.jpg) | ![Mobil editör](docs/screenshots/mobile-studio.jpg) |

## Teknolojiler

| Alan | Teknoloji |
|---|---|
| Arayüz | React 19, TypeScript 5.9 (strict) |
| Derleme | Vite 8 |
| Stil | Tailwind CSS 4 ve shadcn/ui (Radix tabanlı, yeniden biçimlendirildi). Bileşenlerde yalnızca Tailwind sınıfları kullanılır; tek CSS dosyası Tailwind'in giriş dosyası `src/index.css` (tasarım token'ları `@theme`, font tanımları ve `@apply` ile yazılmış temel stiller) |
| Yönlendirme | React Router 7 (rota bazlı code splitting) |
| Sunucu durumu | TanStack Query 5 |
| İstemci durumu | Zustand (yalnızca oturum için) |
| Formlar | React Hook Form + Zod |
| Sürükle-bırak | dnd-kit |
| İkonlar | Lucide React |
| Yerel veri | IndexedDB (`idb-keyval`) |
| Test | Vitest, Testing Library, jsdom, fake-indexeddb |
| Lint | oxlint (React, jsx-a11y, import ve TypeScript kuralları) |

## Kurulum

Gereksinim: **Node.js 22** veya üzeri.

```bash
git clone https://github.com/zeynepbass/museum-of-me.git
cd museum-of-me
npm install
npm run dev
```

Uygulama `http://localhost:5173` adresinde açılır.

**Ortam değişkenleri:** Uygulama şu an herhangi bir ortam değişkenine ihtiyaç duymaz. Veriler tarayıcıda saklanır. Gerçek bir API eklendiğinde adres `VITE_API_URL` gibi bir değişkenle verilmelidir.

> **macOS notu:** Proje klasörünü iCloud ile senkronize edilen Masaüstü veya Belgeler klasörlerine koymayın. Binlerce `node_modules` dosyası senkronizasyona girdiğinde derleme ve test araçları dakikalarca bekleyebilir.

## Komutlar

| Komut | Açıklama |
|---|---|
| `npm run dev` | Geliştirme sunucusu |
| `npm run typecheck` | TypeScript kontrolü |
| `npm run lint` | oxlint (uyarılar da hata sayılır) |
| `npm test` | Vitest testleri |
| `npm run test:watch` | Testleri izleme modunda çalıştırır |
| `npm run build` | Production build (`dist/`) |
| `npm run preview` | Build çıktısını yerelde sunar |
| `npm run check` | Tip kontrolü, lint, test ve build'i sırayla çalıştırır |

## Demo hesap

Örnek müzeyi düzenlemek için:

- **E-posta:** `defne@ornek.com`
- **Şifre:** `Muze2026!`

Giriş sayfasındaki "demo hesabını kullan" bağlantısı bu bilgileri forma doldurur. Diğer örnek hesaplar (`emre@ornek.com`, `selin@ornek.com` vb.) aynı şifreyi kullanır. Tüm kişiler, müzeler ve anılar kurgusaldır.

Örnek verileri sıfırlamak için tarayıcının geliştirici araçlarından `museum-of-me` IndexedDB veritabanını ve `museum-of-me:session` localStorage kaydını silmek yeterlidir.

## Mimari

**Feature-Based Architecture** ile **Atomic Design** birlikte kullanılır:

- **`components/`** — Özellikten bağımsız, yeniden kullanılabilir arayüz parçaları:
  - **atoms:** Wordmark, RoomNumeral, Badge, Chip, Avatar, form kontrolleri, ResponsiveImage.
  - **molecules:** Artwork (Frame + Placard), FormField, Byline, StatList, Alert.
  - **organisms:** SiteHeader, FloorPlan, Lightbox, SortableList, ImagePicker, ConfirmDialog.
  - **templates:** ErrorPage, PageLoader.
  - **ui:** shadcn/ui primitifleri.
- **`features/`** — Her özellik kendi sayfalarını, bileşenlerini, sorgu/mutasyon hook'larını ve Zod şemalarını barındırır.
- **`services/`** — Veri erişimi. Bileşenler servisleri doğrudan çağırmaz, TanStack Query hook'ları üzerinden kullanır. Servisler sahiplik kontrolü yapar ve Türkçe mesajlı `ServiceError` fırlatır.
- **`data/`** — Merkezi örnek veri (`seed.ts`).

Bilinçli kararlar:

- **Global durum yalnızca oturum içindir** (Zustand). Sunucu verisi TanStack Query önbelleğinde tutulur.
- **Sıralama iyimser güncellenir**, hata olursa önceki sıraya dönülür.
- **Keşfet durumu URL'de** tutulur; paylaşılabilir ve geri tuşuyla uyumludur.
- **Her rota ayrı bir parça** olarak tembel yüklenir.
- **Hesap başına bir müze** vardır. Tasarım (profil, "Müzem", editör) tek müze üzerine kuruludur.
- Brifte anılar için istenen **kategori**, tasarıma uygun olarak anının ait olduğu **salon** ile karşılanır.
- **Duvar rengi** salon verisinin bir alanıdır (`wallColor`); renk, metin ve numara tonları `lib/wallColors.ts` içinde tek yerden yönetilir.

## Klasör yapısı

```
src/
├── app/              Uygulama kabuğu: sağlayıcılar, rotalar, korumalar, yerleşimler, hata sayfaları
├── assets/fonts/     Crimson Text ve DM Sans (SIL OFL lisanslı)
├── components/
│   ├── atoms/
│   ├── molecules/
│   ├── organisms/
│   ├── templates/
│   └── ui/           shadcn/ui primitifleri (tasarım token'larıyla)
├── data/             Merkezi örnek veri
├── features/
│   ├── auth/         Giriş, kayıt, şifre sıfırlama, oturum
│   ├── exhibition/   Salon formu, mutasyonlar, tam ekran sergi salonu
│   ├── explore/      Keşfet sayfası
│   ├── landing/      Açılış sayfası
│   ├── memories/     Anı formu ve mutasyonları
│   ├── museum/       Müze sayfası, ziyaretçi bileşenleri, sorgular
│   ├── profile/      Profil ve ziyaretçi profili
│   └── studio/       Müze editörü ve müze oluşturma
├── hooks/            Ortak hook'lar (paylaşım, görsel yükleme, medya sorgusu…)
├── lib/              Token eşlemeleri, kategori etiketleri, görsel yardımcıları
├── services/         IndexedDB tabanlı mock servis katmanı
├── store/            Oturum deposu (Zustand)
├── test/             Test kurulumu ve yardımcıları
├── types/            Alan tipleri
└── utils/            Tarih, Roma rakamı, Türkçe ek, slug, sıralama yardımcıları
public/images/        Tasarım paketinden gelen özgün görseller ve 800 px varyantları
docs/screenshots/     README görüntüleri
```

## Tasarım uygulaması

Arayüz, onaylanmış MUSEUM OF ME tasarım paketine (ekranlar, tasarım sistemi, HTML prototip) göre uygulandı:

- **Token'lar:** Renkler, tip ölçeği (12–88 px), 4 px tabanlı boşluk, köşe yarıçapları (frame 2 px, control 6 px, panel 10 px, pill), `shadow-hang` ve `shadow-float`. Kırılım noktaları: mobil < 640 px, tablet 640–1024 px, masaüstü > 1024 px.
- **Tipografi:** Başlık ve etiketlerde Crimson Text, arayüzde DM Sans. Fontlar projeyle birlikte gelir.
- **Görseller:** Tasarım paketindeki 20 özgün görsel kullanıldı. Kırık bağlantı ya da stok fotoğraf yoktur.
- **Mobil düzenler** masaüstünün küçültülmüş hali değildir:
  - Giriş yapmış kullanıcılar için alt sekme çubuğu.
  - Salon duvarları ve öne çıkan müzeler yatay, snap'li şeritlere dönüşür.
  - Editörde salon listesi yatay şerit, düzenleyici alttan açılan sayfa olur.

**Erişilebilirlik:**

- Tüm rotalar axe-core (WCAG 2.1 A/AA) ile masaüstü ve mobilde tarandı; ihlal yok.
- Görünür odak halkası, "İçeriğe geç" bağlantısı, etiketli form alanları ve `aria-describedby` ile bağlı hata mesajları.
- Lightbox kapandığında odak tetikleyiciye döner.
- `prefers-reduced-motion` açıkken salon geçişi ve diğer animasyonlar kapanır.

Tasarımdan bilinçli sapma: Açık duvar renklerinde (adaçayı, okra) ikincil metin, tasarımdaki Ash tonuyla WCAG AA eşiğinin altında kalıyordu (3,1–3,4:1). Bu duvarlar için daha koyu bir ton tanımlandı (≥ 4,5:1). Bu karar `src/lib/contrast.test.ts` ile korunuyor.

## Mock veri ve backend durumu

**Bu projede gerçek bir backend yoktur.** Servis katmanı ileride bir REST API ile değiştirilebilecek şekilde ayrılmıştır. Bileşenler yalnızca `features/*/api` hook'larını kullanır.

| Konu | Şu anki durum | Gerçek backend'de gerekenler |
|---|---|---|
| Veri saklama | Tarayıcının IndexedDB'si. Veriler yalnızca o tarayıcıda ve o cihazda durur; kullanıcılar arasında paylaşılmaz. | Veritabanı ve REST/GraphQL API |
| Kimlik doğrulama | **Mock.** Şifreler tarayıcıda SHA-256 ile özetlenip yerelde saklanır. Bu güvenli bir kimlik doğrulama **değildir**. | Sunucu tarafı kimlik doğrulama, güvenli oturum çerezleri veya token'lar, hız sınırlama |
| Şifre sıfırlama | E-posta gönderilmez. Sıfırlama bağlantısı ekranda "Demo sürümü" notuyla gösterilir. Bağlantı 30 dakika geçerlidir. | E-posta servisi, sunucuda tek kullanımlık token |
| Görsel yükleme | Görsel tarayıcıda yeniden boyutlandırılıp JPEG olarak IndexedDB'ye yazılır; sunucuya yüklenmez. | Nesne depolama (S3 vb.) ve CDN, sunucu tarafı doğrulama |
| Ziyaretçi sayısı, beğeniler, ziyaretçi defteri | Yerel veritabanında; ziyaret, oturum başına bir kez sayılır. | Sunucu tarafı sayaçlar, kötüye kullanım koruması, moderasyon |
| Paylaşım | Web Share API veya panoya kopyalama. Bağlantılar başka bir cihazda yalnızca o cihazda aynı veri varsa açılır. | Herkese açık barındırma |

Servisler küçük bir rastgele gecikmeyle (180–400 ms) çalışır; böylece yükleniyor durumları gerçekçi biçimde görünür.

## Test ve kalite kontrolü

- **87 Vitest testi**. Kapsam:
  - Servis kuralları: sahiplik, görünürlük, zincirleme silme, sıralama.
  - Kimlik doğrulama akışları, müze/salon/anı CRUD'u, iyimser sıralama ve geri alma.
  - Ziyaretçi deneyimi: beğeni, galeri, lightbox odağı, ok tuşları.
  - Keşfet URL durumu, profil formu, Türkçe ek yardımcıları ve kontrast regresyonu.
- **Lint:** `console` kullanımı, `any`, kullanılmayan değişkenler, döngüsel import'lar ve erişilebilirlik kuralları hata olarak işaretlenir.
- **Tarayıcı doğrulaması:**
  - Tüm rotalar Playwright + Chrome ile masaüstü, tablet ve mobilde tarandı: konsol hatası, kırık görsel ve yatay taşma yok.
  - Gerçek tarayıcıda denenen akışlar: sürükle-bırak (fare ve klavye), gerçek dosya yükleme, şifre sıfırlama → giriş → çıkış.

## Bilinen eksikler

- Veriler cihazlar ve kullanıcılar arasında paylaşılmaz (bkz. backend durumu).
- Hesap başına yalnızca bir müze oluşturulabilir.
- Dönüm noktaları, başarılar, hedefler ve öğrenme yolculuğu örnek veride vardır ve müze sayfasında gösterilir; ancak editörde bunları düzenleyen bir arayüz henüz yoktur.
- Editörde aynı anda birden fazla görsel yüklenemez; her bırakma bir anı açar.
- Bir düzenleme panelindeki kaydedilmemiş değişiklikler, başka bir öğe seçildiğinde uyarı vermeden atılır. Üst çubuk kaydedilmemiş değişiklikleri gösterir.
- Arayüz yalnızca Türkçedir; hero cümlesi ve slogan tasarım gereği İngilizcedir.
- Uçtan uca testler (Playwright) depoya dahil değildir; tarayıcı doğrulaması geliştirme sırasında geçici betiklerle yapıldı.

## Gelecek geliştirmeler

- Gerçek API, kimlik doğrulama ve görsel depolama.
- Dönüm noktaları, hedefler, başarılar ve öğrenme yolculuğu için editör bölümleri.
- Çoklu görsel yükleme ve otomatik görsel optimizasyonu (WebP/AVIF).
- Ziyaretçi defteri moderasyonu ve bildirimler.
- Depoya dahil uçtan uca testler ve CI iş akışı.
- Çok dilli arayüz.

## Lisans

Bu proje **tescilli bir lisansla** korunur; açık kaynak değildir. Tüm hakları saklıdır. Kullanım izni için hak sahibine yazılı olarak başvurulmalıdır. Ayrıntılar için [LICENSE](LICENSE) dosyasına bakın.

Projede kullanılan Crimson Text ve DM Sans yazı tipleri SIL Open Font License 1.1 ile lisanslıdır. Lisans metinleri `src/assets/fonts/` klasöründedir.
