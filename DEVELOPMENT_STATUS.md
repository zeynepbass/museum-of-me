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
| 4 — Tasarım sistemi | `feature/design-system` | Devam ediyor |
| 5 — Landing | `feature/landing-page` | Bekliyor |
| 6 — Kimlik doğrulama | `feature/auth` | Bekliyor |
| 7 — Müze yönetimi | `feature/museum-management` | Bekliyor |
| 8 — Salon yönetimi | `feature/exhibition-management` | Bekliyor |
| 9 — Anılar | `feature/memories` | Bekliyor |
| 10 — Ziyaretçi deneyimi | `feature/visitor-experience` | Bekliyor |
| 11 — Keşfet | `feature/explore` | Bekliyor |
| 12 — Profil | `feature/profile` | Bekliyor |
| 13 — Responsive ve erişilebilirlik | `feature/responsive-accessibility` | Bekliyor |
| 14 — Dokümantasyon ve lisans | `feature/documentation` | Bekliyor |

## Faz 4 — Tasarım sistemi (devam ediyor)

Tamamlananlar:
- shadcn primitifleri (dialog, dropdown, sheet, switch, checkbox, label, tooltip, toast, button) tasarım token'larıyla yeniden biçimlendirildi.
- Atomlar: Wordmark, RoomNumeral, Badge, Chip, Avatar, Skeleton, Spinner, Input, Textarea, Select, ResponsiveImage.
- Moleküller: Frame + Placard (Artwork), FormField, Byline, StatList, SectionHead, StateCard / EmptyWall.
- Organizma: ConfirmDialog.
- Salon duvar rengi temaları (`src/lib/wallColors.ts`).

Kalan:
- Tasarım görsellerinin `public/images` altına kopyalanması ve 800 px varyantları.
- Commit, merge, branch silme.

## Son test sonuçları

| Kontrol | Sonuç |
|---|---|
| `npm run typecheck` | Geçti |
| `npm run lint` | Geçti (0 uyarı) |
| `npm test` | 14/14 test geçti |
| `npm run build` | Faz 3 sonunda geçti; Faz 4 için yeniden çalıştırılacak |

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
