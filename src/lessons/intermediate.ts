import type { LessonDefinition } from './types';

export const INTERMEDIATE_LESSONS: LessonDefinition[] = [
  {
    id: 'barre-and-power',
    number: 5,
    level: 'intermediate',
    title: { tr: 'Bare Akorlar & Power Chord’lar', en: 'Barre & Power Chords' },
    summary: {
      tr: 'F ve Bm bare şekilleriyle tüm klavyeyi açın; rock müziğin gücü E5, G5, A5 akorlarını öğrenin.',
      en: 'Unlock the entire neck with F and Bm barre chords plus punchy E5, G5, and A5 power chords.',
    },
    durationMinutes: 9,
    steps: [
      {
        id: 'bp-1',
        title: { tr: 'F Majör (E-Şekli Tam Bare)', en: 'F Major (E-Shape Full Barre)' },
        body: {
          tr: 'İşaret parmağınızı (1) 1. perdede etli ön kısmıyla değil, hafifçe yan çevirerek sert kemikli kenarıyla bastırın. Bu sayede çok daha az güçle tüm 6 teli temiz duyurursunuz.',
          en: 'Roll your index finger slightly onto its firmer bony outer edge across fret 1. You need far less squeezing pressure to ring all 6 strings cleanly.',
        },
        mistakes: [
          {
            problem: { tr: 'Orta teller (D ve G) boğuk geliyor', en: 'Middle strings sound muted' },
            fix: { tr: 'İşaret parmağınızı hafifçe yukarı/aşağı kaydırarak parmak eklem kıvrımını tel aralığına denk getirin.', en: 'Shift your index finger slightly up/down so crease joints avoid resting directly on strings.' },
          },
        ],
        drill: {
          label: { tr: 'F akorunu 6 tel tek tek temiz çalarak kontrol edin', en: 'Arpeggiate all 6 strings of F cleanly' },
          targetReps: 4,
          bpm: 60,
        },
        chordId: 'F',
      },
      {
        id: 'bp-2',
        title: { tr: 'Bm (A-Şekli Bare)', en: 'Bm (A-Shape Barre)' },
        body: {
          tr: 'A minör şeklinin 2 perde yukarı kaydırılmış halidir. İşaret parmağınızın ucu en kalın E teline hafifçe değerek onu susturmalıdır (×).',
          en: 'Am shifted up two frets. Let the tip of your index finger lightly touch and mute the low E string (×).',
        },
        chordId: 'Bm',
      },
      {
        id: 'bp-3',
        title: { tr: 'Power Chord (E5 → G5 → A5)', en: 'Power Chords (E5 → G5 → A5)' },
        body: {
          tr: 'Power chord sadece kök (1) ve beşli (5) notadan oluşur. Üçlü nota olmadığı için majör veya minör değildir; elektro gitarda overdrive/distortion altında çamurlaşmadan dev gibi tınlar.',
          en: 'Power chords contain only root (1) and fifth (5). With no 3rd, they stay tight and aggressive under electric guitar overdrive.',
        },
        theory: {
          formula: '1 – 5  (E – B)',
          explanation: {
            tr: 'İki notalı bu yapı aynı zamanda rock bas gitar riffleri için de birebir aynı şekle sahiptir.',
            en: 'This movable two-note shape works identically across bass and rock guitar riffs.',
          },
        },
        tabColumns: [
          { frets: [0, 2, 2, null, null, null], label: 'E5' },
          { frets: [3, 5, 5, null, null, null], label: 'G5' },
          { frets: [null, 0, 2, 2, null, null], label: 'A5' },
          { frets: [0, 2, 2, null, null, null], label: 'E5' },
        ],
        chordId: 'E5',
        demoProgression: ['E5', 'G5', 'A5', 'E5'],
        defaultBpm: 92,
      },
    ],
    quiz: [
      {
        question: { tr: 'Power chord neden ne majör ne de minördür?', en: 'Why is a power chord neither major nor minor?' },
        options: [
          { tr: 'İçinde 3. derece (majör/minör üçlü) bulunmadığı için', en: 'Because it omits the 3rd degree' },
          { tr: 'Sadece boş tellerle çalındığı için', en: 'Because it uses only open strings' },
          { tr: 'Her zaman 4 sesli olduğu için', en: 'Because it always has 4 notes' },
        ],
        correctIndex: 0,
        explanation: {
          tr: 'Bir akorun majör mü minör mü olduğunu 3. derece belirler; power chord sadece 1 ve 5 içerir.',
          en: 'The 3rd determines major vs minor quality; power chords contain only 1 and 5.',
        },
      },
    ],
  },
  {
    id: 'sevenths-and-blues',
    number: 6,
    level: 'intermediate',
    title: { tr: '7’li Akorlar & Blues Kalıbı', en: 'Dominant 7th Chords & Blues' },
    summary: {
      tr: 'E7, A7, D7 ve G7 ile blues gerilimini, çözüm hissini ve shuffle vuruşunu öğrenin.',
      en: 'Learn tension and resolution using E7, A7, D7, and G7 in a classic blues groove.',
    },
    durationMinutes: 9,
    steps: [
      {
        id: 'bl-1',
        title: { tr: 'E7 ve Dominant 7 Gerilimi', en: 'E7 & Dominant Tension' },
        body: {
          tr: 'E majöre eklenen bemol 7’li nota (D / Re), akorun bir sonraki akora (genellikle A) doğru çözülmesini isteyen karakteristik bir blues çekim gücü yaratır.',
          en: 'Adding the flat 7th (D) to E major creates strong harmonic gravity pulling toward A.',
        },
        theory: {
          formula: '1 – 3 – 5 – b7  (E – G# – B – D)',
          explanation: {
            tr: '3. derece (G#) ile b7 (D) arasındaki triton aralığı tüm blues ve caz çözümlerinin motorudur.',
            en: 'The tritone between 3rd (G#) and b7 (D) drives classic blues and jazz resolutions.',
          },
        },
        chordId: 'E7',
      },
      {
        id: 'bl-2',
        title: { tr: 'Blues Yürüyüşü: E7 → A7 → E7 → D7', en: 'Blues Vamp: E7 → A7 → E7 → D7' },
        body: {
          tr: 'Elektro gitar moduna geçip bu yürüyüşü döngüde çalarak 7’li akorların sıcak drive tonunu hissedin.',
          en: 'Switch to Electric guitar and loop this vamp to hear how 7th chords growl with mild drive.',
        },
        strumPattern: [
          { label: '1', direction: 'down', accent: true },
          { label: '&', direction: 'up' },
          { label: '2', direction: 'down' },
          { label: '&', direction: 'up' },
          { label: '3', direction: 'down', accent: true },
          { label: '&', direction: 'up' },
          { label: '4', direction: 'down' },
          { label: '&', direction: 'up' },
        ],
        chordId: 'E7',
        demoProgression: ['E7', 'A7', 'E7', 'D7'],
        defaultBpm: 84,
      },
    ],
    quiz: [
      {
        question: { tr: 'Dominant 7 akorunun aralık formülü nedir?', en: 'What is the interval formula of a Dominant 7th chord?' },
        options: [
          { tr: '1 – 3 – 5 – b7', en: '1 – 3 – 5 – b7' },
          { tr: '1 – b3 – 5', en: '1 – b3 – 5' },
          { tr: '1 – 3 – 5 – 7', en: '1 – 3 – 5 – 7' },
        ],
        correctIndex: 0,
        explanation: {
          tr: 'Majör üçlü (3) ile bemol yedili (b7) bir araya gelince dominant 7 oluşur.',
          en: 'Major 3rd + flat 7th defines the dominant 7th chord.',
        },
      },
    ],
  },
  {
    id: 'scale-logic',
    number: 7,
    level: 'intermediate',
    title: { tr: 'Gamların Mantığı & Pentatonik Solo', en: 'Scale Logic & Pentatonic Soloing' },
    summary: {
      tr: 'La Minör Pentatonik, Do Majör ve Mi Blues kalıplarını 3D klavyede kök nota vurgularıyla keşfedin.',
      en: 'Learn Minor Pentatonic, Major, and Blues patterns with highlighted root anchors in 3D.',
    },
    durationMinutes: 9,
    steps: [
      {
        id: 'scale-1',
        title: { tr: 'La Minör Pentatonik (1. Kutu)', en: 'A Minor Pentatonic (Box 1)' },
        body: {
          tr: '5 notalı bu gamda uyumsuz nota neredeyse yoktur. Altın renkli noktalar kök notalardır (A / La). Melodi kurarken cümlelerinizi bu kök notalarda bitirmeyi deneyin.',
          en: 'With only 5 notes, almost every choice sounds musical. Amber markers show roots (A)—resolve your short phrases on them.',
        },
        theory: {
          formula: '1 – b3 – 4 – 5 – b7  (A – C – D – E – G)',
          explanation: {
            tr: 'Doğal minörden yarım ses gerilimi yaratan 2. ve 6. dereceler çıkarılarak oluşturulur.',
            en: 'Built by removing the 2nd and 6th degrees from natural minor.',
          },
        },
        challenge: {
          type: 'note',
          prompt: { tr: 'Sıra Sende: En kalın E telinde 5. perdeye (Kök La / A) tıklayın.', en: 'Your Turn: Click fret 5 (Root A) on the lowest E string.' },
          targetStringIndex: 0,
          targetFret: 5,
        },
        scale: { rootPc: 9, scaleId: 'minor-pentatonic' },
      },
      {
        id: 'scale-2',
        title: { tr: 'Do Majör Gamı ve Tam/Yarım Adımlar', en: 'C Major Scale Intervals' },
        body: {
          tr: 'Tüm majör gamların evrensel şablonu: Tam – Tam – Yarım – Tam – Tam – Tam – Yarım (W-W-H-W-W-W-H).',
          en: 'Every major scale follows the universal step pattern: Whole – Whole – Half – Whole – Whole – Whole – Half.',
        },
        theory: {
          formula: 'W – W – H – W – W – W – H',
          explanation: {
            tr: 'Mi–Fa ve Si–Do arasında doğal olarak yarım ses (1 perde) mesafe vardır.',
            en: 'E–F and B–C are naturally one half-step (1 fret) apart.',
          },
        },
        scale: { rootPc: 0, scaleId: 'major' },
      },
      {
        id: 'scale-3',
        title: { tr: 'Mi Blues Gamı (b5 Blue Note)', en: 'E Blues Scale (b5 Blue Note)' },
        body: {
          tr: 'Minör pentatoniğe eklenen b5 (Bb) notası hızlı geçiş notası olarak kullanıldığında müthiş bir ifade gücü verir.',
          en: 'Use the added b5 ("blue note") as a passing tone for gritty, soulful phrasing.',
        },
        scale: { rootPc: 4, scaleId: 'blues' },
      },
    ],
    quiz: [
      {
        question: { tr: 'Minör pentatonik gam kaç farklı notadan oluşur?', en: 'How many notes are in a minor pentatonic scale?' },
        options: [
          { tr: '5 nota', en: '5 notes' },
          { tr: '7 nota', en: '7 notes' },
          { tr: '12 nota', en: '12 notes' },
        ],
        correctIndex: 0,
        explanation: {
          tr: 'Penta = 5 demektir; pentatonik gam 5 notalı bir yapıdır.',
          en: 'Penta means five—every pentatonic scale contains 5 distinct notes.',
        },
      },
    ],
  },
  {
    id: 'arpeggio-fingerstyle',
    number: 8,
    level: 'intermediate',
    title: { tr: 'Arpej & Parmak Stili (Fingerstyle)', en: 'Arpeggios & Fingerstyle' },
    summary: {
      tr: 'p–i–m–a parmak görev dağılımı ve etkileşimli TAB şeridiyle melodik arpejler çalın.',
      en: 'Learn p–i–m–a finger assignments and roll lyrical arpeggios along the TAB strip.',
    },
    durationMinutes: 8,
    steps: [
      {
        id: 'arp-1',
        title: { tr: 'Em Arpeji (p – i – m – a)', en: 'Em Arpeggio (p – i – m – a)' },
        body: {
          tr: 'Başparmak (p) bas telleri (E, A, D) yönetir; işaret (i) G telini, orta (m) B telini, yüzük (a) ince E telini çeker. Her parmak kendi telinde hazır bekler.',
          en: 'Thumb (p) covers the bass strings (E, A, D); index (i) plays G, middle (m) plays B, ring (a) plays high E.',
        },
        tabColumns: [
          { frets: [0, null, null, null, null, null] },
          { frets: [null, null, null, 0, null, null] },
          { frets: [null, null, null, null, 0, null] },
          { frets: [null, null, null, null, null, 0] },
          { frets: [null, null, null, null, 0, null] },
          { frets: [null, null, null, 0, null, null] },
        ],
        drill: {
          label: { tr: 'Eşit ses seviyesinde 4 tur arpej çalın', en: 'Play 4 even loops of Em arpeggio' },
          targetReps: 4,
          bpm: 72,
        },
        chordId: 'Em',
        demoArpeggio: { chordId: 'Em', pattern: [0, 3, 4, 5, 4, 3] },
        defaultBpm: 72,
      },
      {
        id: 'arp-2',
        title: { tr: 'C Majör İçten Dışa Arpej', en: 'C Major Flowing Arpeggio' },
        body: {
          tr: 'Başparmağınız bu kez 5. tel (A) üzerindeki C kök notasıyla başlar ve akor notalarını yumuşak bir dalga gibi döndürür.',
          en: 'Start with the thumb on the 5th-string root (C) and roll smoothly through the chord tones.',
        },
        chordId: 'C',
        demoArpeggio: { chordId: 'C', pattern: [1, 2, 3, 4, 3, 2] },
        defaultBpm: 76,
      },
    ],
    quiz: [
      {
        question: { tr: 'Klasik parmak stili notasyonunda "p" hangi parmağı ifade eder?', en: 'In fingerstyle notation, which finger is "p"?' },
        options: [
          { tr: 'Başparmak (pulgar)', en: 'Thumb (pulgar)' },
          { tr: 'Serçe parmak', en: 'Pinky finger' },
          { tr: 'Orta parmak', en: 'Middle finger' },
        ],
        correctIndex: 0,
        explanation: {
          tr: 'p = başparmak, i = işaret, m = orta, a = yüzük parmağıdır.',
          en: 'p = thumb, i = index, m = middle, a = ring.',
        },
      },
    ],
  },
];
