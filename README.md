# MUSEUM OF ME

> *Hayatın. Hikâyen. Müzen.*

**MUSEUM OF ME**, hayatındaki önemli anları, anıları, deneyimleri, öğrendiklerini ve hedeflerini salon salon gezilebilen kişisel bir dijital müzeye dönüştüren bir web uygulamasıdır.

**Canlı demo:** [zeynepbass.github.io/museum-of-me/](https://zeynepbass.github.io/museum-of-me/)

![Açılış sayfası](docs/screenshots/landing.jpg)

## Nedir?

Sıradan bir profil sayfası, blog ya da fotoğraf galerisi değildir. Uygulama bir müze gibi düşünülmüştür:

- **Müze:** Her kullanıcının bir müzesi vardır. Müze, sahibi yayınlayana kadar yalnızca ona görünür.
- **Salon:** Müze, hayatın bölümlerine göre salonlara ayrılır (çocukluk, yolculuklar, ilk iş…). Her salonun kendi duvar rengi vardır.
- **Anı (eser):** Her anı, duvara asılı bir eser gibi çerçevede ve yanında bir müze duvar etiketiyle sergilenir.
- **Ziyaretçi:** Başkaları müzeyi salon salon gezer, beğenir, paylaşır ve ziyaretçi defterine not bırakır.

## Ne işe yarar?

| Bölüm | Ne yapar? |
|---|---|
| **Açılış sayfası** | Uygulamayı tanıtır, öne çıkan müzeleri ve kategorileri gösterir. |
| **Kayıt / Giriş** | Hesap oluşturma, giriş, çıkış ve şifre sıfırlama. |
| **Editör (Stüdyo)** | Müzeni oluşturup düzenlediğin yer: müze bilgileri, kapak görseli, salonlar ve anılar. Salonlar ve anılar sürükle-bırak ile sıralanır. |
| **Müze sayfası** | Ziyaretçilerin gördüğü sayfa: kapak, salon planı, salon bantları, galeri, zaman çizgisi ve ziyaretçi defteri. |
| **Sergi salonu** | Bir salonun anılarını tam ekranda tek tek gezme (ok tuşlarıyla da çalışır). |
| **Keşfet** | Diğer kullanıcıların müzelerini arama, kategoriye göre filtreleme ve sıralama. |
| **Profil** | Profil bilgileri, sosyal bağlantılar, istatistikler ve kendi müzene kısayol. |

| Müze sayfası | Sergi salonu | Editör |
|---|---|---|
| ![Müze sayfası](docs/screenshots/museum.jpg) | ![Sergi salonu](docs/screenshots/exhibition.jpg) | ![Editör](docs/screenshots/studio.jpg) |

## Dil ve yerelleştirme

- Arayüzün tamamı Türkçedir: sayfalar, formlar, bildirimler, hata mesajları, ekran okuyucu etiketleri ve örnek müzeler.
- Tarihler, sayılar ve göreli zamanlar `tr-TR` biçimiyle gösterilir (örneğin *Temmuz 2014*, *1.284*).
- Arama, Türkçe İ/i ve I/ı harflerine duyarlıdır; isimlere gelen ekler ünlü uyumuna göre yazılır (*Defne'nin*, *Umut'un*).
- Örnek müzelerdeki kişiler kurgusaldır, içerikler Türkiye'den anılarla hazırlanmıştır.

## Kurulum

Gereksinim: **Node.js 22** veya üzeri.

```bash
git clone https://github.com/zeynepbass/museum-of-me.git
cd museum-of-me
npm install
npm run dev
```

Uygulama `http://localhost:5173` adresinde açılır. Ortam değişkeni gerekmez.

## Nasıl kullanılır?

1. **Giriş yap ya da kayıt ol.** Hazır örnek müzeyi denemek için demo hesabı kullanabilirsin:
   - E-posta: `defne@ornek.com`
   - Şifre: `Muze2026!`

   Giriş sayfasındaki "demo hesabını kullan" bağlantısı bu bilgileri forma otomatik doldurur.
2. **Müzeni oluştur.** Yeni hesapla girdiğinde müze oluşturma sayfası açılır. Ad, açıklama, kategori ve kapak görseli seç.
3. **Salon ekle.** Editörde "Yeni salon" ile bir salon aç, adını ve duvar rengini belirle.
4. **Anı ekle.** Salonu seç, anı ekle: görsel (hazır görsellerden, dosyadan ya da sürükle-bırak ile), tarih, yer ve duvar etiketi yaz. Bir anıyı "öne çıkan" olarak işaretleyebilir ya da başka bir salona taşıyabilirsin.
5. **Sırala.** Salonları ve anıları sürükleyerek (ya da klavyeyle) istediğin sıraya koy.
6. **Yayınla.** Üst çubuktaki anahtarla müzeni herkese aç. Yayından kaldırınca müze yeniden yalnızca sana görünür.
7. **Gez ve paylaş.** Müze sayfasından salonlara gir, bağlantıyı paylaş. **Keşfet** sayfasından diğer müzeleri ziyaret et.

Örnek verileri sıfırlamak için tarayıcının geliştirici araçlarından `museum-of-me` IndexedDB veritabanını ve `museum-of-me:session` localStorage kaydını silmek yeterlidir.

## Komutlar

| Komut | Açıklama |
|---|---|
| `npm run dev` | Geliştirme sunucusunu başlatır |
| `npm run build` | Üretim derlemesi alır (`dist/`) |
| `npm run preview` | Derleme çıktısını yerelde sunar |
| `npm test` | Testleri çalıştırır |
| `npm run lint` | Kod kalitesi kontrolü (oxlint) |
| `npm run typecheck` | TypeScript tip kontrolü |
| `npm run check` | Tip kontrolü, lint, test ve derlemeyi sırayla çalıştırır |

## Teknolojiler

React 19, TypeScript, Vite, Tailwind CSS 4, shadcn/ui (Radix), React Router 7, TanStack Query, Zustand, React Hook Form + Zod, dnd-kit, IndexedDB (`idb-keyval`), Vitest ve Testing Library.

## Proje yapısı

```
src/
├── app/          Uygulama kabuğu: rotalar, yerleşimler, sağlayıcılar
├── components/   Ortak arayüz bileşenleri (atom, molekül, organizma, şablon ve ui)
├── features/     Özellikler: kimlik doğrulama (auth), açılış (landing), editör (studio), müze (museum),
│                 sergi (exhibition), anılar (memories), keşfet (explore), profil (profile)
├── services/     Tarayıcıda çalışan veri katmanı (IndexedDB)
├── data/         Örnek veri
├── hooks/, lib/, utils/, store/, types/   Yardımcılar, oturum deposu ve tipler
```

## Önemli not: Sunucu yok

Bu proje şu an **gerçek bir sunucu kullanmaz**. Tüm veriler tarayıcının IndexedDB'sinde saklanır; yalnızca o tarayıcıda ve o cihazda durur, kullanıcılar arasında paylaşılmaz. Kimlik doğrulama demo amaçlıdır ve güvenli değildir; şifre sıfırlama e-postası gönderilmez, sıfırlama bağlantısı ekranda gösterilir. Servis katmanı ileride gerçek bir sunucu API'siyle değiştirilebilecek şekilde ayrılmıştır.

## Lisans

Bu proje **tescilli bir lisansla** korunur; açık kaynak değildir. Tüm hakları saklıdır. Ayrıntılar için [LICENSE](LICENSE) dosyasına bakın.

Crimson Text ve DM Sans yazı tipleri SIL Open Font License 1.1 ile lisanslıdır; lisans metinleri `src/assets/fonts/` klasöründedir.
