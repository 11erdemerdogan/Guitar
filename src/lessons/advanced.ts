import type { LessonDefinition } from './types';

export const ADVANCED_LESSONS: LessonDefinition[] = [
  {
    id: 'caged-system',
    number: 9,
    level: 'advanced',
    title: { tr: 'CAGED Sistemi & Klavye Haritası', en: 'CAGED System & Fretboard Map' },
    summary: {
      tr: 'Beş açık akor şeklinin klavyenin tamamını nasıl birleştirdiğini ve oktav merkezlerini çözün.',
      en: 'Connect all five movable chord shapes across the entire fretboard using octave anchors.',
    },
    durationMinutes: 10,
    steps: [
      {
        id: 'cg-1',
        title: { tr: '5 Bağlantılı Şekil: C → A → G → E → D', en: '5 Interlocking Shapes: C → A → G → E → D' },
        body: {
          tr: 'CAGED, tek bir akoru klavyenin 5 farklı bölgesinde çalmanızı sağlayan haritadır. Her şeklin bittiği yerdeki kök notalar, bir sonraki şeklin başlangıç noktasına bağlanır.',
          en: 'CAGED lets you voice any chord in 5 connected zones up the neck. The root notes where one shape ends anchor the next shape.',
        },
        chordId: 'C',
        demoProgression: ['C', 'A', 'G', 'E', 'D'],
        defaultBpm: 66,
      },
      {
        id: 'cg-2',
        title: { tr: 'Kök Notadan Solo Kurma', en: 'Targeting Roots Inside Scales' },
        body: {
          tr: 'Do Majör gamını açıp altın renkli kök noktalarını (C) gözünüzle birleştirin. Bu noktalar CAGED şekillerinin iskeletidir.',
          en: 'Overlay C Major and connect the amber root markers visually—they form the exact skeleton of CAGED shapes.',
        },
        scale: { rootPc: 0, scaleId: 'major' },
      },
    ],
    quiz: [
      {
        question: { tr: 'CAGED sistemindeki 5 harf neyi temsil eder?', en: 'What do the 5 letters in CAGED represent?' },
        options: [
          { tr: 'Beş açık majör akor şeklini', en: 'The five open major chord shapes' },
          { tr: 'Beş gitar teli adını', en: 'Five guitar string names' },
          { tr: 'Beş farklı akort türünü', en: 'Five alternate tunings' },
        ],
        correctIndex: 0,
        explanation: {
          tr: 'C, A, G, E ve D açık akor şekilleri bare ile kaydırılarak tüm klavyeyi kaplar.',
          en: 'Open C, A, G, E, and D shapes become movable templates covering the whole neck.',
        },
      },
    ],
  },
  {
    id: 'modes-mastery',
    number: 10,
    level: 'advanced',
    title: { tr: 'Modlar: Dorian, Phrygian, Mixolydian', en: 'Modes: Dorian, Phrygian & Mixolydian' },
    summary: {
      tr: 'Tek bir aralık değişikliğinin müziğin atmosferini caz, flamenko veya rock yönüne nasıl çevirdiğini duyun.',
      en: 'Hear how shifting a single interval transforms mood across jazz, flamenco, and blues-rock.',
    },
    durationMinutes: 10,
    steps: [
      {
        id: 'mod-1',
        title: { tr: 'Dorian Modu (Parlak Minör Groove)', en: 'Dorian Mode (Bright Minor)' },
        body: {
          tr: 'Doğal minörden tek farkı 6. derecenin yarım ses tiz (büyük 6) olmasıdır. Dm7 ve funk/fusion vamplarında mükemmel oturur.',
          en: 'Differs from natural minor by a single raised 6th degree. Essential over Dm7, funk, and fusion vamps.',
        },
        theory: {
          formula: '1 – 2 – b3 – 4 – 5 – 6 – b7',
          explanation: {
            tr: 'Re (D) Dorian, Do Majör gamıyla tamamen aynı notaları içerir ancak merkez/çözüm noktası Re (D) notasıdır.',
            en: 'D Dorian shares notes with C Major, resolving around D as home base.',
          },
        },
        scale: { rootPc: 2, scaleId: 'dorian' },
      },
      {
        id: 'mod-2',
        title: { tr: 'Phrygian Modu (Flamenko / Karanlık)', en: 'Phrygian Mode (Spanish / Dark)' },
        body: {
          tr: 'Mi (E) kök notası üzerinde yarım ses yukarıdaki Fa (b2) notası anında İspanyol/flamenko ve ağır metal atmosferi yaratır.',
          en: 'The flat 2nd (F over E) delivers instant flamenco, Spanish, and heavy metal tension.',
        },
        theory: {
          formula: '1 – b2 – b3 – 4 – 5 – b6 – b7',
          explanation: {
            tr: 'b2 notası Phrygian modunun imzasıdır.',
            en: 'The flat 2nd interval is the unmistakable Phrygian signature.',
          },
        },
        scale: { rootPc: 4, scaleId: 'phrygian' },
      },
      {
        id: 'mod-3',
        title: { tr: 'Mixolydian Modu (Dominant / Rock)', en: 'Mixolydian Mode (Blues-Rock)' },
        body: {
          tr: 'Majör gamın 7. derecesini yarım ses indirdiğinizde elde edilen bu mod, dominant 7’li akorların üzerinde özgürce solo atmanızı sağlar.',
          en: 'Lowering the major scale’s 7th produces the iconic blues-rock and dominant-chord solo sound.',
        },
        theory: {
          formula: '1 – 2 – 3 – 4 – 5 – 6 – b7',
          explanation: {
            tr: 'G7 üzerinde G Mixolydian çalmak akorun b7 notasını doğrudan vurgular.',
            en: 'G Mixolydian naturally highlights the b7 tone of a G7 chord.',
          },
        },
        scale: { rootPc: 7, scaleId: 'mixolydian' },
      },
    ],
    quiz: [
      {
        question: { tr: 'Hangi aralık Phrygian moduna İspanyol/karanlık karakterini verir?', en: 'Which interval defines the dark Spanish color of Phrygian?' },
        options: [
          { tr: 'b2 (bemol 2)', en: 'b2 (flat 2nd)' },
          { tr: 'Doğal 6', en: 'Natural 6th' },
          { tr: 'Majör 7', en: 'Major 7th' },
        ],
        correctIndex: 0,
        explanation: {
          tr: 'Kökün hemen yarım ses üstündeki b2 aralığı Phrygian imzasıdır.',
          en: 'The half-step b2 above the root is Phrygian’s defining interval.',
        },
      },
    ],
  },
  {
    id: 'extended-chords',
    number: 11,
    level: 'advanced',
    title: { tr: 'Genişletilmiş Akorlar (Maj7, Min7, Sus)', en: 'Extended & Sus Chords' },
    summary: {
      tr: 'Cmaj7, Am7, Dm7, Gsus4 ve Dsus2 ile parçalarınıza caz, neo-soul ve sinematik derinlik katın.',
      en: 'Elevate songwriting with jazz, neo-soul, and cinematic Cmaj7, Am7, Dm7, Gsus4, and Dsus2.',
    },
    durationMinutes: 9,
    steps: [
      {
        id: 'ext-1',
        title: { tr: 'Cmaj7 — Açık ve Rüya Gibi Armoni', en: 'Cmaj7 — Lush Open Harmony' },
        body: {
          tr: 'C majör şeklinden sadece işaret parmağınızı kaldırarak B (Si) telini açık bırakın. Bu küçük dokunuş akora modern, sinematik bir ışıltı katar.',
          en: 'Lift your index finger off C major so the open B string shines as the major 7th.',
        },
        theory: {
          formula: '1 – 3 – 5 – 7  (C – E – G – B)',
          explanation: {
            tr: 'Majör 7’li nota köke yarım ses yakınlıkta olduğu için tatlı ve sıcak bir armoni üretir.',
            en: 'The major 7th sits a half-step beneath the octave for lush color.',
          },
        },
        chordId: 'Cmaj7',
      },
      {
        id: 'ext-2',
        title: { tr: 'Am7 → Dm7 → Cmaj7 Dokusu', en: 'Am7 → Dm7 → Cmaj7 Progression' },
        body: {
          tr: 'Minör 7’li akorlar klasik triada göre daha yumuşak, ferah ve lo-fi/neo-soul tınısı taşır.',
          en: 'Minor 7th voicings soften traditional minor triads into warm lo-fi and neo-soul progressions.',
        },
        chordId: 'Am7',
        demoProgression: ['Am7', 'Dm7', 'Cmaj7', 'Am7'],
        defaultBpm: 72,
      },
      {
        id: 'ext-3',
        title: { tr: 'Sus2 ve Sus4 Askı Çözümleri', en: 'Sus2 & Sus4 Resolutions' },
        body: {
          tr: 'Gsus4 → G ve Dsus2 → D geçişleri tek bir akoru sıkıcı olmaktan çıkarıp melodik bir harekete dönüştürür.',
          en: 'Resolving Gsus4 → G and Dsus2 → D turns static chords into expressive melodic motion.',
        },
        chordId: 'Gsus4',
        demoProgression: ['Gsus4', 'G', 'Dsus2', 'D'],
        defaultBpm: 74,
      },
    ],
    quiz: [
      {
        question: { tr: 'Sus4 akorunda hangi derece yerine 4. derece çalınır?', en: 'In a sus4 chord, which interval is replaced by the 4th?' },
        options: [
          { tr: '3. derece', en: 'The 3rd degree' },
          { tr: 'Kök nota (1)', en: 'The root (1)' },
          { tr: '5. derece', en: 'The 5th degree' },
        ],
        correctIndex: 0,
        explanation: {
          tr: 'Sus (suspended) akorlarda 3. derece askıya alınır ve yerine 2. veya 4. derece gelir.',
          en: 'Suspended chords omit the 3rd and substitute either the 2nd or 4th.',
        },
      },
    ],
  },
  {
    id: 'jazz-ii-v-i',
    number: 12,
    level: 'advanced',
    title: { tr: 'ii–V–I Kadansı & Doğaçlama', en: 'ii–V–I Cadence & Improvisation' },
    summary: {
      tr: 'Modern armoninin zirvesi Dm7 → G7 → Cmaj7 yürüyüşünü çözün ve üzerinde bilinçli solo kurun.',
      en: 'Master the cornerstone Dm7 → G7 → Cmaj7 jazz cadence and craft targeted solo lines.',
    },
    durationMinutes: 10,
    steps: [
      {
        id: 'jz-1',
        title: { tr: 'Dm7 → G7 → Cmaj7 (Gerilim → Çözüm)', en: 'Dm7 → G7 → Cmaj7 Flow' },
        body: {
          tr: 'ii (Dm7) hareketi başlatır, V (G7) güçlü gerilim üretir ve I (Cmaj7) eve dönüş rahatlamasını sağlar. Bas gitarda D → G → C kök yürüyüşü armoninin omurgasıdır.',
          en: 'ii (Dm7) sets motion, V (G7) builds tension, and I (Cmaj7) resolves home. On bass, D → G → C anchors the entire cadence.',
        },
        drill: {
          label: { tr: 'Döngüyü başlatıp her akorun çözüm hissini 4 tur dinleyin', en: 'Loop 4 cycles and trace the tension-resolution pull' },
          targetReps: 4,
          bpm: 68,
        },
        chordId: 'Dm7',
        demoProgression: ['Dm7', 'G7', 'Cmaj7', 'Cmaj7'],
        defaultBpm: 68,
      },
      {
        id: 'jz-2',
        title: { tr: 'Hedef Notalarla Solo Planı', en: 'Target-Tone Soloing' },
        body: {
          tr: 'Her üç akor da Do Majör ailesine aittir. Solo atarken rastgele gezmek yerine: Dm7 üzerinde F, G7 üzerinde B/F, Cmaj7 üzerinde E/B hedef notalarına inmeyi deneyin.',
          en: 'All three chords belong to C major. Aim your phrases at guide tones: F on Dm7, B/F on G7, and E/B on Cmaj7.',
        },
        scale: { rootPc: 0, scaleId: 'major' },
      },
    ],
    quiz: [
      {
        question: { tr: 'Do majör tonalitesinde ii–V–I yürüyüşünün akorları hangileridir?', en: 'Which chords form a ii–V–I cadence in C major?' },
        options: [
          { tr: 'Dm7 – G7 – Cmaj7', en: 'Dm7 – G7 – Cmaj7' },
          { tr: 'Em7 – Am7 – D7', en: 'Em7 – Am7 – D7' },
          { tr: 'C – F – G', en: 'C – F – G' },
        ],
        correctIndex: 0,
        explanation: {
          tr: 'Do majörün 2. derecesi Dm7, 5. derecesi G7 ve 1. derecesi Cmaj7’dir.',
          en: 'In C major: ii=Dm7, V=G7, I=Cmaj7.',
        },
      },
    ],
  },
];
