import type { OtherInstrumentLesson } from './types';

export const NEY_LESSONS: OtherInstrumentLesson[] = [
  {
    id: 'ney-1-breath',
    instrumentId: 'ney',
    order: 1,
    level: 'beginner',
    title: { tr: 'Başpare & İlk Temiz Nefes', en: 'Mouthpiece & First Tone' },
    goal: { tr: 'Uzun ve sakin bir nefes sesi üret', en: 'Produce a calm, steady tone' },
    summary: {
      tr: 'Neyde güçlü üflemek değil, dudak açısını doğru kurup ince ve sakin bir hava akımı göndermek önemlidir.',
      en: 'A clear ney sound comes from a gentle, angled stream of air rather than blowing hard.',
    },
    steps: {
      tr: [
        '3D neyde başpare (mouthpiece) bölümünü yakından incele.',
        'Derin diyafram nefesi al ve omuzlarını serbest bırak.',
        'Tek bir Re4 sesini titremeden uzatmayı dene.',
      ],
      en: [
        'Zoom in on the ney mouthpiece (başpare).',
        'Take a relaxed breath with low shoulders.',
        'Hold a single calm D4 tone steadily.',
      ],
    },
    tip: {
      tr: 'İlk günlerde hafif baş dönmesi normaldir; sık sık kısa mola vererek çalış.',
      en: 'Short breaks keep your breath steady and relaxed when starting out.',
    },
    focusPartId: 'mouthpiece',
    demoLabel: { tr: 'Uzun Re4 Nefesini Dinle', en: 'Listen to Sustained D4' },
    demoNotes: [{ label: 'Re4', midi: 62, durationSec: 2.6 }],
    demoGapMs: 400,
    quiz: {
      question: {
        tr: 'Neyden temiz ses çıkarmak için en doğru yaklaşım hangisidir?',
        en: 'What produces the cleanest initial tone on a ney?',
      },
      options: {
        tr: ['Çok sert üflemek', 'İnce, sakin ve açılı nefes', 'Tüm delikleri açık bırakmak'],
        en: ['Blowing as hard as possible', 'A gentle, angled air stream', 'Uncovering all holes'],
      },
      correctIndex: 1,
    },
  },
  {
    id: 'ney-2-holes',
    instrumentId: 'ney',
    order: 2,
    level: 'beginner',
    title: { tr: 'Delik Kapatma & İlk 4 Ses', en: 'Covering Holes & First 4 Notes' },
    goal: { tr: 'Re–Mi–Fa#–Sol sırasını temiz duy', en: 'Hear D–E–F#–G cleanly' },
    summary: {
      tr: 'Parmak uçların değil, parmak boğumlarının etli kısmı delikleri hava kaçırmadan kapatmalıdır.',
      en: 'Use the fleshy pads of your fingers to seal each tone hole with zero air leak.',
    },
    steps: {
      tr: [
        '3D modeldeki delikler (holes) bölümünü incele.',
        'Re4, Mi4, Fa#4 ve Sol4 geçişlerini yavaşça dinle.',
        'Her delik açılışında nefes şiddetini sabit tut.',
      ],
      en: [
        'Inspect the finger holes on the 3D ney.',
        'Listen to D4, E4, F#4, and G4.',
        'Keep breath pressure steady as fingers lift.',
      ],
    },
    tip: {
      tr: 'Ses hışırtıya dönüyorsa deliklerden biri tam kapanmıyor demektir; parmakları düzleştir.',
      en: 'If the tone turns airy, check that every hole is sealed flat.',
    },
    focusPartId: 'holes',
    demoLabel: { tr: 'Re–Mi–Fa#–Sol Dinle', en: 'Listen to D–E–F#–G' },
    demoNotes: [
      { label: 'Re4', midi: 62, durationSec: 1.3 },
      { label: 'Mi4', midi: 64, durationSec: 1.3 },
      { label: 'Fa#4', midi: 66, durationSec: 1.3 },
      { label: 'Sol4', midi: 67, durationSec: 1.8 },
    ],
    demoGapMs: 650,
  },
  {
    id: 'ney-3-long-tones',
    instrumentId: 'ney',
    order: 3,
    level: 'beginner',
    title: { tr: 'Nefes Kontrolü (Uzun Ses)', en: 'Breath Control (Long Tones)' },
    goal: { tr: 'Sabit şiddet ve yumuşak bitiş', en: 'Steady volume and gentle release' },
    summary: {
      tr: 'Neyin en değerli çalışması uzun sestir. Sesin başı, ortası ve sonu aynı huzurlu dengede akmalıdır.',
      en: 'Long-tone practice builds the iconic serene, stable voice of the ney.',
    },
    steps: {
      tr: [
        'Sol4 ve La4 seslerini uzun nefeslerle dinle.',
        'Her notayı içinden 4’e kadar sayarak uzat.',
        'Sonunda nefesi kesmeden yavaşça sönümle.',
      ],
      en: [
        'Listen to sustained G4 and A4.',
        'Count smoothly to four on each breath.',
        'Taper each ending softly.',
      ],
    },
    tip: {
      tr: 'Kısa ve aceleci değil, sakin ve derin nefesler neyin ruhunu ortaya çıkarır.',
      en: 'Slow, unhurried breaths reveal the ney’s meditative character.',
    },
    focusPartId: 'body',
    demoLabel: { tr: 'Uzun Ses Egzersizi (Sol → La)', en: 'Long Tones (G → A)' },
    demoNotes: [
      { label: 'Sol4', midi: 67, durationSec: 2.2 },
      { label: 'La4', midi: 69, durationSec: 2.5 },
    ],
    demoGapMs: 900,
  },
  {
    id: 'ney-4-rast',
    instrumentId: 'ney',
    order: 4,
    level: 'intermediate',
    title: { tr: 'Rast Dizisinde Akış', en: 'Flowing in Rast Mode' },
    goal: { tr: 'Sol–La–Si–Do–Re ferahlığını duy', en: 'Feel the serene Rast ascent' },
    summary: {
      tr: 'Rast dizisi neyin doğal delik yapısıyla son derece uyumludur; pürüzsüz geçişler için harika bir alıştırmadır.',
      en: 'Rast fits the ney’s natural finger holes beautifully and fosters smooth breath flow.',
    },
    steps: {
      tr: [
        'Sol4’ten Re5’e yumuşak geçişi dinle.',
        'Nefesi kesmeden parmaklarını sırala.',
        'Dönüşte Sol4’e dingin bir kapanış yap.',
      ],
      en: [
        'Listen to the calm ascent from G4 upward.',
        'Lift fingers smoothly without breaking airflow.',
        'Resolve gently back down to G4.',
      ],
    },
    tip: {
      tr: 'Parmakları havaya çok kaldırmak yerine deliklerin hemen üstünde beklet.',
      en: 'Keep fingers hovering low above the holes.',
    },
    focusPartId: 'holes',
    demoLabel: { tr: 'Rast Akışını Dinle', en: 'Listen to Rast Flow' },
    demoNotes: [
      { label: 'Sol4', midi: 67, durationSec: 1.1 },
      { label: 'La4', midi: 69, durationSec: 0.9 },
      { label: 'Si4', midi: 71, durationSec: 0.9 },
      { label: 'Do#5', midi: 73, durationSec: 1.2 },
      { label: 'La4', midi: 69, durationSec: 0.9 },
      { label: 'Sol4', midi: 67, durationSec: 2.0 },
    ],
    demoGapMs: 560,
  },
  {
    id: 'ney-5-ussak',
    instrumentId: 'ney',
    order: 5,
    level: 'intermediate',
    title: { tr: 'Uşşak & Koma Nefes Eğimi', en: 'Uşşak & Breath Bending' },
    goal: { tr: 'Baş açısıyla mikrotonal incelik', en: 'Subtle pitch control via embouchure' },
    summary: {
      tr: 'Neyde başın hafifçe sağa/sola veya öne eğilmesi sesi yumuşakça pestleştirip koma tadı verir.',
      en: 'Tiny head and breath adjustments bend pitches smoothly into authentic microtones.',
    },
    steps: {
      tr: [
        'La4’ten başlayıp Si4–La4–Sol4 dönüşünü dinle.',
        'Uzun notalarda çok hafif yumuşama hayal et.',
        'Aşırı zorlamadan doğal tınıyı koru.',
      ],
      en: [
        'Listen to the gentle A–B–A–G contour.',
        'Imagine softening the pitch subtly on held tones.',
        'Keep airflow relaxed and natural.',
      ],
    },
    tip: {
      tr: 'Küçük açı değişimleri büyük fark yaratır; acele etme.',
      en: 'Subtle embouchure shifts go a long way.',
    },
    focusPartId: 'mouthpiece',
    demoLabel: { tr: 'Uşşak Nefesini Dinle', en: 'Listen to Uşşak Breath' },
    demoNotes: [
      { label: 'La4', midi: 69, durationSec: 1.4 },
      { label: 'Si4', midi: 71, durationSec: 0.9 },
      { label: 'La4', midi: 69, durationSec: 1.1 },
      { label: 'Sol4', midi: 67, durationSec: 1.2 },
      { label: 'Mi4', midi: 64, durationSec: 1.8 },
    ],
    demoGapMs: 620,
  },
  {
    id: 'ney-6-register',
    instrumentId: 'ney',
    order: 6,
    level: 'intermediate',
    title: { tr: 'Pes ve Orta Bölge Dengesi', en: 'Low & Middle Register Balance' },
    goal: { tr: 'Kalın ve ince sesleri aynı sıcaklıkta çal', en: 'Keep tone warm across registers' },
    summary: {
      tr: 'Üfleme şiddeti hafifçe arttığında ney üst oktava geçer; önemli olan sesin sertleşmeden parlaklaşmasıdır.',
      en: 'A focused, slightly faster stream lifts the ney cleanly into the middle register.',
    },
    steps: {
      tr: [
        'Re4 (pes) ve Do#5 (tiz) arasındaki renk farkını dinle.',
        'Tiz seslerde omuzlarını kasmamaya dikkat et.',
        'Yumuşakça pes sese geri dön.',
      ],
      en: [
        'Compare the warmth of D4 with bright C#5.',
        'Keep your shoulders relaxed on higher notes.',
        'Descend calmly back to the low register.',
      ],
    },
    tip: {
      tr: 'Üst sese çıkarken nefes miktarını değil, hava hızını çok az artır.',
      en: 'Increase air speed gently rather than sheer volume.',
    },
    focusPartId: 'body',
    demoLabel: { tr: 'Bölge Geçişini Dinle', en: 'Listen to Register Shift' },
    demoNotes: [
      { label: 'Re4', midi: 62, durationSec: 1.6 },
      { label: 'Sol4', midi: 67, durationSec: 1.3 },
      { label: 'Do#5', midi: 73, durationSec: 1.7 },
      { label: 'Sol4', midi: 67, durationSec: 1.2 },
      { label: 'Re4', midi: 62, durationSec: 2.0 },
    ],
    demoGapMs: 640,
  },
  {
    id: 'ney-7-hicaz',
    instrumentId: 'ney',
    order: 7,
    level: 'advanced',
    title: { tr: 'Hicaz Nefes Geçişleri', en: 'Hicaz Melodic Breath' },
    goal: { tr: 'Mistisizm yüklü Hicaz aralığını duy', en: 'Explore Hicaz color on the ney' },
    summary: {
      tr: 'Hicaz ney üzerinde derin ve büyüleyici bir atmosfer kurar; yavaş geçişler duygusal gücü zirveye taşır.',
      en: 'Hicaz takes on a deeply reflective mood when breathed slowly on the ney.',
    },
    steps: {
      tr: [
        'La–Si♭–Do#–Re çıkışını sakin dinle.',
        'Her nota arasında nefes bağını koru.',
        'Son La notasında uzun bir sükût bırak.',
      ],
      en: [
        'Listen calmly to A–Bb–C#–D.',
        'Preserve a seamless breath connection.',
        'Let the final A fade into silence.',
      ],
    },
    tip: {
      tr: 'Az sesle uzun cümleler kurmak ney icrasında olgunluğun işaretidir.',
      en: 'Simple, unhurried phrasing defines mature ney playing.',
    },
    focusPartId: 'holes',
    demoLabel: { tr: 'Ney Hicaz Cümlesini Dinle', en: 'Listen to Ney Hicaz' },
    demoNotes: [
      { label: 'La4', midi: 69, durationSec: 1.3 },
      { label: 'Si♭4', midi: 70, durationSec: 0.9 },
      { label: 'Do#5', midi: 73, durationSec: 1.4 },
      { label: 'La4', midi: 69, durationSec: 2.2 },
    ],
    demoGapMs: 620,
  },
  {
    id: 'ney-8-taksim',
    instrumentId: 'ney',
    order: 8,
    level: 'advanced',
    title: { tr: 'Taksim & Sessizlik Sanatı', en: 'Taksim & The Art of Silence' },
    goal: { tr: 'Nefes ve sessizliği dengeli kullan', en: 'Weave breath and silence together' },
    summary: {
      tr: 'Az notayla çok duygu yaratmak neyin sırrıdır. Dinlediğin cümlede nefes boşluklarına özellikle dikkat et.',
      en: 'The ney speaks through space between notes as much as the pitches themselves.',
    },
    steps: {
      tr: [
        'Örnek cümleyi gözlerini kapatıp dinle.',
        'Sessizlikleri de müziğin bir parçası olarak duy.',
        'La ve Re seslerinde yumuşakça dinlen.',
      ],
      en: [
        'Listen to the phrase with calm attention.',
        'Treat pauses as part of the melody.',
        'Rest gently on A4 and D4.',
      ],
    },
    tip: {
      tr: 'Bütün notaları tek nefeste sıkıştırmak yerine doğal nefes yerlerinde durakla.',
      en: 'Pause naturally rather than forcing an entire phrase on one breath.',
    },
    focusPartId: 'body',
    demoLabel: { tr: 'Ney Taksimini Dinle', en: 'Listen to Ney Taksim' },
    demoNotes: [
      { label: 'Re4', midi: 62, durationSec: 1.5 },
      { label: 'Fa#4', midi: 66, durationSec: 1.1 },
      { label: 'Sol4', midi: 67, durationSec: 1.2 },
      { label: 'La4', midi: 69, durationSec: 1.7 },
      { label: 'Sol4', midi: 67, durationSec: 1.2 },
      { label: 'Re4', midi: 62, durationSec: 2.5 },
    ],
    demoGapMs: 680,
  },
];
