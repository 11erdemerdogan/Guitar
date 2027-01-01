# SYNTARA — Marka Dili, Basın Kiti, Vaka Analizi & Sunum Taslağı

## 1. Marka Dili Rehberi (`/brand-voice`)
- **Hitap:** Samimi, teşvik edici ve doğrudan **"sen"** dili.
- **Cümle yapısı:** Kısa, net, teknik terimi ilk geçtiği yerde sadeleştiren anlatım.
- **Ton:** Karmaşık müzik teorisini korkutmayan, merak uyandıran modern stüdyo dili.
- **Kullan:** "Dokun ve dinle", "Adım adım ustalaş", "Kendi hızında çalış", "%100 ücretsiz".
- **Kaçın:** "Devrim niteliğinde", "Karmaşık kurulum", aşırı ünlem veya agresif satış dili.

## 2. Basın Kiti (`/press-kit`)
- **İsim:** SYNTARA
- **Kısa Tanım:** Tarayıcıda çalışan, %100 ücretsiz ve kurulumsuz interaktif 3D müzik & enstrüman öğrenme stüdyosu.
- **Logo Dosyaları:** `public/syntara-logo.png` (256×256 PNG), `public/syntara-logo.webp` (128×128 WebP, 16 KB).
- **Resmi Renk Paleti:**
  - Neon Yeşil (Birincil): `#00e653`
  - Elektrik Cyan (İkincil): `#00d9ff`
  - Retro Kırmızı (Vurgu): `#ff2a3c`
  - Karbon-Zümrüt (Koyu Zemin): `#050a08`
  - Stüdyo Kağıdı (Açık Zemin): `#f2f7f4`
- **Tipografi:** `Inter` (arayüz & gövde), `JetBrains Mono` (notalar, BPM, sayılar).

## 3. Vaka Analizi (`/case-study`)
- **Problem:** Yeni başlayanlar 2D diyagramlar ve düz metinlerle enstrümanın anatomisini, tel/perde ilişkisini ve doğru ses karakterini kavramakta zorlanıyor; mevcut uygulamalar ise ücretli duvarlar ve ağır kurulumlar istiyor.
- **Çözüm:** WebGL/Three.js tabanlı 9 etkileşimli 3D enstrüman, 10 adımlı gerçekçi Web Audio ses motoru (FluidR3_GM + hız katmanı + round-robin + oda yankısı + fiziksel modelleme yedeği), 8 bölümlü 64 görevli müfredat ve çevrimdışı çalışan PWA mimarisi geliştirildi.
- **Ölçülen Sonuçlar:**
  - Logo görseli `1.9 MB` → `16 KB` (**%99,2** küçültme)
  - Ana uygulama JS paketi `1,682 KB` → `131 KB` (`40.8 KB` gzip)
  - `npm audit --omit=dev`: **0 bilinen güvenlik açığı**
  - Tüm çekirdek özellikler **0 ₺**, reklamsız ve izleyicisiz.

## 4. 9 Slaytlık Sunum Taslağı (`/pitch-deck`)
1. **Kapak:** SYNTARA — 3D Müzik & Enstrüman Stüdyosu.
2. **Problem:** Statik PDF/videolarla enstrüman öğrenmenin zorluğu ve yüksek abonelik maliyetleri.
3. **Çözüm:** Tarayıcıda tek tıkla açılan 3D etkileşimli öğrenme stüdyosu.
4. **Enstrümanlar:** Akustik, Klasik, Elektro, Bas Gitar, Saz, Ud, Piyano, Ney, Klarnet (9 enstrüman).
5. **Ses Teknolojisi:** Çok katmanlı FluidR3_GM örnekleri, konvolüsyon yankı ve kabin IR simülasyonu.
6. **Öğrenme Akışı:** 8 bölüm, 64 görev, Quiz, SRS bilgi kartları, günlük seri ve Pomodoro odak sayacı.
7. **Mühendislik & Güvenlik:** Rolldown code-splitting, Service Worker offline mod, sıkı CSP, WCAG AA kontrast.
8. **Yol Haritası:** Saz/Ud/Piyano/Ney/Klarnet için özel dersler, CC0 çoklu velocity WAV paketleri, özel pratik listeleri.
9. **Çağrı:** `https://11erdemerdogan.github.io/Guitar/` adresinde hemen ücretsiz dene.
