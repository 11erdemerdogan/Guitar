import type { LessonDefinition } from './types';

const SRC_BERKLEE = {
  label: 'Berklee Guitar Handbook',
  url: 'https://assets.online.berklee.edu/handbooks/berklee-online-guitar-handbook.pdf',
};
const SRC_WIKI = {
  label: 'Wikibooks Guitar',
  url: 'https://en.wikibooks.org/wiki/Guitar/Print_Version',
};
const SRC_OMT = {
  label: 'Open Music Theory',
  url: 'https://openmusictheory.github.io/',
};

export const ADVANCED_LESSONS: LessonDefinition[] = [
  {
    id: 'caged-diatonic',
    number: 9,
    level: 'advanced',
    title: { tr: 'CAGED, Diyatonik Akorlar & Fonksiyonel Armoni', en: 'CAGED, Diatonic Chords & Harmonic Function' },
    summary: {
      tr: 'Open Music Theory’den I–ii–iii–IV–V–vi–vii° harmonizasyonu, Tonik/Subdominant/Dominant işlevleri ve CAGED klavye haritası.',
      en: 'Connect diatonic major harmonization (I–ii–iii–IV–V–vi–vii°), harmonic functions, and CAGED anchors.',
    },
    durationMinutes: 12,
    sources: [SRC_OMT, SRC_BERKLEE],
    steps: [
      {
        id: 'cg-1',
        title: { tr: 'Diyatonik Harmonizasyon (Do Majör)', en: 'Diatonic Chords in C Major' },
        body: {
          tr: 'Majör gamın her derecesi üzerine üçlüler dizdiğinizde şu sabit şablon doğar: I (Maj) – ii (min) – iii (min) – IV (Maj) – V (Maj) – vi (min) – vii° (eksik). Tonik grubu (I, vi) istikrar, Subdominant (ii, IV) hareket, Dominant (V, vii°) güçlü çözüm gerilimi üretir.',
          en: 'Stacking thirds on each major-scale degree produces: I – ii – iii – IV – V – vi – vii°. Tonic (I, vi) feels like home, Predominant (ii, IV) builds motion, and Dominant (V, vii°) pulls strongly home.',
        },
        theory: {
          formula: 'I(C) – ii(Dm) – iii(Em) – IV(F) – V(G) – vi(Am) – vii°(Bdim)',
          explanation: {
            tr: 'Herhangi bir tonda akor yürüyüşü analiz ederken bu derece tablosu evrensel anahtardır.',
            en: 'This Roman-numeral blueprint works in all 12 major keys.',
          },
        },
        chordId: 'C',
        demoProgression: ['C', 'Dm', 'G7', 'C'],
        defaultBpm: 70,
      },
      {
        id: 'cg-2',
        title: { tr: 'CAGED Bağlantı Noktaları', en: 'CAGED Movable Anchors' },
        body: {
          tr: 'C, A, G, E ve D açık şekillerinin her biri bir sonraki şekle ortak kök notalar üzerinden bağlanır. Tüm klavyede tek bir gamı ezberlemek yerine bu beş şekli takip edin.',
          en: 'Each CAGED shape interlocks with its neighbor via shared root notes, mapping chords and scales together.',
        },
        scale: { rootPc: 0, scaleId: 'major' },
      },
    ],
    quiz: [
      {
        question: { tr: 'Fonksiyonel armonide hangi derece en güçlü "çözülme gerilimini" taşır?', en: 'Which function carries the strongest pull back to Tonic (I)?' },
        options: [
          { tr: 'Dominant (V / V7)', en: 'Dominant (V / V7)' },
          { tr: 'Tonik (I)', en: 'Tonic (I)' },
          { tr: 'Göreceli minör (vi)', en: 'Relative minor (vi)' },
        ],
        correctIndex: 0,
        explanation: {
          tr: 'V7 içindeki triton aralığı doğrudan I akoruna çözülmek ister.',
          en: 'The tritone inside V7 naturally resolves inward to I.',
        },
      },
    ],
  },
  {
    id: 'modes-mastery',
    number: 10,
    level: 'advanced',
    title: { tr: 'Modlar: Dorian, Phrygian & Mixolydian', en: 'Modes: Dorian, Phrygian & Mixolydian' },
    summary: {
      tr: 'Aynı kök notada karakteristik tek bir aralık değişikliğiyle caz, flamenko ve rock renkleri üretin.',
      en: 'Use modal characteristic notes to shift mood cleanly over the same root pitch.',
    },
    durationMinutes: 12,
    sources: [SRC_OMT, SRC_BERKLEE],
    steps: [
      {
        id: 'mod-1',
        title: { tr: 'Dorian Modu (Parlak Minör: Doğal 6)', en: 'Dorian Mode (Raised 6th)' },
        body: {
          tr: 'D Dorian, C Majör ile aynı notaları içerir ancak merkez D notasıdır. Doğal minörden tek farkı olan büyük 6 (B notası), Dm7 üzerinde zarif bir funk/caz rengi verir.',
          en: 'D Dorian shares notes with C major but centers on D. The bright natural 6th (B) shines over Dm7 grooves.',
        },
        theory: {
          formula: '1 – 2 – b3 – 4 – 5 – 6 – b7',
          explanation: { tr: 'Karakteristik nota: Büyük 6 (6).', en: 'Signature color tone: natural 6th.' },
        },
        scale: { rootPc: 2, scaleId: 'dorian' },
      },
      {
        id: 'mod-2',
        title: { tr: 'Phrygian Modu (Flamenko: b2)', en: 'Phrygian Mode (Signature b2)' },
        body: {
          tr: 'E kökünün hemen yarım ses üstündeki Fa (b2) notası Phrygian’ın karanlık İspanyol/flamenko ve metal gerilimini yaratır.',
          en: 'F sitting a single half-step above E creates Phrygian’s unmistakable Spanish and metal bite.',
        },
        theory: {
          formula: '1 – b2 – b3 – 4 – 5 – b6 – b7',
          explanation: { tr: 'Karakteristik nota: Bemol 2 (b2).', en: 'Signature color tone: flat 2nd.' },
        },
        scale: { rootPc: 4, scaleId: 'phrygian' },
      },
      {
        id: 'mod-3',
        title: { tr: 'Mixolydian Modu (Dominant: b7)', en: 'Mixolydian Mode (Signature b7)' },
        body: {
          tr: 'G Mixolydian, G7 akorunun tüm notalarını kapsar; majör parlaklıkla blues-rock özgürlüğünü birleştirir.',
          en: 'G Mixolydian outlines G7 seamlessly—bright major body with a soulful b7.',
        },
        theory: {
          formula: '1 – 2 – 3 – 4 – 5 – 6 – b7',
          explanation: { tr: 'Karakteristik nota: Bemol 7 (b7).', en: 'Signature color tone: flat 7th.' },
        },
        scale: { rootPc: 7, scaleId: 'mixolydian' },
      },
    ],
    quiz: [
      {
        question: { tr: 'Dorian modunu doğal minörden ayıran karakteristik derece hangisidir?', en: 'Which degree separates Dorian from natural minor?' },
        options: [
          { tr: 'Yükseltilmiş (doğal) 6. derece', en: 'Raised (natural) 6th degree' },
          { tr: 'Bemol 2. derece', en: 'Flat 2nd degree' },
          { tr: 'Majör 7. derece', en: 'Major 7th degree' },
        ],
        correctIndex: 0,
        explanation: {
          tr: 'Doğal 6. derece Dorian’ın parlak minör rengini oluşturur.',
          en: 'The natural 6th defines Dorian’s upbeat minor color.',
        },
      },
    ],
  },
  {
    id: 'attack-and-tone',
    number: 11,
    level: 'advanced',
    title: { tr: 'Artikülasyon, Attack & Ton Arayışı', en: 'Articulation, Attack & Tone Quest' },
    summary: {
      tr: 'Berklee (Thaddeus Hogarth) & Wikibooks: pena yönü, hybrid picking, hammer-on/pull-off, slide, vibrato ve 5-yollu manyetik seçici.',
      en: 'Shape personal tone with pick direction, hybrid picking, legato, slides, vibrato, and 5-way pickup switching.',
    },
    durationMinutes: 10,
    sources: [SRC_BERKLEE, SRC_WIKI],
    steps: [
      {
        id: 'at-1',
        title: { tr: 'Attack Cihazları & Legato Teknikleri', en: 'Attack Devices & Legato' },
        body: {
          tr: 'Thaddeus Hogarth’a göre bir notanın ilk saniyesindeki "attack" çıkarılırsa hangi gitaristin çaldığını anlamak neredeyse imkansızlaşır. Yukarı/aşağı pena vuruşu, hybrid picking (pena + orta/yüzük parmak), hammer-on (yumuşak legato yükseliş), pull-off (tel çekerek iniş) ve slide, kişisel tonunuzu belirleyen asıl araçlardır.',
          en: 'Hogarth notes that removing a note’s initial attack erases a player’s identity. Combine up/down picking, hybrid picking, hammer-ons, pull-offs, and slides to sculpt your personal voice.',
        },
        chordId: 'Am7',
      },
      {
        id: 'at-2',
        title: { tr: '5-Yollu Manyetik Anahtarı (Elektro)', en: '5-Way Pickup Selector (Electric)' },
        body: {
          tr: 'Wikibooks’taki 5 pozisyon: (1) Sap manyetiği — sıcak ve yuvarlak solo tonu; (2) Sap + Orta — camsı funk/blues; (3) Orta — dengeli; (4) Orta + Köprü — parlak "quack"; (5) Köprü — keskin, güçlü rock/lead tonu.',
          en: 'Standard 5-way Strat switching: (1) Neck = warm/round; (2) Neck+Middle = glassy funk; (3) Middle = balanced; (4) Middle+Bridge = bright quack; (5) Bridge = cutting lead.',
        },
        focusPartId: 'pickups',
        explodeAmount: 0.35,
      },
    ],
    quiz: [
      {
        question: { tr: 'Hybrid picking tekniğinde hangi araçlar birlikte kullanılır?', en: 'What does hybrid picking combine?' },
        options: [
          { tr: 'Pena + sağ elin diğer parmakları (orta/yüzük)', en: 'A pick + right-hand fingers (middle/ring)' },
          { tr: 'İki pena aynı anda', en: 'Two picks at once' },
          { tr: 'Sadece sol el tapping', en: 'Left-hand tapping only' },
        ],
        correctIndex: 0,
        explanation: {
          tr: 'Başparmak-işaret parmağı penayı tutarken orta ve yüzük parmağı ince telleri çeker.',
          en: 'Pick held by thumb/index while middle and ring fingers pluck upper strings.',
        },
      },
    ],
  },
  {
    id: 'jazz-ii-v-i',
    number: 12,
    level: 'advanced',
    title: { tr: 'Ritmik Çeşitlendirme, ii–V–I & Doğaçlama', en: 'Rhythmic Variation, ii–V–I & Improvisation' },
    summary: {
      tr: 'Berklee (Hogarth) motivik geliştirme: es/boşluk bırakma, üçlemeler ve chord tone (1-3-5-7) üzerinde bekleme + Dm7→G7→Cmaj7.',
      en: 'Turn scales into music using space, rhythmic motifs, repetition, and chord-tone resolutions over ii–V–I.',
    },
    durationMinutes: 12,
    sources: [SRC_BERKLEE, SRC_OMT],
    steps: [
      {
        id: 'jz-1',
        title: { tr: 'ii–V–I Ses İletimi (Voice Leading)', en: 'ii–V–I Voice Leading (Dm7–G7–Cmaj7)' },
        body: {
          tr: 'Open Music Theory’de belirtildiği gibi G7 içindeki F (b7) yarım ses inerek Cmaj7’nin E (3) notasına, B (3) ise yarım ses çıkarak C (1) notasına çözülür. Bu zıt yönlü yarım ses hareketi en tatmin edici armonik çözümdür.',
          en: 'In Dm7–G7–Cmaj7, G7’s tritone resolves cleanly: F steps down to E (Cmaj7’s 3rd) while B steps up to C (the root).',
        },
        drill: {
          label: { tr: '4 tur dinleyip F→E ve B→C çözümünü takip edin', en: 'Loop 4 times tracking F→E and B→C resolutions' },
          targetReps: 4,
          bpm: 68,
        },
        chordId: 'Dm7',
        demoProgression: ['Dm7', 'G7', 'Cmaj7', 'Cmaj7'],
        defaultBpm: 68,
      },
      {
        id: 'jz-2',
        title: { tr: 'Ritmik Çeşitlendirme ile Solo Kurma', en: 'Rhythmic Motif Development' },
        body: {
          tr: 'Thaddeus Hogarth’ın 4 adımlı yöntemi: (1) Gam notalarının arasına mutlaka es (sessizlik/boşluk) ekleyin. (2) Tek bir ritim motifini (ör. dörtlük + iki sekizlik) tekrarlayın. (3) Süsleyici üçlemeler katın. (4) Uzun beklemeleri akor tonlarında (1, 3, 5 veya 7) yapın.',
          en: 'Hogarth’s 4 tools to escape scale-exercise solos: (1) Add rests/space. (2) Repeat a short rhythmic motif. (3) Add ornamental triplets. (4) Sustain chord tones (1, 3, 5, 7).',
        },
        scale: { rootPc: 0, scaleId: 'major' },
      },
    ],
    quiz: [
      {
        question: { tr: 'Solo atarken uzun sürdürülen (sustain) notalar için en güvenli seçim hangileridir?', en: 'Which notes sound strongest when sustained during a solo?' },
        options: [
          { tr: 'Akor tonları (1, 3, 5 veya 7)', en: 'Chord tones (1, 3, 5, or 7)' },
          { tr: 'Sadece kromatik geçiş notaları', en: 'Only chromatic passing notes' },
          { tr: 'Her zaman en tiz perde', en: 'Always the highest fret' },
        ],
        correctIndex: 0,
        explanation: {
          tr: 'Akor tonları alttaki armoniyle tam uyum içinde tınlar ve cümleye kararlılık verir.',
          en: 'Chord tones lock smoothly into the underlying harmony.',
        },
      },
    ],
  },
];
