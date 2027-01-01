import type { LocalizedText } from '../instruments/types';
import type { ScaleId } from '../theory/scales';

export type LessonLevel = 'beginner' | 'intermediate' | 'advanced';

export interface LessonStep {
  id: string;
  title: LocalizedText;
  body: LocalizedText;
  tip?: LocalizedText;
  goal?: LocalizedText;
  focusPartId?: string;
  explodeAmount?: number;
  chordId?: string;
  scale?: { rootPc: number; scaleId: ScaleId };
  demoProgression?: string[]; // chord IDs played in sequence
  demoArpeggio?: { chordId: string; pattern: number[] }; // string indices played in sequence
  defaultBpm?: number;
}

export interface LessonDefinition {
  id: string;
  number: number;
  level: LessonLevel;
  title: LocalizedText;
  summary: LocalizedText;
  durationMinutes: number;
  steps: LessonStep[];
}

export const LESSONS: LessonDefinition[] = [
  // ── SEVİYE 1: BAŞLANGIÇ ────────────────────────────────────────────────
  {
    id: 'anatomy-basics',
    number: 1,
    level: 'beginner',
    title: { tr: 'Gitarın Anatomisi & Tutuş', en: 'Guitar Anatomy & Posture' },
    summary: {
      tr: 'Gövde, sap, klavye, köprü ve burguların sesi nasıl oluşturduğunu patlatılmış görünümle keşfedin.',
      en: 'Discover how the body, neck, fretboard, bridge, and tuners shape sound in exploded view.',
    },
    durationMinutes: 4,
    steps: [
      {
        id: 'anat-1',
        title: { tr: 'Patlatılmış Görünüm', en: 'Exploded Overview' },
        body: {
          tr: 'Tüm gitarlar üç ana bölgeden oluşur: sesi üreten gövde, notaların basıldığı sap/klavye ve akordu sağlayan kafa/burgular.',
          en: 'Every guitar has three main zones: the body that shapes sound, the neck/fretboard for notes, and the headstock/tuners.',
        },
        goal: {
          tr: 'Modeli 360° döndürüp üç ana bölgeyi tanıyın.',
          en: 'Orbit the 3D guitar 360° and identify all three core zones.',
        },
        explodeAmount: 0.75,
      },
      {
        id: 'anat-2',
        title: { tr: 'Köprü ve Eşik', en: 'Bridge & Saddle' },
        body: {
          tr: 'Köprü tellerin alt ucunu sabitler ve titreşimi gövdeye (elektro gitarda manyetiklere) aktarır.',
          en: 'The bridge anchors the strings and transfers vibrations to the soundboard (or pickups on electric models).',
        },
        focusPartId: 'bridge',
        explodeAmount: 0.25,
      },
      {
        id: 'anat-3',
        title: { tr: 'Klavye ve Perdeler', en: 'Fretboard & Frets' },
        body: {
          tr: 'Her perde çubuğu sesi bir yarım ses (semitone) inceltir. Boş Mi telinden 1. perdeye bastığınızda Fa notası elde edersiniz.',
          en: 'Each metal fret raises the pitch by one semitone. Pressing the 1st fret on open E gives F.',
        },
        tip: {
          tr: 'Temiz ses için parmağınızı perdenin tam ortasına değil, metal çubuğa yakın tarafına yerleştirin.',
          en: 'Place your finger just behind the fret wire for the cleanest buzz-free tone.',
        },
        focusPartId: 'frets',
        explodeAmount: 0.15,
      },
      {
        id: 'anat-4',
        title: { tr: 'Akort Burguları', en: 'Tuning Pegs' },
        body: {
          tr: 'Burguları çevirerek telin gerginliğini değiştirirsiniz: gergin tel daha tiz, gevşek tel daha pes ses verir.',
          en: 'Turning the pegs changes string tension: tighter strings sound higher, looser strings sound lower.',
        },
        focusPartId: 'headstock',
        explodeAmount: 0.2,
      },
    ],
  },
  {
    id: 'open-chords',
    number: 2,
    level: 'beginner',
    title: { tr: 'İlk Açık Akorlar', en: 'First Open Chords' },
    summary: {
      tr: 'Onlarca şarkıyı çalmanıza yetecek temel Em, Am, C, G ve D akorlarını 3D klavyede öğrenin.',
      en: 'Learn the essential Em, Am, C, G, and D open chords in 3D to unlock dozens of songs.',
    },
    durationMinutes: 6,
    steps: [
      {
        id: 'chord-em',
        title: { tr: 'Em (Mi Minör)', en: 'Em (E Minor)' },
        body: {
          tr: 'En kolay başlangıç akorudur! Sadece iki parmakla 2. perdede La (A) ve Re (D) tellerine basıp tüm telleri tarayın.',
          en: 'The easiest starter chord! Press just two fingers on the 2nd fret of the A and D strings and strum all six.',
        },
        goal: {
          tr: 'Tüm 6 telin cızırtısız ve net tınlamasını sağlayın.',
          en: 'Let all 6 strings ring clearly without muting open strings.',
        },
        chordId: 'Em',
      },
      {
        id: 'chord-am',
        title: { tr: 'Am (La Minör)', en: 'Am (A Minor)' },
        body: {
          tr: 'Em şeklini bir tel aşağı indirip Si (B) telinin 1. perdesine işaret parmağınızı ekleyin.',
          en: 'Shift the Em shape down one string and add your index finger on the 1st fret of the B string.',
        },
        chordId: 'Am',
      },
      {
        id: 'chord-c',
        title: { tr: 'C (Do Majör)', en: 'C (C Major)' },
        body: {
          tr: 'Pop ve rock müziğin temel taşıdır. İşaret, orta ve yüzük parmaklarıyla diyagonal bir merdiven oluşturun.',
          en: 'A pillar of pop and rock harmony. Build a diagonal staircase across frets 1, 2, and 3.',
        },
        tip: {
          tr: 'Am akorundan C akoruna geçerken sadece yüzük parmağınızı kaldırıp A telinin 3. perdesine koyun.',
          en: 'Switching from Am to C only requires moving your ring finger to the 3rd fret of the A string.',
        },
        chordId: 'C',
      },
      {
        id: 'chord-g',
        title: { tr: 'G (Sol Majör)', en: 'G (G Major)' },
        body: {
          tr: 'Parlak ve güçlü tınlayan açık akordur. 3. perdedeki bas ve tiz Sol notaları geniş rezonans verir.',
          en: 'Bright and resonant open chord anchored by low and high G notes on the 3rd fret.',
        },
        chordId: 'G',
      },
      {
        id: 'chord-d',
        title: { tr: 'D (Re Majör)', en: 'D (D Major)' },
        body: {
          tr: 'En ince 4 teli tarayarak kompakt üçgen parmak yerleşimiyle temiz ve net bir majör tını elde edin.',
          en: 'Strum the top 4 strings with a compact triangle shape for a crisp major sound.',
        },
        chordId: 'D',
      },
    ],
  },
  {
    id: 'chord-transitions',
    number: 3,
    level: 'beginner',
    title: { tr: 'Akor Geçiş Pratiği', en: 'Chord Transition Practice' },
    summary: {
      tr: 'Klasik Em → G → D → C ve pop yürüyüşünü animasyonlu olarak dinleyin ve geçiş hızınızı artırın.',
      en: 'Follow Em → G → D → C and classic pop loops with animated chord transitions.',
    },
    durationMinutes: 5,
    steps: [
      {
        id: 'prog-1',
        title: { tr: 'Ortak Parmak Stratejisi', en: 'Anchor Fingers' },
        body: {
          tr: 'Akor değiştirirken yerinden oynaması gerekmeyen parmakları (ör. Am ↔ C geçişinde 1. ve 2. parmak) klavyede sabit tutun.',
          en: 'Keep fingers that stay on the same fret anchored during chord changes (e.g. Am ↔ C).',
        },
        chordId: 'Am',
      },
      {
        id: 'prog-2',
        title: { tr: 'Yürüyüş: Em → G → D → C', en: 'Progression: Em → G → D → C' },
        body: {
          tr: 'Dört akorluk temel yürüyüşü yavaş tempoda başlatın, geçişler temiz oldukça BPM değerini artırın.',
          en: 'Start this four-chord progression slowly and raise the BPM as changes become clean.',
        },
        goal: {
          tr: '70 BPM’de duraksamadan 2 tur döngü çalın.',
          en: 'Complete 2 full loops at 70 BPM without pausing.',
        },
        chordId: 'Em',
        demoProgression: ['Em', 'G', 'D', 'C'],
        defaultBpm: 70,
      },
      {
        id: 'prog-3',
        title: { tr: 'Pop Döngüsü: C → G → Am → F', en: 'Pop Loop: C → G → Am → F' },
        body: {
          tr: 'Yüzlerce modern şarkıda kullanılan I–V–vi–IV yürüyüşünü dinleyin ve bare F geçişine hazırlanın.',
          en: 'Hear the iconic I–V–vi–IV loop used across hundreds of modern songs.',
        },
        chordId: 'C',
        demoProgression: ['C', 'G', 'Am', 'F'],
        defaultBpm: 68,
      },
    ],
  },
  {
    id: 'basic-rhythm',
    number: 4,
    level: 'beginner',
    title: { tr: 'Temel Ritim & Vuruş Kalıpları', en: 'Basic Rhythm & Strumming' },
    summary: {
      tr: '4/4 ölçüde düzenli el hareketi ve tempo kontrolüyle şarkılara ritim kazandırın.',
      en: 'Build steady right-hand timing in 4/4 time with adjustable tempo and looping.',
    },
    durationMinutes: 5,
    steps: [
      {
        id: 'rhy-1',
        title: { tr: 'Düzenli 4 Vuruş (Döngü)', en: 'Steady Quarter Notes' },
        body: {
          tr: 'Bileğinizi yumuşak tutarak her ölçüde 4 eşit aşağı vuruş (1 - 2 - 3 - 4) yapın. Döngüyü açıp tempoyla eşleşin.',
          en: 'Keep your wrist relaxed and strum 4 even downstrokes per bar (1 - 2 - 3 - 4).',
        },
        chordId: 'G',
        demoProgression: ['G', 'G', 'Em', 'Em'],
        defaultBpm: 76,
      },
      {
        id: 'rhy-2',
        title: { tr: 'Akustik Pop Yürüyüşü', en: 'Acoustic Pop Groove' },
        body: {
          tr: 'G → D → Em → C akorlarını kesintisiz tempo üzerinde çalın; geçişte sağ elinizi durdurmamaya çalışın.',
          en: 'Cycle G → D → Em → C continuously without pausing your strumming hand between chords.',
        },
        tip: {
          tr: 'İlk başta sadece 60 BPM’de temizliğe odaklanın, hız kendiliğinden gelecektir.',
          en: 'Prioritize smooth timing at 60 BPM before bumping up the tempo.',
        },
        chordId: 'G',
        demoProgression: ['G', 'D', 'Em', 'C'],
        defaultBpm: 80,
      },
    ],
  },

  // ── SEVİYE 2: ORTA ─────────────────────────────────────────────────────
  {
    id: 'barre-and-power',
    number: 5,
    level: 'intermediate',
    title: { tr: 'Bare Akorlar & Power Chord’lar', en: 'Barre & Power Chords' },
    summary: {
      tr: 'F ve Bm bare şekilleriyle birlikte rock müziğin temel gücü olan E5, A5 ve G5 akorlarını öğrenin.',
      en: 'Master F and Bm barre shapes alongside punchy E5, A5, and G5 rock power chords.',
    },
    durationMinutes: 6,
    steps: [
      {
        id: 'bp-1',
        title: { tr: 'F Majör (Tam Bare)', en: 'F Major (Full Barre)' },
        body: {
          tr: 'İşaret parmağınızı 1. perdede hafifçe yan yatırarak tüm tellere bastırın; diğer parmaklar E majör şeklini oluşturur.',
          en: 'Roll your index finger slightly onto its bony edge across fret 1 while holding an E shape.',
        },
        tip: {
          tr: 'Başparmağınızı sapın tam ortasında ve aşağıda tutmak bare basıncını kolaylaştırır.',
          en: 'Position your thumb behind the middle of the neck for stronger leverage.',
        },
        chordId: 'F',
      },
      {
        id: 'bp-2',
        title: { tr: 'Bm (Si Minör Bare)', en: 'Bm (B Minor Barre)' },
        body: {
          tr: 'A minör şeklinin 2 perde yukarı kaydırılmış halidir. 5. telden başlayarak tüm telleri temiz duyurun.',
          en: 'An Am shape shifted up two frets with a barre on fret 2.',
        },
        chordId: 'Bm',
      },
      {
        id: 'bp-3',
        title: { tr: 'Power Chord (E5 → G5 → A5)', en: 'Power Chords (E5 → G5 → A5)' },
        body: {
          tr: 'Sadece kök ve beşli notadan oluşur; majör/minör ayrımı yoktur ve elektro gitarda yüksek gain ile çok güçlü tınlar.',
          en: 'Built from root and fifth only—neither major nor minor—ideal for punchy rock riffs.',
        },
        chordId: 'E5',
        demoProgression: ['E5', 'G5', 'A5', 'E5'],
        defaultBpm: 92,
      },
    ],
  },
  {
    id: 'sevenths-and-blues',
    number: 6,
    level: 'intermediate',
    title: { tr: '7’li Akorlar & Blues Kalıbı', en: 'Dominant 7th Chords & Blues' },
    summary: {
      tr: 'A7, D7, E7 ve G7 akorlarıyla blues gerilimini ve temel yürüyüş hissini keşfedin.',
      en: 'Explore tension and release using A7, D7, E7, and G7 in a classic blues progression.',
    },
    durationMinutes: 7,
    steps: [
      {
        id: 'bl-1',
        title: { tr: 'E7 (Dominant 7)', en: 'E7 (Dominant 7th)' },
        body: {
          tr: 'E majör akoruna eklenen bemol 7’li nota, blues karakterinin karakteristik çözüm gerilimini oluşturur.',
          en: 'Adding the flat 7th note to E major creates unmistakable blues pull.',
        },
        chordId: 'E7',
      },
      {
        id: 'bl-2',
        title: { tr: 'A7 ve D7 Çözümü', en: 'A7 & D7 Turnaround' },
        body: {
          tr: 'E7 – A7 – D7 – G7 akorları özellikle akustik blues ve caz eşliklerinde temel renklerdir.',
          en: 'A7 and D7 pair naturally with E7 for classic turnaround phrases.',
        },
        chordId: 'A7',
      },
      {
        id: 'bl-3',
        title: { tr: 'Blues Yürüyüşü: E7 → A7 → D7 → E7', en: 'Blues Vamp: E7 → A7 → D7 → E7' },
        body: {
          tr: 'Döngüyü açıp Elektro gitar modunda çalarak 7’li akorların overdrive ile nasıl parladığını dinleyin.',
          en: 'Loop the vamp on the Electric guitar to hear how 7th chords shine with light drive.',
        },
        chordId: 'E7',
        demoProgression: ['E7', 'A7', 'E7', 'D7'],
        defaultBpm: 84,
      },
    ],
  },
  {
    id: 'scale-logic',
    number: 7,
    level: 'intermediate',
    title: { tr: 'Gamların Mantığı & Pentatonik', en: 'Scale Logic & Pentatonics' },
    summary: {
      tr: 'Minör Pentatonik, Majör ve Blues gam kalıplarını 3D klavyede kök nota vurgularıyla tanıyın.',
      en: 'Visualize Minor Pentatonic, Major, and Blues patterns across the 3D fretboard.',
    },
    durationMinutes: 6,
    steps: [
      {
        id: 'scale-1',
        title: { tr: 'La Minör Pentatonik', en: 'A Minor Pentatonic' },
        body: {
          tr: 'Sadece 5 notadan oluştuğu için neredeyse her rock/blues doğaçlamasında uyumlu duyulur. Altın noktalar kök (La/A) notalardır.',
          en: 'Built from just 5 notes, it works over countless rock and blues grooves. Amber dots mark roots (A).',
        },
        scale: { rootPc: 9, scaleId: 'minor-pentatonic' },
      },
      {
        id: 'scale-2',
        title: { tr: 'Do Majör Gamı', en: 'C Major Scale' },
        body: {
          tr: 'Hiç diyez veya bemol içermeyen doğal gamdır (Do-Re-Mi-Fa-Sol-La-Si). Klavye mantığını çözmek için en iyi haritadır.',
          en: 'Contains no sharps or flats (C-D-E-F-G-A-B)—the clearest map for learning intervals.',
        },
        scale: { rootPc: 0, scaleId: 'major' },
      },
      {
        id: 'scale-3',
        title: { tr: 'Mi Blues Gamı', en: 'E Blues Scale' },
        body: {
          tr: 'Minör pentatoniğe eklenen “blue note” (b5) karaktere ifade gücü ve gerginlik katar.',
          en: 'Adds the soulful “blue note” (b5) to minor pentatonic for expressive soloing.',
        },
        scale: { rootPc: 4, scaleId: 'blues' },
      },
    ],
  },
  {
    id: 'arpeggio-fingerstyle',
    number: 8,
    level: 'intermediate',
    title: { tr: 'Arpej & Parmak Stili', en: 'Arpeggios & Fingerstyle' },
    summary: {
      tr: 'Tellerin aynı anda değil, sırayla çekilerek melodik eşlik oluşturulmasını 3D tel titreşimleriyle öğrenin.',
      en: 'Learn to pluck strings one by one for lyrical accompaniment with animated 3D vibration.',
    },
    durationMinutes: 6,
    steps: [
      {
        id: 'arp-1',
        title: { tr: 'Em Arpeji (Bas–Tiz Dalga)', en: 'Em Arpeggio Wave' },
        body: {
          tr: 'Başparmak (p) bas tellerini, işaret–orta–yüzük (i–m–a) parmakları ise ince telleri sırayla çeker.',
          en: 'Thumb plays the bass string while index, middle, and ring fingers pluck the treble strings.',
        },
        chordId: 'Em',
        demoArpeggio: { chordId: 'Em', pattern: [0, 3, 4, 5, 4, 3] },
        defaultBpm: 72,
      },
      {
        id: 'arp-2',
        title: { tr: 'C Majör Arpeji', en: 'C Major Arpeggio' },
        body: {
          tr: 'Kök nota olan 5. tel (A) üzerinden başlayıp yukarı çıkıp inen akıcı bir parmak paterni dinleyin.',
          en: 'Start on the A-string root and roll smoothly up and down through the chord tones.',
        },
        chordId: 'C',
        demoArpeggio: { chordId: 'C', pattern: [1, 2, 3, 4, 3, 2] },
        defaultBpm: 76,
      },
      {
        id: 'arp-3',
        title: { tr: 'D Majör Arpeji', en: 'D Major Arpeggio' },
        body: {
          tr: 'Klasik veya Akustik gitar seçip bu zarif 4 telli arpeji döngüye alarak çalışın.',
          en: 'Switch to Classical or Acoustic and loop this crisp 4-string arpeggio.',
        },
        chordId: 'D',
        demoArpeggio: { chordId: 'D', pattern: [2, 3, 4, 5, 4, 3] },
        defaultBpm: 80,
      },
    ],
  },

  // ── SEVİYE 3: İLERİ ────────────────────────────────────────────────────
  {
    id: 'caged-system',
    number: 9,
    level: 'advanced',
    title: { tr: 'CAGED Sistemi & Klavye Haritası', en: 'CAGED System & Fretboard Map' },
    summary: {
      tr: 'Beş açık akor şeklinin klavyenin her bölgesini nasıl birbirine bağladığını keşfedin.',
      en: 'See how the five open chord shapes interlock to map the entire guitar neck.',
    },
    durationMinutes: 7,
    steps: [
      {
        id: 'cg-1',
        title: { tr: '5 Temel Şekil: C → A → G → E → D', en: 'The 5 Shapes: C → A → G → E → D' },
        body: {
          tr: 'Bu beş açık şekil, bare eklenip kaydırıldığında klavyedeki herhangi bir majör akorun 5 farklı pozisyonunu üretir.',
          en: 'When barred and moved up the neck, these five shapes unlock 5 voicings for every chord.',
        },
        chordId: 'C',
        demoProgression: ['C', 'A', 'G', 'E', 'D'],
        defaultBpm: 66,
      },
      {
        id: 'cg-2',
        title: { tr: 'Akor İçi Gam Bağlantısı', en: 'Connecting Scales to Chords' },
        body: {
          tr: 'Do Majör gamını 3D klavyede açıp her CAGED şeklinin içindeki kök notaları (altın noktalar) takip edin.',
          en: 'Overlay the C Major scale and trace where the root notes (amber dots) anchor each shape.',
        },
        scale: { rootPc: 0, scaleId: 'major' },
      },
    ],
  },
  {
    id: 'modes-mastery',
    number: 10,
    level: 'advanced',
    title: { tr: 'Modlar: Dorian, Phrygian, Mixolydian', en: 'Modes: Dorian, Phrygian & Mixolydian' },
    summary: {
      tr: 'Aynı kök nota üzerinde farklı aralıkların nasıl tamamen farklı atmosferler yarattığını 3D olarak duyun.',
      en: 'Hear and visualize how modal intervals transform mood over the same root note.',
    },
    durationMinutes: 8,
    steps: [
      {
        id: 'mod-1',
        title: { tr: 'Dorian Modu (Parlak Minör)', en: 'Dorian Mode (Bright Minor)' },
        body: {
          tr: 'Re (D) Dorian, doğal minörden daha parlak 6. derecesiyle caz, funk ve rock doğaçlamalarına zarif bir groove verir.',
          en: 'D Dorian features a raised 6th, giving minor jams a smooth jazz, funk, and rock color.',
        },
        scale: { rootPc: 2, scaleId: 'dorian' },
      },
      {
        id: 'mod-2',
        title: { tr: 'Phrygian Modu (Dramatik / Flamenko)', en: 'Phrygian Mode (Spanish / Dark)' },
        body: {
          tr: 'Mi (E) Phrygian, kökün hemen yarım ses üstündeki (Fa) notasıyla güçlü İspanyol/flamenko gerilimi oluşturur.',
          en: 'E Phrygian’s flat 2nd (F over E) evokes dramatic Spanish, flamenco, and metal colors.',
        },
        scale: { rootPc: 4, scaleId: 'phrygian' },
      },
      {
        id: 'mod-3',
        title: { tr: 'Mixolydian Modu (Blues-Rock)', en: 'Mixolydian Mode (Blues-Rock)' },
        body: {
          tr: 'Sol (G) Mixolydian, dominant 7’li akorların doğal gamıdır; enerjik ve özgür bir solo tınısı sunar.',
          en: 'G Mixolydian matches dominant 7th chords with a bright major core and laid-back b7.',
        },
        scale: { rootPc: 7, scaleId: 'mixolydian' },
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
      en: 'Add jazz, neo-soul, and cinematic color with Cmaj7, Am7, Dm7, Gsus4, and Dsus2.',
    },
    durationMinutes: 7,
    steps: [
      {
        id: 'ext-1',
        title: { tr: 'Cmaj7 (Sıcak ve Rüya Gibi)', en: 'Cmaj7 (Lush & Dreamy)' },
        body: {
          tr: 'C majör akorunda işaret parmağınızı kaldırdığınızda açık B (Si) teli devreye girer ve büyüleyici majör 7 rengi doğar.',
          en: 'Simply lift your index finger from C major to let the open B string bloom as the major 7th.',
        },
        chordId: 'Cmaj7',
      },
      {
        id: 'ext-2',
        title: { tr: 'Am7 & Dm7 Dokusu', en: 'Am7 & Dm7 Voicings' },
        body: {
          tr: 'Minör 7’li akorlar daha yumuşak ve modern bir armoni oluşturur.',
          en: 'Minor 7th voicings soften classic minor shapes into modern, velvety harmony.',
        },
        chordId: 'Am7',
        demoProgression: ['Am7', 'Dm7', 'Cmaj7', 'Am7'],
        defaultBpm: 72,
      },
      {
        id: 'ext-3',
        title: { tr: 'Sus2 ve Sus4 Askı Gerilimi', en: 'Sus2 & Sus4 Tension' },
        body: {
          tr: '3. derecenin yerine 2. veya 4. derece geldiğinde açık ve havadar bir beklenti hissi oluşur.',
          en: 'Replacing the 3rd with the 2nd or 4th creates open, shimmering harmonic suspense.',
        },
        chordId: 'Gsus4',
        demoProgression: ['Gsus4', 'G', 'Dsus2', 'D'],
        defaultBpm: 74,
      },
    ],
  },
  {
    id: 'jazz-ii-v-i',
    number: 12,
    level: 'advanced',
    title: { tr: 'ii–V–I Kadansı & Doğaçlama', en: 'ii–V–I Cadence & Improvisation' },
    summary: {
      tr: 'Caz ve modern müziğin en önemli yürüyüşü Dm7 → G7 → Cmaj7 üzerinde akor tonlarını ve gamları birleştirin.',
      en: 'Combine chords and modal scales over the cornerstone Dm7 → G7 → Cmaj7 jazz cadence.',
    },
    durationMinutes: 8,
    steps: [
      {
        id: 'jz-1',
        title: { tr: 'Dm7 → G7 → Cmaj7 Yürüyüşü', en: 'Dm7 → G7 → Cmaj7 Progression' },
        body: {
          tr: 'Bu üçlü yürüyüş gerilimden (ii ve V) tam çözüme (I: Cmaj7) akışın en zarif formülüdür.',
          en: 'This three-chord cadence smoothly pulls from tension (ii and V) into home resolution (I: Cmaj7).',
        },
        goal: {
          tr: 'Döngüyü başlatıp her akorun çözülüm hissini dikkatle dinleyin.',
          en: 'Loop the cadence and notice how each chord pulls toward Cmaj7.',
        },
        chordId: 'Dm7',
        demoProgression: ['Dm7', 'G7', 'Cmaj7', 'Cmaj7'],
        defaultBpm: 68,
      },
      {
        id: 'jz-2',
        title: { tr: 'Hedef Gam: Do Majör / Re Dorian', en: 'Solo Map: C Major / D Dorian' },
        body: {
          tr: 'Üç akor da Do Majör ailesine ait olduğundan, bu 3D gam noktalarının tamamı yürüyüş üzerinde güvenli solo alanıdır.',
          en: 'Because all three chords belong to C Major, every highlighted note works for melodic soloing.',
        },
        tip: {
          tr: 'Her akor değişiminde cümlenizi o akorun kök notasında veya 3. derecesinde bitirmeyi deneyin.',
          en: 'Try ending short melodic phrases on the chord’s root or 3rd as it changes.',
        },
        scale: { rootPc: 0, scaleId: 'major' },
      },
    ],
  },
];
