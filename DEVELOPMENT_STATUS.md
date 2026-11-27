# Geliştirme Durumu

Son güncelleme: 2026-11-27

## Konum

Proje iCloud senkronizasyonu nedeniyle yaşanan performans sorunları yüzünden `~/Desktop/museum-of-me` konumundan `~/Projects/museum-of-me` konumuna taşındı. Git geçmişi, `feature/project-setup` branch'i ve tüm çalışma dosyaları korundu. `node_modules` artık iCloud dışında.

## Tamamlanan aşamalar

- Faz 1 — Depo incelemesi
- Faz 2 — Tasarım klasörü analizi (`~/Desktop/design`)

## Devam eden aşama

Faz 3 — Proje kurulumu (`feature/project-setup`)

Yazılan ama henüz doğrulanmamış dosyalar:
- Vite + React + TypeScript 5.9 (strict), Tailwind v4, shadcn/ui primitifleri, oxlint, Vitest yapılandırması
- `src/app` (providers, router iskeleti, layout), `src/types/domain.ts`, `src/utils` (+ testler), `src/index.css` (tasarım token'ları), `src/styles/fonts.css`, `src/assets/fonts`

## Test sonuçları

| Kontrol | Durum |
|---|---|
| TypeScript (`npm run typecheck`) | Yeni konumda henüz çalıştırılmadı |
| Lint (`npm run lint`) | Eski konumda hatasız; yeni konumda yeniden çalıştırılmalı |
| Vitest (`npm test`) | `include` düzeltmesinden sonra henüz çalıştırılmadı |
| Build (`npm run build`) | Henüz çalıştırılmadı |

## Açık hatalar

- `src/components/ui/dialog.tsx`, henüz var olmayan `@/components/ui/button` modülünü içe aktarıyor; tasarım sistemi aşamasında Button eklenince çözülecek (tip kontrolünü bozabilir).

## Git durumu

- `main`: `f65f306 chore: initialize repository`
- `feature/project-setup`: commit edilmemiş değişiklikler mevcut
- GitHub deposu (`zeynepbass/museum-of-me`) henüz oluşturulmadı; public olarak oluşturulması onaylandı

## Sonraki adımlar

```bash
cd ~/Projects/museum-of-me
npm run typecheck && npm run lint && npm test && npm run build
```

1. Hataları düzelt, kurulumu commit et, `main`'e merge et, GitHub deposunu oluştur ve push et.
2. Sırayla: design-system, landing-page, auth, museum-management, exhibition-management, memories, visitor-experience, explore, profile, responsive-accessibility, documentation (README + lisans).

## Backend gereksinimleri

Gerçek backend yok. Kimlik doğrulama, veri saklama ve görsel yükleme tarayıcıda (IndexedDB) mock olarak uygulanacak.
