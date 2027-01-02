import type { OtherInstrumentLesson } from './types';

export const SAZ_LESSONS: OtherInstrumentLesson[] = [
  {
    id: 'saz-1-tuning',
    instrumentId: 'saz',
    order: 1,
    level: 'beginner',
    title: { tr: 'Kara Düzen Akort & Gövde', en: 'Baglama Tuning & Body' },
    goal: { tr: '3 tel takımını (Alt/Orta/Üst) tanı ve dinle', en: 'Learn the 3 string courses' },
    summary: {
      tr: 'Kısa sap bağlamada 3 tel takımı vardır: Üst Sol (G3), Orta Re (D4) ve Alt La (A4). Her grup birlikte tınlayarak o karakteristik zengin bağlama sesini oluşturur.',
      en: 'A short-neck baglama uses 3 grouped courses tuned G3 (top), D4 (middle), and A4 (bottom).',
    },
    steps: {
      tr: [
        '3D sazı döndürüp tekne (body) ve uzun sapı incele.',
        'Üst tel (Sol), orta tel (Re) ve alt tel (La) sırasıyla çal.',
        'Örnek akort sesini iki kez dinleyerek kulağına yerleştir.',
      ],
      en: [
        'Rotate the 3D saz to inspect the bowl body and tied-fret neck.',
        'Listen to top (G3), middle (D4), and bottom (A4) courses.',
        'Play the demo twice to memorize the open-course intervals.',
      ],
    },
    tip: {
      tr: 'Sol el başparmağın sapın arkasında hafifçe kayabilir; üst tele basarken fazla sıkma.',
      en: 'Keep your thumb relaxed behind the neck so shifts stay effortless.',
    },
    focusPartId: 'neck',
    demoLabel: { tr: 'Boş Tel Takımlarını Dinle (Sol → Re → La)', en: 'Play Open Courses (G → D → A)' },
    demoNotes: [
      { label: 'Sol', midi: 55, durationSec: 1.4 },
      { label: 'Re', midi: 62, durationSec: 1.4 },
      { label: 'La', midi: 69, durationSec: 1.8 },
    ],
    demoGapMs: 520,
    quiz: {
      question: {
        tr: 'Kısa sap bağlamada kara düzende alt tel takımı hangi notaya akortlanır?',
        en: 'In standard short-neck baglama tuning, what is the bottom course?',
      },
      options: {
        tr: ['Sol (G3)', 'Re (D4)', 'La (A4)'],
        en: ['G3', 'D4', 'A4'],
      },
      correctIndex: 2,
    },
  },
  {
    id: 'saz-2-tezene',
    instrumentId: 'saz',
    order: 2,
    level: 'beginner',
    title: { tr: 'Tezene Tutuşu & İlk Vuruş', en: 'Tezene Pick & Basic Stroke' },
    goal: { tr: 'Aşağı–yukarı dengeli vuruş ritmi', en: 'Balanced down-up picking' },
    summary: {
      tr: 'Tezene başparmak ve işaret parmağı arasında yumuşak ama kontrollü tutulur. Hareket koldan değil bilekten gelmelidir.',
      en: 'Hold the flexible tezene lightly between thumb and index finger; drive strokes from the wrist.',
    },
    steps: {
      tr: [
        'Alt telde (La) dört eşit aşağı vuruş dene.',
        'Ardından aşağı–yukarı (↓ ↑) ritmine geç.',
        'Aynı ses yüksekliğinde, temiz tınlamaya odaklan.',
      ],
      en: [
        'Play four steady downstrokes on the bottom A course.',
        'Switch to alternating down-up strokes.',
        'Focus on even volume and crisp attack.',
      ],
    },
    tip: {
      tr: 'Tezeneyi köprüye çok yakın vurursan ses sertleşir; sap başlangıcına doğru daha sıcak tınlar.',
      en: 'Picking closer to the neck joint yields a warmer tone than near the bridge.',
    },
    focusPartId: 'bridge',
    demoLabel: { tr: '4/4 Temel Tezene Ritmini Dinle', en: 'Listen to 4/4 Tezene Pulse' },
    demoNotes: [
      { label: 'La ↓', midi: 69, durationSec: 0.7 },
      { label: 'La ↑', midi: 69, durationSec: 0.55 },
      { label: 'La ↓', midi: 69, durationSec: 0.7 },
      { label: 'La ↑', midi: 69, durationSec: 0.55 },
      { label: 'Re ↓', midi: 62, durationSec: 1.4 },
    ],
    demoGapMs: 320,
    quiz: {
      question: {
        tr: 'Daha sıcak bir bağlama tonu için tezene nereye yakın vurulmalıdır?',
        en: 'Where should you pick for a warmer baglama tone?',
      },
      options: {
        tr: ['Köprüye yapışık', 'Sap başlangıcına doğru', 'Burguluğa yakın'],
        en: ['Right at the bridge', 'Closer to the neck joint', 'Near the headstock'],
      },
      correctIndex: 1,
    },
  },
  {
    id: 'saz-3-huseyni',
    instrumentId: 'saz',
    order: 3,
    level: 'beginner',
    title: { tr: 'İlk Türkü Motifi (Hüseyni)', en: 'First Folk Motif (Hüseyni)' },
    goal: { tr: 'La–Si–Do–Re kısa ezgisini tanı', en: 'Play a short A–B–C–D motif' },
    summary: {
      tr: 'Türk halk müziğinde en sık karşılaşılan başlangıç yürüyüşlerinden biri La karar sesi etrafında kurulan Hüseyni cümlesidir.',
      en: 'A classic Turkish folk motif centers around A (La) with stepwise movement up to D (Re).',
    },
    steps: {
      tr: [
        'Örneği dinleyerek melodinin yönünü takip et.',
        'Her notayı yavaşça ve koparmadan bağla.',
        'Son La notasında sesi doğal şekilde uzat.',
      ],
      en: [
        'Listen once to follow the contour of the phrase.',
        'Connect each note smoothly without rushing.',
        'Let the final A ring out naturally.',
      ],
    },
    tip: {
      tr: 'Türkü çalarken melodiyi önce ağzınla mırıldanmak parmakların doğru yere gitmesini hızlandırır.',
      en: 'Humming the phrase first helps your fingers lock onto the melody.',
    },
    focusPartId: 'neck',
    demoLabel: { tr: 'Hüseyni Motifini Dinle', en: 'Listen to Hüseyni Motif' },
    demoNotes: [
      { label: 'La', midi: 69, durationSec: 0.65 },
      { label: 'Si', midi: 71, durationSec: 0.65 },
      { label: 'Do', midi: 72, durationSec: 0.65 },
      { label: 'Re', midi: 74, durationSec: 0.9 },
      { label: 'Do', midi: 72, durationSec: 0.65 },
      { label: 'Si', midi: 71, durationSec: 0.65 },
      { label: 'La', midi: 69, durationSec: 1.6 },
    ],
    demoGapMs: 360,
  },
  {
    id: 'saz-4-hicaz',
    instrumentId: 'saz',
    order: 4,
    level: 'intermediate',
    title: { tr: 'Hicaz Rengi & Aralıklar', en: 'Hicaz Color & Intervals' },
    goal: { tr: 'Karakteristik Hicaz aralığını kulağına öğret', en: 'Hear the iconic Hicaz interval' },
    summary: {
      tr: 'Hicaz makamındaki geniş atlayış (Si♭ → Do#) sazda hemen tanınan duygusal bir gerilim ve sıcaklık yaratır.',
      en: 'The augmented second leap (Bb → C#) gives Hicaz its unmistakable melodic color.',
    },
    steps: {
      tr: [
        'La–Si♭–Do#–Re çıkışını dinle.',
        'Dönüşte Re–Do#–Si♭–La sırasını yumuşakça takip et.',
        'Hızlı süslemeyi en son ekle.',
      ],
      en: [
        'Listen carefully to the A–Bb–C#–D ascent.',
        'Descend smoothly back to A.',
        'Add light ornaments only after intonation feels solid.',
      ],
    },
    tip: {
      tr: 'Si♭ perdesi ile Do# arasındaki mesafeyi yavaş çalışmak makam hissini belirginleştirir.',
      en: 'Slow practice across the augmented second makes the makam feel authentic.',
    },
    focusPartId: 'body',
    demoLabel: { tr: 'Hicaz Yürüyüşünü Dinle', en: 'Listen to Hicaz Phrase' },
    demoNotes: [
      { label: 'La', midi: 69, durationSec: 0.8 },
      { label: 'Si♭', midi: 70, durationSec: 0.65 },
      { label: 'Do#', midi: 73, durationSec: 0.85 },
      { label: 'Re', midi: 74, durationSec: 1.1 },
      { label: 'Do#', midi: 73, durationSec: 0.65 },
      { label: 'Si♭', midi: 70, durationSec: 0.65 },
      { label: 'La', midi: 69, durationSec: 1.7 },
    ],
    demoGapMs: 390,
    quiz: {
      question: {
        tr: 'Hicaz rengini veren ayırt edici iki nota geçişi hangisidir?',
        en: 'Which interval leap gives Hicaz its signature sound?',
      },
      options: {
        tr: ['Do → Re', 'Si♭ → Do#', 'Sol → La'],
        en: ['C → D', 'Bb → C#', 'G → A'],
      },
      correctIndex: 1,
    },
  },
  {
    id: 'saz-5-aksak',
    instrumentId: 'saz',
    order: 5,
    level: 'intermediate',
    title: { tr: '9/8 Aksak Ritim (2+2+2+3)', en: '9/8 Aksak Rhythm (2+2+2+3)' },
    goal: { tr: 'Türk halk müziğinin imza ölçüsünü hisset', en: 'Internalize the 9/8 groove' },
    summary: {
      tr: '9/8 aksak ritim dörtlü değil üçlü kapanışla akar: "1-2, 1-2, 1-2, 1-2-3". Sondaki üçlü vuruş dans hissini doğurur.',
      en: 'A 9/8 groove flows as three pairs plus a final group of three: 2+2+2+3.',
    },
    steps: {
      tr: [
        'İçinden "ta-ka, ta-ka, ta-ka, ta-ka-da" diye say.',
        'İlk üç vurguyu kısa, sondaki 3’lü grubu daha belirgin çal.',
        'Örneği dinleyip elinle ritim tut.',
      ],
      en: [
        'Count aloud as 1-2, 1-2, 1-2, 1-2-3.',
        'Accent the final 3-beat group lightly.',
        'Tap along with the audio demo.',
      ],
    },
    tip: {
      tr: 'Aksak ölçülerde hızı değil, gruplama hissini öne çıkarmak çok daha akıcı çaldırır.',
      en: 'Prioritize the groove grouping over raw speed.',
    },
    focusPartId: 'bridge',
    demoLabel: { tr: '9/8 Aksak Nabzını Dinle', en: 'Listen to 9/8 Pulse' },
    demoNotes: [
      { label: '1', midi: 69, durationSec: 0.45 },
      { label: '2', midi: 62, durationSec: 0.45 },
      { label: '3', midi: 69, durationSec: 0.45 },
      { label: '4', midi: 62, durationSec: 0.45 },
      { label: '5', midi: 69, durationSec: 0.45 },
      { label: '6', midi: 62, durationSec: 0.45 },
      { label: '7-8-9', midi: 74, durationSec: 1.2 },
    ],
    demoGapMs: 280,
  },
  {
    id: 'saz-6-ornaments',
    instrumentId: 'saz',
    order: 6,
    level: 'intermediate',
    title: { tr: 'Çarpma, Çekme & Süsleme', en: 'Hammer-on, Pull-off & Ornaments' },
    goal: { tr: 'Tezene vurmadan akıcı notalar üret', en: 'Create fluid legato ornaments' },
    summary: {
      tr: 'Bağlamaya ruhunu katan detaylar parmak çarpmaları (hammer-on) ve çekmeleridir (pull-off).',
      en: 'Hammer-ons and pull-offs bring authentic expressiveness to baglama melodies.',
    },
    steps: {
      tr: [
        'La notasını vurup aynı nefeste Si notasına hafifçe çarp.',
        'Ardından parmağını çekerek tekrar temiz La duyur.',
        'Süslemeyi kısa ve net bırak.',
      ],
      en: [
        'Pluck A and hammer cleanly onto B.',
        'Pull off smoothly back to A.',
        'Keep ornaments crisp and light.',
      ],
    },
    tip: {
      tr: 'Çarpma sırasında tezene elini gevşek tut; her şeyi sol elin netliği çözer.',
      en: 'Stay relaxed with the picking hand; clarity comes from left-hand precision.',
    },
    focusPartId: 'neck',
    demoLabel: { tr: 'Süslemeli Geçişi Dinle', en: 'Listen to Ornamented Line' },
    demoNotes: [
      { label: 'La', midi: 69, durationSec: 0.45 },
      { label: 'Si~', midi: 71, durationSec: 0.25 },
      { label: 'La', midi: 69, durationSec: 0.8 },
      { label: 'Do', midi: 72, durationSec: 0.45 },
      { label: 'Re~', midi: 74, durationSec: 0.25 },
      { label: 'Do', midi: 72, durationSec: 1.3 },
    ],
    demoGapMs: 260,
  },
  {
    id: 'saz-7-uzun-hava',
    instrumentId: 'saz',
    order: 7,
    level: 'advanced',
    title: { tr: 'Uzun Hava & Serbest İfade', en: 'Uzun Hava & Free Phrasing' },
    goal: { tr: 'Ölçüsüz, nefesli cümleler kur', en: 'Shape rubato expressive phrases' },
    summary: {
      tr: 'Uzun hava sabit metronom olmadan hikâye anlatmak gibidir. Kısa kıvılcımlar ve uzun duraklamalarla derinlik kazanır.',
      en: 'Uzun hava is rubato storytelling, blending quick turns with lingering sustained tones.',
    },
    steps: {
      tr: [
        'Örnek cümlede notaların süre farkına dikkat et.',
        'Uzun karar seslerinde beklemeyi acele etme.',
        'İki cümle arasına kısa sessizlik koy.',
      ],
      en: [
        'Notice the contrast between short and long durations.',
        'Let resting tones linger without rushing.',
        'Leave quiet breath space between phrases.',
      ],
    },
    tip: {
      tr: 'İleri seviye çalım daha çok nota basmak değil, doğru yerde susabilmektir.',
      en: 'Advanced phrasing is about knowing when to pause as much as what to play.',
    },
    focusPartId: 'body',
    demoLabel: { tr: 'Serbest Cümleyi Dinle', en: 'Listen to Rubato Phrase' },
    demoNotes: [
      { label: 'Mi', midi: 76, durationSec: 1.6 },
      { label: 'Re', midi: 74, durationSec: 0.55 },
      { label: 'Do', midi: 72, durationSec: 0.9 },
      { label: 'Si', midi: 71, durationSec: 0.55 },
      { label: 'La', midi: 69, durationSec: 2.3 },
    ],
    demoGapMs: 560,
  },
  {
    id: 'saz-8-mastery',
    instrumentId: 'saz',
    order: 8,
    level: 'advanced',
    title: { tr: 'Tüm Teller & Ustalık Birleşimi', en: 'Full-Course Mastery' },
    goal: { tr: 'Dem sesi + melodi dengesini kur', en: 'Balance drone courses with melody' },
    summary: {
      tr: 'Usta icrada üst ve orta teller dem (drone) görevi görürken alt tel melodiyi taşır; tek bir bağlama küçük bir orkestra gibi dolar.',
      en: 'Masters weave open drone strings underneath the melody for a rich orchestral sound.',
    },
    steps: {
      tr: [
        'Sol3–Re4 dem seslerini düşük şiddette duy.',
        'Üzerine La–Do–Re–La melodisini netçe yerleştir.',
        'Tüm bölümü baştan sona bir kez akıcı çal.',
      ],
      en: [
        'Keep G3–D4 drone tones gentle underneath.',
        'Project the A–C–D–A melody clearly on top.',
        'Play through smoothly from start to finish.',
      ],
    },
    tip: {
      tr: 'Artık Çal modundaki makam motifleriyle kendi doğaçlama cümlelerini kurabilirsin.',
      en: 'Try improvising with the makam motifs in Play mode next.',
    },
    focusPartId: 'headstock',
    demoLabel: { tr: 'Ustalık Cümlesini Dinle', en: 'Listen to Mastery Phrase' },
    demoNotes: [
      { label: 'Sol', midi: 55, durationSec: 1.4 },
      { label: 'Re', midi: 62, durationSec: 1.2 },
      { label: 'La', midi: 69, durationSec: 0.7 },
      { label: 'Do', midi: 72, durationSec: 0.7 },
      { label: 'Re', midi: 74, durationSec: 1.0 },
      { label: 'Do', midi: 72, durationSec: 0.6 },
      { label: 'Si', midi: 71, durationSec: 0.6 },
      { label: 'La', midi: 69, durationSec: 2.2 },
    ],
    demoGapMs: 360,
  },
];
