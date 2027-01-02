import type { OtherInstrumentLesson } from './types';

export const PIANO_LESSONS: OtherInstrumentLesson[] = [
  {
    id: 'piano-1-map',
    instrumentId: 'piano',
    order: 1,
    level: 'beginner',
    title: { tr: 'Klavye Haritası: Do–Re–Mi', en: 'Keyboard Map: C–D–E' },
    goal: { tr: 'İkili siyah tuşlardan Do notasını bul', en: 'Spot Middle C using black-key pairs' },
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
    quiz: {
      question: {
        tr: 'İkili siyah tuş grubunun hemen solundaki beyaz tuş hangi notadır?',
        en: 'Which white key sits immediately left of a pair of black keys?',
      },
      options: {
        tr: ['Do (C)', 'Fa (F)', 'La (A)'],
        en: ['C (Do)', 'F (Fa)', 'A (La)'],
      },
      correctIndex: 0,
    },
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
    goal: { tr: 'Majör ile minör arasındaki farkı ayır', en: 'Hear the Major vs Minor contrast' },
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
    quiz: {
      question: {
        tr: 'Sağ elle Do Majör gamında 3. parmaktan (Mi) sonra hangi parmak gelir?',
        en: 'In the right-hand C Major scale, which finger comes after finger 3 on E?',
      },
      options: {
        tr: ['1. parmak (Başparmak)', '4. parmak', '5. parmak'],
        en: ['Finger 1 (Thumb)', 'Finger 4', 'Finger 5'],
      },
      correctIndex: 0,
    },
  },
  {
    id: 'piano-5-loop',
    instrumentId: 'piano',
    order: 5,
    level: 'intermediate',
    title: { tr: 'Altın Akor Döngüsü: C–Am–F–G', en: 'Golden Progression: C–Am–F–G' },
    goal: { tr: '4 akoru kesintisiz arka arkaya çal', en: 'Flow through 4 classic pop chords' },
    summary: {
      tr: 'Sadece beyaz tuşları kullanarak modern müziğin en meşhur dört akorlu eşlik yapısını kurabilirsin.',
      en: 'Using only white keys, you can play the most famous four-chord progression in music.',
    },
    steps: {
      tr: [
        'C → Am → F → G kök seslerini tek tek bul.',
        'Her akorda 4 vuruş bekle.',
        'Tempo yavaşken geçişleri kusursuzlaştır.',
      ],
      en: [
        'Locate roots C, A, F, and G.',
        'Hold each chord smoothly for 4 beats.',
        'Smooth out transitions at a slow tempo.',
      ],
    },
    tip: {
      tr: 'Çal modunda C, Am, F ve G düğmelerine sırayla basarak şarkı hissini hemen duy.',
      en: 'Tap C, Am, F, and G in Play mode to hear the progression immediately.',
    },
    focusPartId: 'keys',
    demoLabel: { tr: 'C → Am → F → G Dinle', en: 'Listen to C–Am–F–G' },
    demoNotes: [
      { label: 'C', midi: 60, durationSec: 1.1 },
      { label: 'Am', midi: 57, durationSec: 1.1 },
      { label: 'F', midi: 53, durationSec: 1.1 },
      { label: 'G', midi: 55, durationSec: 1.6 },
    ],
    demoGapMs: 700,
  },
  {
    id: 'piano-6-inversions',
    instrumentId: 'piano',
    order: 6,
    level: 'intermediate',
    title: { tr: 'Akor Çevrimleri & Yakın Geçiş', en: 'Chord Inversions & Voice Leading' },
    goal: { tr: 'Ellerini zıplatmadan akor değiştir', en: 'Move minimally between chords' },
    summary: {
      tr: 'Akorun notalarının sırasını değiştirerek (çevrim) bir akordan diğerine çok daha yumuşak ve profesyonel geçersin.',
      en: 'Reordering chord tones keeps your hand steady and makes progressions sound silky.',
    },
    steps: {
      tr: [
        'C (Do–Mi–Sol) ile C 1. çevrim (Mi–Sol–Do) seslerini karşılaştır.',
        'Ortak notaları sabit tutmaya dikkat et.',
        'Daha az hareketle daha akıcı geçiş yap.',
      ],
      en: [
        'Compare root position C–E–G with E–G–C.',
        'Keep common tones anchored under your fingers.',
        'Enjoy smoother, quieter hand movement.',
      ],
    },
    tip: {
      tr: 'Sol el kök sesi tutarken sağ el çevrim çaldığında piyano çok daha dolu duyulur.',
      en: 'Pair left-hand roots with right-hand inversions for a rich studio sound.',
    },
    focusPartId: 'keys',
    demoLabel: { tr: 'Çevrim Sesini Dinle', en: 'Listen to Inversion' },
    demoNotes: [
      { label: 'Mi', midi: 64, durationSec: 0.9 },
      { label: 'Sol', midi: 67, durationSec: 0.9 },
      { label: 'Do5', midi: 72, durationSec: 1.6 },
    ],
    demoGapMs: 300,
  },
  {
    id: 'piano-7-arpeggio',
    instrumentId: 'piano',
    order: 7,
    level: 'advanced',
    title: { tr: 'Kırık Akor (Arpej) Eşliği', en: 'Broken-Chord Arpeggio' },
    goal: { tr: 'Akıcı, dalgalanan piyano eşliği kur', en: 'Build flowing ballad accompaniment' },
    summary: {
      tr: 'Akorları aynı anda basmak yerine ritmik olarak yukarı-aşağı açmak baladlara sinematik bir derinlik katar.',
      en: 'Rolling chords up and down creates a warm, cinematic ballad texture.',
    },
    steps: {
      tr: [
        'Do–Sol–Do5–Mi–Sol–Do5 kalıbını yavaşça dinle.',
        'İlk bas notasını hafifçe vurgula.',
        'Bileğini yumuşak bir yay çizerek hareket ettir.',
      ],
      en: [
        'Listen slowly to the rising-falling pattern.',
        'Accent the bass note gently.',
        'Let your wrist draw a soft arc.',
      ],
    },
    tip: {
      tr: 'Arpejde hız değil, her notanın eşit aralıkla nefes alması önemlidir.',
      en: 'Even spacing sounds far more expressive than speed.',
    },
    focusPartId: 'body',
    demoLabel: { tr: 'Arpej Kalıbını Dinle', en: 'Listen to Arpeggio' },
    demoNotes: [
      { label: 'Do3', midi: 48, durationSec: 0.7 },
      { label: 'Sol3', midi: 55, durationSec: 0.6 },
      { label: 'Do4', midi: 60, durationSec: 0.6 },
      { label: 'Mi4', midi: 64, durationSec: 0.7 },
      { label: 'Do4', midi: 60, durationSec: 0.6 },
      { label: 'Sol3', midi: 55, durationSec: 0.6 },
      { label: 'Do3', midi: 48, durationSec: 1.8 },
    ],
    demoGapMs: 260,
  },
  {
    id: 'piano-8-expression',
    instrumentId: 'piano',
    order: 8,
    level: 'advanced',
    title: { tr: 'Dinamik İfade & Ustalık', en: 'Dynamics & Musical Expression' },
    goal: { tr: 'Fısıltıdan güçlü zirveye kontrast yarat', en: 'Shape soft-to-loud melodic arcs' },
    summary: {
      tr: 'Piyanoda gerçek müzikalite aynı notaları bazen fısıltı gibi (piano), bazen dolgun (forte) çalabilmektir.',
      en: 'True piano artistry lives in shaping dynamic contrast from delicate whisper to full resonance.',
    },
    steps: {
      tr: [
        'Cümleye yumuşak ve sakin başla.',
        'Ortadaki tiz notalarda hafif yüksel.',
        'Son notayı uzun ve huzurlu bırak.',
      ],
      en: [
        'Begin softly and calmly.',
        'Swell gently toward the upper peak.',
        'Release the ending with quiet warmth.',
      ],
    },
    tip: {
      tr: 'İki el birlikte çalarken melodiyi (sağ el) eşlikten (sol el) bir kademe önde tut.',
      en: 'Keep the melody hand slightly louder than the accompaniment hand.',
    },
    focusPartId: 'keys',
    demoLabel: { tr: 'İfade Cümlesini Dinle', en: 'Listen to Expressive Phrase' },
    demoNotes: [
      { label: 'Do4', midi: 60, durationSec: 0.9 },
      { label: 'Mi4', midi: 64, durationSec: 0.8 },
      { label: 'Sol4', midi: 67, durationSec: 1.0 },
      { label: 'La4', midi: 69, durationSec: 1.1 },
      { label: 'Sol4', midi: 67, durationSec: 0.8 },
      { label: 'Mi4', midi: 64, durationSec: 0.8 },
      { label: 'Do4', midi: 60, durationSec: 2.2 },
    ],
    demoGapMs: 360,
  },
];
