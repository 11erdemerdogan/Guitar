import type { InstrumentId } from '../instruments/types';

export type OtherInstrumentId = 'saz' | 'oud' | 'piano' | 'ney' | 'clarinet';

export interface OtherLessonDemoNote {
  label: string;
  midi: number;
  durationSec: number;
}

export interface OtherInstrumentLesson {
  id: string;
  instrumentId: OtherInstrumentId;
  order: number;
  level: 'beginner' | 'intermediate';
  title: { tr: string; en: string };
  goal: { tr: string; en: string };
  summary: { tr: string; en: string };
  steps: { tr: string[]; en: string[] };
  tip: { tr: string; en: string };
  focusPartId?: string;
  demoLabel: { tr: string; en: string };
  demoNotes: OtherLessonDemoNote[];
  demoGapMs?: number;
}

export const OTHER_INSTRUMENT_IDS: OtherInstrumentId[] = [
  'saz',
  'oud',
  'piano',
  'ney',
  'clarinet',
];

export function isOtherInstrument(id: InstrumentId): id is OtherInstrumentId {
  return (OTHER_INSTRUMENT_IDS as string[]).includes(id);
}

export const OTHER_INSTRUMENT_LESSONS: OtherInstrumentLesson[] = [
  // ── SAZ (BAĞLAMA) ──────────────────────────────────────────────────────────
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
        'Aşağıdaki "Örneği Dinle" butonuyla üçlü akort sesini kulağına yerleştir.',
      ],
      en: [
        'Rotate the 3D saz to inspect the bowl body and tied-fret neck.',
        'Listen to top (G3), middle (D4), and bottom (A4) courses.',
        'Use Listen to memorize the open-course intervals.',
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
  },
  {
    id: 'saz-3-first-melody',
    instrumentId: 'saz',
    order: 3,
    level: 'beginner',
    title: { tr: 'İlk Türkü Motifi (Hüseyni)', en: 'First Folk Motif (Hüseyni)' },
    goal: { tr: 'La–Si–Do–Re–Mi kısa ezgisini tanı', en: 'Play a short A–B–C–D–E motif' },
    summary: {
      tr: 'Türk halk müziğinde en sık karşılaşılan başlangıç yürüyüşlerinden biri La karar sesi etrafında kurulan Hüseyni cümlesidir.',
      en: 'A classic Turkish folk motif centers around A (La) with stepwise movement up to E (Mi).',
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
    title: { tr: 'Hicaz Rengi & Çarpma', en: 'Hicaz Color & Hammer-on' },
    goal: { tr: 'Karakteristik Hicaz aralığını kulağına öğret', en: 'Hear the iconic Hicaz interval' },
    summary: {
      tr: 'Hicaz makamındaki büyük ikili atlayışı (Si♭ → Do#) sazda hemen tanınan duygusal bir gerilim yaratır.',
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
  },

  // ── OUD (UD) ───────────────────────────────────────────────────────────────
  {
    id: 'oud-1-fretless',
    instrumentId: 'oud',
    order: 1,
    level: 'beginner',
    title: { tr: 'Perdesiz Tuşe & Akort', en: 'Fretless Board & Tuning' },
    goal: { tr: 'Udun 6 tel sırasını ve sıcak tınısını tanı', en: 'Explore the 6 oud courses' },
    summary: {
      tr: 'Ud perdesiz olduğu için parmağın milimetrik konumu doğru notayı belirler. 3D modelde Mi–La–Si–Mi–La–Re düzenini incele.',
      en: 'Because the oud is fretless, precise finger placement creates every pitch and koma nuance.',
    },
    steps: {
      tr: [
        '3D udu çevirip gövde kafeslerini (rosette) ve eğik burguluğu incele.',
        'Perdesiz klavye (fretboard) parçasına tıkla.',
        'Boş tellerin sıcak rezonansını dinle.',
      ],
      en: [
        'Inspect the carved rosettes and bent pegbox on the 3D oud.',
        'Click the fretless fingerboard part.',
        'Listen to the warm open-string resonance.',
      ],
    },
    tip: {
      tr: 'Perdesiz çalarken gözün kadar kulağını da kullan; her notayı boş telle kıyasla.',
      en: 'Use open strings as pitch anchors to train your ear on a fretless board.',
    },
    focusPartId: 'fretboard',
    demoLabel: { tr: 'Ud Boş Tellerini Dinle', en: 'Play Open Oud Courses' },
    demoNotes: [
      { label: 'Mi', midi: 40, durationSec: 1.2 },
      { label: 'La', midi: 45, durationSec: 1.2 },
      { label: 'Si', midi: 47, durationSec: 1.1 },
      { label: 'Mi', midi: 52, durationSec: 1.1 },
      { label: 'La', midi: 57, durationSec: 1.2 },
      { label: 'Re', midi: 62, durationSec: 1.8 },
    ],
    demoGapMs: 420,
  },
  {
    id: 'oud-2-mizrap',
    instrumentId: 'oud',
    order: 2,
    level: 'beginner',
    title: { tr: 'Mızrap Tutuşu & Sıcak Ton', en: 'Risha / Mızrap Tone Control' },
    goal: { tr: 'Sert değil yuvarlak bir tını çıkar', en: 'Produce a warm, rounded tone' },
    summary: {
      tr: 'Ud mızrabı (rişe) tellere dik değil hafif açıyla dokunduğunda kadifemsi ve dolgun bir akustik ses elde edilir.',
      en: 'Angling the risha gently across the strings brings out the oud’s velvety acoustic warmth.',
    },
    steps: {
      tr: [
        'Mızrabı gövdedeki kafeslerin hemen önünde tut.',
        'Aşağı vuruşta telin üzerinden yumuşakça süzül.',
        'Akor yerine tek tek ve nefesli notalar çal.',
      ],
      en: [
        'Pick just in front of the main soundhole rosette.',
        'Let the risha glide rather than snap.',
        'Emphasize lyrical single-note phrasing.',
      ],
    },
    tip: {
      tr: 'Sağ bilek gerginse ses metalikleşir; kolunu gövdeye hafif yaslayıp serbest bırak.',
      en: 'A relaxed right wrist keeps the tone warm instead of harsh.',
    },
    focusPartId: 'soundhole',
    demoLabel: { tr: 'Yumuşak Mızrap Egzersizi', en: 'Soft Risha Exercise' },
    demoNotes: [
      { label: 'La', midi: 57, durationSec: 1.0 },
      { label: 'La', midi: 57, durationSec: 0.7 },
      { label: 'Re', midi: 62, durationSec: 1.1 },
      { label: 'La', midi: 57, durationSec: 1.5 },
    ],
    demoGapMs: 480,
  },
  {
    id: 'oud-3-nihavend',
    instrumentId: 'oud',
    order: 3,
    level: 'beginner',
    title: { tr: 'Nihavend Başlangıç Seyri', en: 'Nihavend Opening Phrase' },
    goal: { tr: 'Do–Re–Mi♭–Fa–Sol duygusunu yakala', en: 'Play a lyrical C–D–Eb–F–G phrase' },
    summary: {
      tr: 'Nihavend makamı doğal minöre çok yakın, romantik ve akıcı bir ifade sunar; başlangıç için ideal bir melodik seyridir.',
      en: 'Nihavend closely parallels natural minor and offers a lyrical, accessible starting mode.',
    },
    steps: {
      tr: [
        'Örnek yürüyüşü iki kez dinle.',
        'Mi♭ notasının hafif koyu rengine dikkat et.',
        'Sol’den Do’ya yumuşakça geri in.',
      ],
      en: [
        'Listen to the phrase twice.',
        'Notice the warm color of Eb.',
        'Descend gracefully back to C.',
      ],
    },
    tip: {
      tr: 'Uzun notalarda çok hafif parmak vibratosu udu hemen canlandırır.',
      en: 'A gentle finger vibrato brings held notes to life.',
    },
    focusPartId: 'body',
    demoLabel: { tr: 'Nihavend Seyrini Dinle', en: 'Listen to Nihavend Phrase' },
    demoNotes: [
      { label: 'Do', midi: 60, durationSec: 0.9 },
      { label: 'Re', midi: 62, durationSec: 0.8 },
      { label: 'Mi♭', midi: 63, durationSec: 0.95 },
      { label: 'Fa', midi: 65, durationSec: 0.8 },
      { label: 'Sol', midi: 67, durationSec: 1.2 },
      { label: 'Mi♭', midi: 63, durationSec: 0.85 },
      { label: 'Re', midi: 62, durationSec: 0.85 },
      { label: 'Do', midi: 60, durationSec: 1.8 },
    ],
    demoGapMs: 420,
  },
  {
    id: 'oud-4-rast',
    instrumentId: 'oud',
    order: 4,
    level: 'intermediate',
    title: { tr: 'Rast Seyri & Karar Hissi', en: 'Rast Progression & Cadence' },
    goal: { tr: 'Parlak ve dengeli Rast yürüyüşünü tanı', en: 'Recognize the balanced Rast cadence' },
    summary: {
      tr: 'Rast makamı klasik Türk müziğinin temel direklerinden biridir; parlak, ferah ve güçlü bir karar hissi verir.',
      en: 'Rast is one of the foundational makams, known for its bright, grounded resolution.',
    },
    steps: {
      tr: [
        'Sol karar sesinden başlayarak yukarı çık.',
        'Si ve Fa geçişlerini temiz ve dengeli tut.',
        'Karar sesinde uzun ve yumuşak dur.',
      ],
      en: [
        'Start on G and ascend step by step.',
        'Keep the upper notes smooth and connected.',
        'Settle warmly on the resting tone.',
      ],
    },
    tip: {
      tr: 'İfade için her notaya aynı şiddette değil, cümle ortasında hafif yükselerek vur.',
      en: 'Shape the phrase dynamically, swelling gently toward the middle.',
    },
    focusPartId: 'headstock',
    demoLabel: { tr: 'Rast Cümlesini Dinle', en: 'Listen to Rast Phrase' },
    demoNotes: [
      { label: 'Sol', midi: 55, durationSec: 0.9 },
      { label: 'La', midi: 57, durationSec: 0.75 },
      { label: 'Si', midi: 59, durationSec: 0.85 },
      { label: 'Do', midi: 60, durationSec: 0.85 },
      { label: 'Re', midi: 62, durationSec: 1.1 },
      { label: 'Do', midi: 60, durationSec: 0.75 },
      { label: 'La', midi: 57, durationSec: 0.75 },
      { label: 'Sol', midi: 55, durationSec: 1.9 },
    ],
    demoGapMs: 400,
  },

  // ── PIANO (PİYANO) ─────────────────────────────────────────────────────────
  {
    id: 'piano-1-map',
    instrumentId: 'piano',
    order: 1,
    level: 'beginner',
    title: { tr: 'Klavye Haritası: Do–Re–Mi', en: 'Keyboard Map: C–D–E' },
    goal: { tr: 'İkili siyah tuşlardan Do notasını hemen bul', en: 'Spot Middle C using black-key pairs' },
    summary: {
      tr: 'Her ikili siyah tuş grubunun hemen solundaki beyaz tuş Do (C) notasıdır. 3D piyanoda tuşlara tıklayarak sesleri dene.',
      en: 'The white key immediately left of any group of two black keys is always C (Do).',
    },
    steps: {
      tr: [
        '3D piyanodaki ikili ve üçlü siyah tuş gruplarını ayırt et.',
        'Sol alttan itibaren Do–Re–Mi–Fa–Sol tuşlarını bul.',
        'Her beyaz tuşun net ve eşit ses verdiğini dinle.',
      ],
      en: [
        'Spot the alternating groups of 2 and 3 black keys.',
        'Locate C–D–E–F–G on the white keys.',
        'Tap each key slowly and listen to its pitch.',
      ],
    },
    tip: {
      tr: 'Parmaklarını düz değil hafif kavisli tut; sanki avucunda küçük bir top tutuyormuşsun gibi.',
      en: 'Keep fingers gently curved as if holding a small ball.',
    },
    focusPartId: 'keys',
    demoLabel: { tr: 'Do–Re–Mi–Fa–Sol Dinle', en: 'Listen to C–D–E–F–G' },
    demoNotes: [
      { label: 'Do', midi: 60, durationSec: 0.85 },
      { label: 'Re', midi: 62, durationSec: 0.85 },
      { label: 'Mi', midi: 64, durationSec: 0.85 },
      { label: 'Fa', midi: 65, durationSec: 0.85 },
      { label: 'Sol', midi: 67, durationSec: 1.5 },
    ],
    demoGapMs: 360,
  },
  {
    id: 'piano-2-c-major',
    instrumentId: 'piano',
    order: 2,
    level: 'beginner',
    title: { tr: 'İlk Majör Akor: C (Do Majör)', en: 'First Major Chord: C' },
    goal: { tr: '1–3–5 parmaklarıyla C akorunu duy', en: 'Hear the C–E–G triad' },
    summary: {
      tr: 'Do Majör üçlüsü Do (C) + Mi (E) + Sol (G) notalarından oluşur. Aydınlık, mutlu ve kararlı bir tını verir.',
      en: 'A C Major triad combines C, E, and G for a bright, stable sound.',
    },
    steps: {
      tr: [
        'Do (başparmak 1), Mi (orta 3) ve Sol (serçe 5) tuşlarını belirle.',
        'Önce tek tek (arpej) çal.',
        'Sonra üç tuşa aynı anda yumuşakça bas.',
      ],
      en: [
        'Place thumb (1) on C, middle (3) on E, pinky (5) on G.',
        'Play them broken (one by one) first.',
        'Then press all three together evenly.',
      ],
    },
    tip: {
      tr: 'Tuşlara sertçe vurmak yerine kolunun ağırlığını tuş yatağına bırak.',
      en: 'Use relaxed arm weight instead of striking the keys.',
    },
    focusPartId: 'keys',
    demoLabel: { tr: 'C Majör Arpej & Akoru Dinle', en: 'Listen to C Major Triad' },
    demoNotes: [
      { label: 'Do', midi: 60, durationSec: 1.2 },
      { label: 'Mi', midi: 64, durationSec: 1.2 },
      { label: 'Sol', midi: 67, durationSec: 1.8 },
    ],
    demoGapMs: 280,
  },
  {
    id: 'piano-3-am-contrast',
    instrumentId: 'piano',
    order: 3,
    level: 'beginner',
    title: { tr: 'Minör Duygusu: Am (La Minör)', en: 'Minor Mood: A Minor' },
    goal: { tr: 'Majör ile minör arasındaki farkı kulağınla ayır', en: 'Hear the Major vs Minor contrast' },
    summary: {
      tr: 'La Minör (A–C–E) sadece beyaz tuşlarla çalınan en kolay ve duygusal minör akordur.',
      en: 'A Minor (A–C–E) uses only white keys and creates an expressive, darker sound.',
    },
    steps: {
      tr: [
        'La–Do–Mi notasını arpej halinde dinle.',
        'Do Majör (C) ile yan yana kıyasla.',
        'Hüzünlü/sıcak duygu farkına odaklan.',
      ],
      en: [
        'Listen to A–C–E broken.',
        'Compare its color side by side with C Major.',
        'Notice the darker emotional tone.',
      ],
    },
    tip: {
      tr: 'Yüzlerce pop ve film müziği C → Am → F → G döngüsünü kullanır.',
      en: 'Hundreds of songs rely on the classic C → Am → F → G loop.',
    },
    focusPartId: 'keys',
    demoLabel: { tr: 'C → Am Geçişini Dinle', en: 'Listen to C → Am Progression' },
    demoNotes: [
      { label: 'Do', midi: 60, durationSec: 0.9 },
      { label: 'Mi', midi: 64, durationSec: 0.9 },
      { label: 'Sol', midi: 67, durationSec: 1.1 },
      { label: 'La', midi: 57, durationSec: 0.9 },
      { label: 'Do', midi: 60, durationSec: 0.9 },
      { label: 'Mi', midi: 64, durationSec: 1.6 },
    ],
    demoGapMs: 260,
  },
  {
    id: 'piano-4-scale',
    instrumentId: 'piano',
    order: 4,
    level: 'intermediate',
    title: { tr: 'Do Majör Gamı (1 Oktav)', en: 'C Major Scale (1 Octave)' },
    goal: { tr: 'Do’dan üst Do’ya pürüzsüz yürüyüş', en: 'Smooth C4 to C5 scale run' },
    summary: {
      tr: 'Tüm beyaz tuşları sırasıyla çaldığında batı müziğinin temel taşı olan Do Majör gamını elde edersin.',
      en: 'Playing every white key from C4 to C5 gives you the full C Major scale.',
    },
    steps: {
      tr: [
        'Do–Re–Mi’den sonra başparmağı alttan geçirip Fa’ya geç (1-2-3-1-2-3-4-5).',
        'Tüm notaları eşit sürede bağla.',
        'Üst Do’da bitirip geri dön.',
      ],
      en: [
        'Tuck thumb under after E to reach F smoothly (1-2-3-1-2-3-4-5).',
        'Keep tempo and volume even across all 8 notes.',
        'Finish cleanly on C5.',
      ],
    },
    tip: {
      tr: 'Başparmak geçişinde bileğini zıplatmadan yana doğru akıcı kaydır.',
      en: 'Glide the wrist laterally during the thumb-under transition.',
    },
    focusPartId: 'body',
    demoLabel: { tr: 'Do Majör Gamını Dinle', en: 'Listen to C Major Scale' },
    demoNotes: [
      { label: 'Do', midi: 60, durationSec: 0.65 },
      { label: 'Re', midi: 62, durationSec: 0.65 },
      { label: 'Mi', midi: 64, durationSec: 0.65 },
      { label: 'Fa', midi: 65, durationSec: 0.65 },
      { label: 'Sol', midi: 67, durationSec: 0.65 },
      { label: 'La', midi: 69, durationSec: 0.65 },
      { label: 'Si', midi: 71, durationSec: 0.65 },
      { label: 'Do', midi: 72, durationSec: 1.5 },
    ],
    demoGapMs: 280,
  },

  // ── NEY ────────────────────────────────────────────────────────────────────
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
    demoNotes: [
      { label: 'Re4', midi: 62, durationSec: 2.6 },
    ],
    demoGapMs: 400,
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
    id: 'ney-4-phrase',
    instrumentId: 'ney',
    order: 4,
    level: 'intermediate',
    title: { tr: 'Taksim Tadında Küçük Cümle', en: 'Short Improvised Phrase' },
    goal: { tr: 'Re–Fa#–Sol–La–Si–La–Sol–Re akışı', en: 'Meditative stepwise phrase' },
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
        'Treat the pauses as part of the melody.',
        'Rest gently on A4 and D4.',
      ],
    },
    tip: {
      tr: 'Bütün notaları tek nefeste sıkıştırmak yerine doğal nefes yerlerinde durakla.',
      en: 'Pause naturally rather than forcing an entire phrase on one breath.',
    },
    focusPartId: 'holes',
    demoLabel: { tr: 'Ney Taksim Cümlesini Dinle', en: 'Listen to Ney Phrase' },
    demoNotes: [
      { label: 'Re4', midi: 62, durationSec: 1.5 },
      { label: 'Fa#4', midi: 66, durationSec: 1.1 },
      { label: 'Sol4', midi: 67, durationSec: 1.2 },
      { label: 'La4', midi: 69, durationSec: 1.7 },
      { label: 'Sol4', midi: 67, durationSec: 1.2 },
      { label: 'Re4', midi: 62, durationSec: 2.4 },
    ],
    demoGapMs: 680,
  },

  // ── CLARINET (KLARNET) ─────────────────────────────────────────────────────
  {
    id: 'cl-1-embouchure',
    instrumentId: 'clarinet',
    order: 1,
    level: 'beginner',
    title: { tr: 'Bek, Kamış & İlk Ses', en: 'Mouthpiece, Reed & First Tone' },
    goal: { tr: 'Net ve sabit bir Sol4 sesi duy', en: 'Play a clean, steady G4 tone' },
    summary: {
      tr: 'Klarnette alt dudak hafifçe alt dişleri örter, üst dişler bekin üzerinde sabit durur ve kamış rahatça titrer.',
      en: 'Cushion lower teeth gently with the bottom lip while upper teeth anchor the mouthpiece.',
    },
    steps: {
      tr: [
        '3D klarnetin gövde, tuş takımı ve kalak (bell) yapısını incele.',
        'Dudak köşelerini hafifçe toparla.',
        'Örnek Sol4 sesini dinleyip net atak hissini yakala.',
      ],
      en: [
        'Explore the 3D clarinet body, keys, and flared bell.',
        'Firm up the corners of your mouth slightly.',
        'Listen to the clean onset of G4.',
      ],
    },
    tip: {
      tr: 'Kamışı çok sıkarsan ses tıkanır veya tiz çığlık atar; çene rahat kalmalı.',
      en: 'Biting too hard chokes the reed; keep your jaw relaxed.',
    },
    focusPartId: 'body',
    demoLabel: { tr: 'Temiz Sol4 Sesini Dinle', en: 'Listen to Clean G4' },
    demoNotes: [
      { label: 'Sol4', midi: 67, durationSec: 2.0 },
    ],
    demoGapMs: 400,
  },
  {
    id: 'cl-2-left-hand',
    instrumentId: 'clarinet',
    order: 2,
    level: 'beginner',
    title: { tr: 'Sol El Notaları: Do–Re–Mi', en: 'Basic Notes: C–D–E' },
    goal: { tr: 'Net nefes desteğiyle ilk 3 notayı bağla', en: 'Connect C4, D4, and E4 cleanly' },
    summary: {
      tr: 'Parmaklar tuşların üzerinde yakın ve rahat beklemelidir. Küçük hareketler hem hızı hem temizliği artırır.',
      en: 'Keep fingers hovering close over the keys for effortless transitions.',
    },
    steps: {
      tr: [
        'Do4 → Re4 → Mi4 çıkışını dinle.',
        'Tuşlara vurmak yerine yumuşakça kapat.',
        'Nefes akışını notalar arasında kesme.',
      ],
      en: [
        'Listen to the C4 → D4 → E4 ascent.',
        'Seal keys gently rather than slapping them.',
        'Keep the airstream continuous between notes.',
      ],
    },
    tip: {
      tr: 'Tuşları birbirinden ayırmak için dil ucunla hafifçe "tü" der gibi dokunabilirsin.',
      en: 'Use a gentle "tu" tongue release for crisp articulation.',
    },
    focusPartId: 'keys',
    demoLabel: { tr: 'Do–Re–Mi Bağlantısını Dinle', en: 'Listen to C–D–E' },
    demoNotes: [
      { label: 'Do4', midi: 60, durationSec: 1.0 },
      { label: 'Re4', midi: 62, durationSec: 1.0 },
      { label: 'Mi4', midi: 64, durationSec: 1.4 },
    ],
    demoGapMs: 520,
  },
  {
    id: 'cl-3-scale',
    instrumentId: 'clarinet',
    order: 3,
    level: 'beginner',
    title: { tr: '5 Sesli Klarnet Yürüyüşü', en: '5-Note Clarinet Walk' },
    goal: { tr: 'Do4–Sol4 arasını eşit sürede çal', en: 'Play C4–G4 evenly' },
    summary: {
      tr: 'İlk beş notayı temiz bağlayabilmek hem klasik hem Türk klarnet üslubunun temelidir.',
      en: 'A clean five-note legato run underpins both classical and Turkish clarinet styles.',
    },
    steps: {
      tr: [
        'Do–Re–Mi–Fa–Sol çıkışını ve dönüşünü dinle.',
        'Her notanın hacmini eşit tutmaya odaklan.',
        'Kalak kısmını serbest bırak ki ses açılsın.',
      ],
      en: [
        'Listen to C–D–E–F–G up and back down.',
        'Keep tone volume balanced across every note.',
        'Let the bell project freely.',
      ],
    },
    tip: {
      tr: 'Öne eğilmeden dik oturmak diyafram kapasiteni gözle görülür şekilde artırır.',
      en: 'Sitting tall unlocks better diaphragm support.',
    },
    focusPartId: 'bell',
    demoLabel: { tr: 'Do–Sol–Do Yürüyüşünü Dinle', en: 'Listen to C–G–C Walk' },
    demoNotes: [
      { label: 'Do4', midi: 60, durationSec: 0.7 },
      { label: 'Re4', midi: 62, durationSec: 0.7 },
      { label: 'Mi4', midi: 64, durationSec: 0.7 },
      { label: 'Fa4', midi: 65, durationSec: 0.7 },
      { label: 'Sol4', midi: 67, durationSec: 1.1 },
      { label: 'Fa4', midi: 65, durationSec: 0.7 },
      { label: 'Mi4', midi: 64, durationSec: 0.7 },
      { label: 'Re4', midi: 62, durationSec: 0.7 },
      { label: 'Do4', midi: 60, durationSec: 1.5 },
    ],
    demoGapMs: 380,
  },
  {
    id: 'cl-4-melody',
    instrumentId: 'clarinet',
    order: 4,
    level: 'intermediate',
    title: { tr: 'Kısa Ezgi Cümlesi & İfade', en: 'Lyrical Phrase & Expression' },
    goal: { tr: 'Uzun ve kısa notaları dengeli kullan', en: 'Mix short and long phrasing' },
    summary: {
      tr: 'Gerçek müzik bazen kısa ve çevik, bazen uzun ve nefesli notaların bir arada kullanılmasıyla hayat bulur.',
      en: 'Expressive playing balances short articulated notes with warm sustained tones.',
    },
    steps: {
      tr: [
        'Kısa/uzun ritim akışını dinle.',
        'La4 ve Do5 notalarında sıcaklığı koru.',
        'Cümleyi yumuşak bir Do4 ile bitir.',
      ],
      en: [
        'Follow the mix of short and long note lengths.',
        'Keep A4 and C5 warm and centered.',
        'Finish gently on C4.',
      ],
    },
    tip: {
      tr: 'Nefesini aniden kesme; her cümlenin sonunu hafifçe incelterek kapat.',
      en: 'Taper phrase endings gently rather than stopping abruptly.',
    },
    focusPartId: 'keys',
    demoLabel: { tr: 'Klarnet Ezgisini Dinle', en: 'Listen to Clarinet Phrase' },
    demoNotes: [
      { label: 'Mi4', midi: 64, durationSec: 0.6 },
      { label: 'Sol4', midi: 67, durationSec: 0.6 },
      { label: 'La4', midi: 69, durationSec: 1.4 },
      { label: 'Sol4', midi: 67, durationSec: 0.6 },
      { label: 'Fa4', midi: 65, durationSec: 0.6 },
      { label: 'Mi4', midi: 64, durationSec: 0.8 },
      { label: 'Re4', midi: 62, durationSec: 0.6 },
      { label: 'Do4', midi: 60, durationSec: 1.9 },
    ],
    demoGapMs: 360,
  },
];

export function getLessonsForOtherInstrument(id: OtherInstrumentId): OtherInstrumentLesson[] {
  return OTHER_INSTRUMENT_LESSONS.filter((l) => l.instrumentId === id).sort(
    (a, b) => a.order - b.order,
  );
}
