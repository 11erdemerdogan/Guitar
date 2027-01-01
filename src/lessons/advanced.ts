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
    title: { tr: 'CAGED, Diyatonik Harmonizasyon & Fonksiyonel Armoni', en: 'CAGED, Diatonic Harmony & Functions' },
    summary: {
      tr: 'Open Music Theory’den majör gamın 7 derecesi, Tonik/Predominant/Dominant işlev tablosu ve CAGED bağlantıları.',
      en: 'Master the 7 diatonic chords of major keys, harmonic functions, and CAGED neck connections.',
    },
    durationMinutes: 14,
    sources: [SRC_OMT, SRC_BERKLEE],
    steps: [
      {
        id: 'cg-1',
        title: { tr: 'Diyatonik Derece ve İşlev Tablosu (C Majör)', en: 'Diatonic Scale Degrees & Functions' },
        body: {
          tr: 'Majör gamın her derecesine üçlüler ekleyerek kurulan 7 akor, tüm pop, rock ve caz armonisinin iskeletidir. Bu tabloyu bir kez ezberlediğinizde 12 tonda da aynı Roma rakamlarıyla şarkı analiz edebilirsiniz.',
          en: 'Harmonizing the major scale yields 7 core chords with distinct functional jobs across every key.',
        },
        comparisonTable: {
          headers: [{ tr: 'Derece', en: 'Degree' }, { tr: 'C Majör', en: 'In C Major' }, { tr: 'Tür', en: 'Quality' }, { tr: 'İşlev', en: 'Function' }],
          rows: [
            [{ tr: 'I', en: 'I' }, { tr: 'C / Cmaj7', en: 'C / Cmaj7' }, { tr: 'Majör', en: 'Major' }, { tr: 'Tonik (Ev)', en: 'Tonic' }],
            [{ tr: 'ii', en: 'ii' }, { tr: 'Dm / Dm7', en: 'Dm / Dm7' }, { tr: 'Minör', en: 'Minor' }, { tr: 'Predominant', en: 'Predominant' }],
            [{ tr: 'iii', en: 'iii' }, { tr: 'Em / Em7', en: 'Em / Em7' }, { tr: 'Minör', en: 'Minor' }, { tr: 'Tonik (zayıf)', en: 'Tonic' }],
            [{ tr: 'IV', en: 'IV' }, { tr: 'F / Fmaj7', en: 'F / Fmaj7' }, { tr: 'Majör', en: 'Major' }, { tr: 'Predominant', en: 'Predominant' }],
            [{ tr: 'V', en: 'V' }, { tr: 'G / G7', en: 'G / G7' }, { tr: 'Dominant', en: 'Dominant' }, { tr: 'Gerilim / Çözüm', en: 'Dominant' }],
            [{ tr: 'vi', en: 'vi' }, { tr: 'Am / Am7', en: 'Am / Am7' }, { tr: 'Minör', en: 'Minor' }, { tr: 'Göreceli Minör', en: 'Tonic Rel.' }],
            [{ tr: 'vii°', en: 'vii°' }, { tr: 'Bdim', en: 'Bdim' }, { tr: 'Eksik', en: 'Dim' }, { tr: 'Dominant', en: 'Dominant' }],
          ],
        },
        chordId: 'C',
        demoProgression: ['C', 'Dm', 'G7', 'C'],
        defaultBpm: 70,
      },
      {
        id: 'cg-2',
        title: { tr: 'CAGED Şekillerini Kök Notalarla Birleştirmek', en: 'Linking CAGED via Root Octaves' },
        body: {
          tr: 'C, A, G, E ve D açık şekilleri klavye boyunca sırayla birbirine geçer. Her şekli tek başına ezberlemek yerine bir şeklin en tiz kök notasının, sonraki şeklin başlangıcı olduğunu görün.',
          en: 'Treat C–A–G–E–D as one continuous chain linked by shared octave roots across the neck.',
        },
        scale: { rootPc: 0, scaleId: 'major' },
      },
    ],
    quiz: [
      {
        question: { tr: 'Majör tonalitede ii ve IV derecelerinin armonik işlevi nedir?', en: 'What harmonic function do ii and IV serve in a major key?' },
        options: [{ tr: 'Predominant (hazırlık/hareket)', en: 'Predominant (motion toward V)' }, { tr: 'Yalnızca Tonik', en: 'Tonic only' }, { tr: 'Dominant', en: 'Dominant' }],
        correctIndex: 0,
        explanation: { tr: 'ii ve IV akorları genellikle V dominant gerilimine hazırlık yapar.', en: 'ii and IV typically lead smoothly into V (dominant).' },
      },
    ],
  },
  {
    id: 'modes-mastery',
    number: 10,
    level: 'advanced',
    title: { tr: 'Modlar: Dorian, Phrygian & Mixolydian', en: 'Modes: Dorian, Phrygian & Mixolydian' },
    summary: {
      tr: 'Open Music Theory & Berklee modal perspektifiyle tek bir karakteristik aralık değişiminin tüm atmosferi nasıl dönüştürdüğünü inceleyin.',
      en: 'Compare modal formulas side-by-side and target each mode’s signature color tone.',
    },
    durationMinutes: 14,
    sources: [SRC_OMT, SRC_BERKLEE],
    steps: [
      {
        id: 'mod-1',
        title: { tr: 'Modal Karşılaştırma Tablosu (Karakter Notaları)', en: 'Modal Comparison Table' },
        body: {
          tr: 'Modları yalnızca "C majörün 2. derecesi" olarak ezberlemek doğaçlamada yetmez. Doğru yöntem her modu aynı kök notaya göre hangi karakteristik aralıkla ayrıldığını duymaktır.',
          en: 'Hear modes in parallel (same root) rather than only relative parents so their emotional colors jump out immediately.',
        },
        comparisonTable: {
          headers: [{ tr: 'Mod', en: 'Mode' }, { tr: 'Formül', en: 'Formula' }, { tr: 'İmza Nota', en: 'Color Tone' }, { tr: 'Önerilen Akor', en: 'Best Over' }],
          rows: [
            [{ tr: 'Dorian', en: 'Dorian' }, { tr: '1-2-b3-4-5-6-b7', en: '1-2-b3-4-5-6-b7' }, { tr: 'Doğal 6', en: 'Natural 6' }, { tr: 'm7 (Dm7)', en: 'm7 (Dm7)' }],
            [{ tr: 'Phrygian', en: 'Phrygian' }, { tr: '1-b2-b3-4-5-b6-b7', en: '1-b2-b3-4-5-b6-b7' }, { tr: 'b2', en: 'Flat 2' }, { tr: 'm / Esus', en: 'm / E vamp' }],
            [{ tr: 'Mixolydian', en: 'Mixolydian' }, { tr: '1-2-3-4-5-6-b7', en: '1-2-3-4-5-6-b7' }, { tr: 'b7', en: 'Flat 7' }, { tr: '7 (G7)', en: 'Dom7 (G7)' }],
          ],
        },
        scale: { rootPc: 2, scaleId: 'dorian' },
      },
      {
        id: 'mod-2',
        title: { tr: 'E Phrygian & G Mixolydian Uygulaması', en: 'Applying E Phrygian & G Mixolydian' },
        body: {
          tr: 'E Phrygian’da Fa (b2) notasının Mi köküne sürtünmesini, G Mixolydian’da ise Fa (b7) notasının G7 akoruyla tam kaynaşmasını 3D klavyede duyun.',
          en: 'Contrast F pulling half-step down to E in Phrygian against F defining the dominant snap of G7 in Mixolydian.',
        },
        scale: { rootPc: 4, scaleId: 'phrygian' },
      },
    ],
    quiz: [
      {
        question: { tr: 'G7 (Dominant 7) akoru üzerinde en doğal tınlayan mod hangisidir?', en: 'Which mode outlines a G7 dominant chord most naturally?' },
        options: [{ tr: 'G Mixolydian', en: 'G Mixolydian' }, { tr: 'G Phrygian', en: 'G Phrygian' }, { tr: 'G Locrian', en: 'G Locrian' }],
        correctIndex: 0,
        explanation: { tr: 'Mixolydian majör 3’lü ve b7 içerdiği için dominant 7 akoruna tam oturur.', en: 'Mixolydian contains both the major 3rd and flat 7th of a dominant chord.' },
      },
    ],
  },
  {
    id: 'attack-and-tone',
    number: 11,
    level: 'advanced',
    title: { tr: 'Artikülasyon, Attack Cihazları & Ton Arayışı', en: 'Articulation, Attack Devices & Tone' },
    summary: {
      tr: 'Berklee (Thaddeus Hogarth) & Wikibooks: pena yönü, hybrid picking, legato teknikleri ve 5-yollu manyetik seçici.',
      en: 'Sculpt signature tone through pick direction, hybrid picking, legato, slides, and 5-way pickup switching.',
    },
    durationMinutes: 12,
    sources: [SRC_BERKLEE, SRC_WIKI],
    steps: [
      {
        id: 'at-1',
        title: { tr: 'Attack Cihazları (Hogarth Ton Analizi)', en: 'Attack Devices (Hogarth Method)' },
        body: {
          tr: 'Bir gitar notasında ilk saniyedeki atağı çıkarırsanız kimin çaldığını anlamak neredeyse imkansızlaşır. Asıl kişisel ton pahalı pedallarda değil; tele nasıl saldırdığınızdadır (attack).',
          en: 'Personal tone lives inside the first moment of string attack—long before pedals or amps come into play.',
        },
        comparisonTable: {
          headers: [{ tr: 'Teknik', en: 'Technique' }, { tr: 'Uygulama', en: 'Execution' }, { tr: 'Ton Etkisi', en: 'Sonic Result' }],
          rows: [
            [{ tr: 'Up/Down Pick', en: 'Pick Direction' }, { tr: 'Yukarı vs aşağı açı', en: 'Down vs upstroke' }, { tr: 'Belirgin atak farkı', en: 'Articulate contrast' }],
            [{ tr: 'Hybrid Picking', en: 'Hybrid Picking' }, { tr: 'Pena + m/a parmak', en: 'Pick + m/a fingers' }, { tr: 'Geniş, yaylı doku', en: 'Snappy banjo-like pop' }],
            [{ tr: 'Hammer-on / Pull-off', en: 'Legato' }, { tr: 'Sol elle çarpma/çekme', en: 'Fretting-hand attack' }, { tr: 'Yumuşak, akıcı geçiş', en: 'Smooth vocal phrasing' }],
            [{ tr: 'Slide', en: 'Slide' }, { tr: 'Parmağı telde kaydırma', en: 'Glide into target fret' }, { tr: 'İfade dolu glissando', en: 'Expressive pitch sweep' }],
          ],
        },
        chordId: 'Am7',
      },
      {
        id: 'at-2',
        title: { tr: '5-Yollu Manyetik Seçici (Elektro Gitar)', en: '5-Way Pickup Selector' },
        body: {
          tr: 'Wikibooks Elektro Gitar rehberindeki 5 standart pozisyon: (1) Sap — sıcak/yuvarlak solo; (2) Sap+Orta — camsı funk; (3) Orta — dengeli; (4) Orta+Köprü — parlak "quack"; (5) Köprü — keskin rock/lead.',
          en: 'Standard 5-way switching runs from warm neck (1) through glassy out-of-phase funk blends (2 & 4) to cutting bridge lead (5).',
        },
        focusPartId: 'pickups',
        explodeAmount: 0.35,
      },
    ],
    quiz: [
      {
        question: { tr: 'Elektro gitarda en sıcak ve yuvarlak solo tonu hangi manyetik pozisyonundan alınır?', en: 'Which pickup position generally gives the warmest, roundest solo tone?' },
        options: [{ tr: 'Sap manyetiği (Neck)', en: 'Neck pickup' }, { tr: 'Köprü manyetiği (Bridge)', en: 'Bridge pickup' }, { tr: 'Jack çıkışı', en: 'Output jack' }],
        correctIndex: 0,
        explanation: { tr: 'Sap manyetiği telin ortasına yakın geniş titreşim bölgesini okur.', en: 'The neck pickup senses wider, warmer fundamental string motion.' },
      },
    ],
  },
  {
    id: 'jazz-ii-v-i',
    number: 12,
    level: 'advanced',
    title: { tr: 'Ritmik Çeşitlendirme, ii–V–I & Doğaçlama', en: 'Rhythmic Variation, ii–V–I & Improvisation' },
    summary: {
      tr: 'Berklee (Hogarth) motivik geliştirme ve Open Music Theory ses iletimi (F→E, B→C triton çözümü) ile müzikal solo kurun.',
      en: 'Build melodic solos over Dm7–G7–Cmaj7 using rests, motifs, triplets, and tritone voice leading.',
    },
    durationMinutes: 14,
    sources: [SRC_BERKLEE, SRC_OMT],
    steps: [
      {
        id: 'jz-1',
        title: { tr: 'ii–V–I Ses İletimi (Triton Çözümü)', en: 'ii–V–I Voice Leading' },
        body: {
          tr: 'C majörde Dm7 (ii) → G7 (V) → Cmaj7 (I) yürüyüşü tüm caz ve modern müziğin temel cümlesidir. Sihri, G7 içindeki F (b7) ile B (3) notalarının oluşturduğu gergin tritonun yarım ses adımlarla Cmaj7 içindeki E (3) ve C (1) notalarına çözülmesidir.',
          en: 'The magic of Dm7–G7–Cmaj7 is guide-tone voice leading: G7’s F (b7) resolves down a half-step to E while B (3) resolves up a half-step to C.',
        },
        drill: {
          label: { tr: '4 tur dinleyip F→E ve B→C hareketini takip edin', en: 'Loop 4 times tracking F→E and B→C' },
          targetReps: 4,
          bpm: 68,
        },
        chordId: 'Dm7',
        demoProgression: ['Dm7', 'G7', 'Cmaj7', 'Cmaj7'],
        defaultBpm: 68,
      },
      {
        id: 'jz-2',
        title: { tr: 'Hogarth’ın 4 Adımlı Solo Geliştirme Yöntemi', en: 'Hogarth’s 4-Step Motif Method' },
        body: {
          tr: 'Gamları düz çalmak egzersiz gibi duyulur. Bir gam cümlesini müziğe dönüştürmek için şu 4 aracı uygulayın:',
          en: 'Transform plain scale runs into memorable solos with these four tools:',
        },
        sections: [
          {
            heading: { tr: '1. Es (Boşluk) Bırakın & 2. Ritim Motifi Seçin', en: '1. Add Rests & 2. Rhythmic Motifs' },
            content: {
              tr: 'Solodaki sessizlik notalar kadar önemlidir. Basit bir ritim kalıbını (ör. dörtlük + iki sekizlik) seçip aynı kalıbı farklı notalarla tekrarlayın.',
              en: 'Space gives listeners time to breathe. Repeat a short rhythm like quarter + two eighths across new pitches.',
            },
          },
          {
            heading: { tr: '3. Üçleme (Triplet) & 4. Akor Tonu Sustain', en: '3. Triplets & 4. Sustain Chord Tones' },
            content: {
              tr: 'Ölçü başlarına süsleyici üçlemeler ekleyin. Uzun beklediğiniz (sustain) notaları mutlaka alttaki akorun 1, 3, 5 veya 7. derecelerinden seçin.',
              en: 'Sprinkle ornamental triplets for swing and sustain chord tones (1, 3, 5, 7) for strong harmonic resolution.',
            },
          },
        ],
        checklist: [
          { tr: 'Her 2 ölçüde en az 1 vuruş es (sessizlik) bıraktım', en: 'Left at least 1 beat of rest every 2 bars' },
          { tr: 'Uzun notalarımı akor tonu (1-3-5-7) üzerinde bitirdim', en: 'Landed sustained notes on chord tones (1-3-5-7)' },
        ],
        scale: { rootPc: 0, scaleId: 'major' },
      },
    ],
    quiz: [
      {
        question: { tr: 'G7 → Cmaj7 çözümünde G7’deki F ve B notaları hangi notalara çözülür?', en: 'In G7 → Cmaj7, where do F and B resolve?' },
        options: [{ tr: 'F → E ve B → C', en: 'F → E and B → C' }, { tr: 'F → G ve B → A', en: 'F → G and B → A' }, { tr: 'İkisi de D’ye gider', en: 'Both move to D' }],
        correctIndex: 0,
        explanation: { tr: 'Triton aralığı zıt yönlü yarım ses hareketiyle (F→E, B→C) Cmaj7’ye çözülür.', en: 'The tritone resolves in contrary half-steps into Cmaj7’s root and 3rd.' },
      },
    ],
  },
];
