# Geliştirme Durumu

Son güncelleme: 2026-11-27

## Konum ve ortam

- Proje: `~/Projects/museum-of-me` (iCloud senkronizasyonu dışında). Masaüstündeki eski kopya taşındı; Masaüstünde kopya yok.
- Tasarım kaynağı: `~/Desktop/design` (salt okunur, değiştirilmez).
- `.npmrc` ile npm'in ağ üzerinden yaptığı güncelleme/audit kontrolleri kapatıldı. `npm run` komutları bu sayede saniyeler içinde biter.

## Aşamalar

| Faz | Branch | Durum |
|---|---|---|
| 1 — Depo incelemesi | — | Tamamlandı |
| 2 — Tasarım analizi | — | Tamamlandı |
| 3 — Proje kurulumu | `feature/project-setup` | Tamamlandı, `main`'e merge edildi, branch silindi |
| 4 — Tasarım sistemi | `feature/design-system` | Tamamlandı, merge edildi, branch silindi |
| 4b — Veri katmanı | `feature/data-layer` | Tamamlandı, merge edildi, branch silindi |
| 5 — Landing | `feature/landing-page` | Tamamlandı (merge aşamasında) |
| 6 — Kimlik doğrulama | `feature/auth` | Bekliyor |
| 7 — Müze yönetimi | `feature/museum-management` | Bekliyor |
| 8 — Salon yönetimi | `feature/exhibition-management` | Bekliyor |
| 9 — Anılar | `feature/memories` | Bekliyor |
| 10 — Ziyaretçi deneyimi | `feature/visitor-experience` | Bekliyor |
| 11 — Keşfet | `feature/explore` | Bekliyor |
| 12 — Profil | `feature/profile` | Bekliyor |
| 13 — Responsive ve erişilebilirlik | `feature/responsive-accessibility` | Bekliyor |
| 14 — Dokümantasyon ve lisans | `feature/documentation` | Bekliyor |

## Tamamlanan işler (özet)

- **Tasarım sistemi:** shadcn primitifleri token'larla yeniden biçimlendirildi; atomlar, moleküller (Frame + Placard, FormField, Byline, StatList, StateCard), ConfirmDialog.
- **Veri katmanı:** `src/data/seed.ts` (8 kurgusal müze), IndexedDB tabanlı mock servisler (auth, müze, salon, anı, ziyaretçi defteri, profil, görsel). Sahiplik kontrolleri ve zincirleme silme testlerle doğrulandı.
- **Landing:** hero duvarı, salon planlı önizleme, öne çıkan müzeler, nasıl çalışır, özellikler, kategori filtreli keşif, CTA, footer, mobil menü, 404. Masaüstü/tablet/mobil tarayıcıda doğrulandı; konsol hatası, kırık görsel ve yatay taşma yok.

## Sıradaki aşama

Faz 6 — Kimlik doğrulama (`feature/auth`): oturum deposu, giriş/kayıt/şifre sıfırlama sayfaları, korumalı rotalar, uygulama menüsü ve mobil sekme çubuğu.

## Son test sonuçları

| Kontrol | Sonuç |
|---|---|
| `npm run typecheck` | Geçti |
| `npm run lint` | Geçti (0 uyarı) |
| `npm test` | 30/30 test geçti |
| `npm run build` | Geçti (sayfalar tembel yüklenen ayrı parçalar) |
| Tarayıcı doğrulaması | Landing ve 404: 3 kırılımda sorun yok (Playwright + Chrome, geçici betik) |

## Açık hatalar

Yok.

## Git ve GitHub

- Depo: https://github.com/zeynepbass/museum-of-me (public, Türkçe açıklama ve 10 topic ayarlandı).
- `main` uzak depoyla senkron.
- Commit yazarları: kullanıcının yapılandırılmış Git kimliği ve her özellikte bir commit için şeffaf `Claude <noreply@anthropic.com>` yazar kimliği.

## Backend durumu

Gerçek backend yok. Planlanan yapı:
- Veri: tarayıcıda IndexedDB (`idb-keyval`) üzerinde merkezi mock servis katmanı. Veriler yalnızca o tarayıcıda saklanır.
- Kimlik doğrulama: mock. Şifreler gerçek bir sunucuda doğrulanmaz; üretim için güvenli değildir.
- Görsel yükleme: tarayıcıda yeniden boyutlandırılıp IndexedDB'de saklanır; sunucuya yükleme yoktur.

Gerçek backend gerektiren noktalar: kimlik doğrulama ve oturum, şifre sıfırlama e-postası, görsel depolama (CDN), müzelerin kullanıcılar arasında paylaşılması, ziyaretçi sayaçları ve beğeniler, ziyaretçi defteri.

## Sonraki oturumda devam

```bash
cd ~/Projects/museum-of-me
git status && git branch
npm run check
```
