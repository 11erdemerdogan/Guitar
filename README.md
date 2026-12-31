# Guitar 3D Studio

İnteraktif **3D müzik aleti öğrenme stüdyosu** (MVP: Akustik, Klasik, Elektro ve Bas Gitar).

## Özellikler

- **4 Prosedürel 3D Gitar:** React Three Fiber + Three.js ile dış `.glb` dosyasına bağımlı olmadan oluşturulan Akustik, Klasik, Elektro ve Bas Gitar modelleri.
- **3D Parça Keşfi:** 360° kamera kontrolü, tıklanabilir anatomi parçaları, bilgi kartları ve **patlatılmış görünüm (exploded view)**.
- **İnteraktif Çalım ve Teori:** 3D tellere tıklayarak/tarayarak çalma, **15 açık/bare akor**, **5 gam kalıbı** (Majör, Minör, Majör/Minör Pentatonik, Blues), **C-D-E ↔ Do-Re-Mi** geçişi.
- **Rehberli Dersler:** 4 adım adım ders ve animasyonlu akor geçiş demoları.
- **Quiz ve Alıştırma:** Parça bulma (3D tıklama), nota tanıma, akor tanıma ve kulak eğitimi.
- **Hibrit Ses Motoru:** Web Audio API Karplus-Strong fiziksel tel sentezi + isteğe bağlı sample önbelleği + enstrümana özel efekt zinciri (EQ, overdrive, kompresyon, reverb).
- **TR / EN ve Yerel İlerleme:** Türkçe varsayılan + İngilizce geçişi ve `localStorage` ile ders/quiz skor kaydı.

## Geliştirme

```bash
npm install
npm run dev
```

## Test & Derleme

```bash
npx tsc --noEmit
npx vitest run
npm run build
```

## Yeni Enstrüman Ekleme

`src/instruments/types.ts` içindeki `InstrumentDefinition` sözleşmesini uygulayıp `src/instruments/registry.ts` üzerinden kaydetmeniz yeterlidir.
