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

export const INTERMEDIATE_LESSONS: LessonDefinition[] = [
  {
    id: 'barre-and-power',
    number: 5,
    level: 'intermediate',
    title: { tr: 'Bare Akorlar, Power Chord & Susturma Teknikleri', en: 'Barre Chords, Power Chords & Muting' },
    summary: {
      tr: 'E ve A şekilli bare akorlar, hareketli power chord şeması, palm muting ve raking ile temiz rock/ritim çalımı.',
      en: 'Movable E/A barre chords, power chord mapping, palm muting, and raking techniques.',
    },
    durationMinutes: 14,
    sources: [SRC_WIKI],
    practiceSchedule: [
      { task: { tr: '5. perdeden A majör (E-şekli) bare ile başla', en: 'Start E-shape barre at fret 5 (A major)' }, minutes: 4 },
      { task: { tr: '1. perde F akorunda tel-tel netlik testi', en: 'Single-string clarity test on F barre' }, minutes: 4 },
      { task: { tr: 'E5 → G5 → A5 palm-mute riff pratiği', en: 'Palm-muted E5 → G5 → A5 riff drill' }, minutes: 4 },
    ],
    steps: [
      {
        id: 'bp-1',
        title: { tr: 'E-Şekli ve A-Şekli Bare Mantığı', en: 'Movable E-Shape & A-Shape Barres' },
        body: {
          tr: 'Bare akorlarda işaret parmağınız hareketli bir üst eşik (capo) görevi görür. Kalın E telindeki her nota E-şekli bare akorun kökünü, A telindeki her nota ise A-şekli bare akorun kökünü belirler.',
          en: 'Your index finger acts as a movable nut/capo. Any root on low E anchors an E-shape barre; any root on A anchors an A-shape barre.',
        },
        sections: [
          {
            heading: { tr: 'Bilek Yormayan Kaldıraç Tekniği', en: 'Zero-Strain Leverage Method' },
            content: {
              tr: 'Başparmağınızla sapı mengene gibi sıkmak elinizi saniyeler içinde yorar. Bunun yerine işaret parmağınızı hafifçe kemikli dış kenarına çevirin ve sağ ön kolunuzla gitar gövdesini hafifçe göğsünüze bastırarak doğal kaldıraç oluşturun.',
              en: 'Avoid clamping hard with your thumb. Roll finger 1 slightly onto its firmer bony edge and pull gently back with your strumming forearm.',
            },
          },
        ],
        comparisonTable: {
          headers: [{ tr: 'Perde', en: 'Fret' }, { tr: 'E-Şekli (Kök T1)', en: 'E-Shape (String 1)' }, { tr: 'A-Şekli (Kök T2)', en: 'A-Shape (String 2)' }],
          rows: [
            [{ tr: '1. Perde', en: 'Fret 1' }, { tr: 'F / Fm', en: 'F / Fm' }, { tr: 'Bb / Bbm', en: 'Bb / Bbm' }],
            [{ tr: '2. Perde', en: 'Fret 2' }, { tr: 'F# / F#m', en: 'F# / F#m' }, { tr: 'B / Bm', en: 'B / Bm' }],
            [{ tr: '3. Perde', en: 'Fret 3' }, { tr: 'G / Gm', en: 'G / Gm' }, { tr: 'C / Cm', en: 'C / Cm' }],
            [{ tr: '5. Perde', en: 'Fret 5' }, { tr: 'A / Am', en: 'A / Am' }, { tr: 'D / Dm', en: 'D / Dm' }],
          ],
        },
        checklist: [
          { tr: 'F akorunda 6 tel tek tek çalındığında cızırtı yok', en: 'All 6 strings ring clearly on F' },
          { tr: 'Bm akorunda kalın E teli işaret parmağı ucuyla susturuldu', en: 'Low E is muted cleanly on Bm' },
        ],
        chordId: 'F',
      },
      {
        id: 'bp-2',
        title: { tr: 'Power Chords (1–5), Palm Muting & Raking', en: 'Power Chords, Palm Muting & Raking' },
        body: {
          tr: 'Wikibooks’a göre power chord sadece kök ve beşliden oluştuğu için ne majör ne minördür. Yüksek gain/distortion altında armoniyi çamurlaştırmadan en güçlü rock tonunu üretir.',
          en: 'Combining only root and fifth makes power chords neutral and devastatingly tight under overdrive or distortion.',
        },
        sections: [
          {
            heading: { tr: 'Palm Muting & İstenmeyen Tel Susturma', en: 'Palm Muting & String Control' },
            content: {
              tr: 'Sağ elinizin dış etli kenarını köprü eşiğinin (saddle) tam üstüne hafifçe değdirin. Çok ileri giderseniz ses tamamen ölür; tam sınırda tutarsanız tok ve ritmik "chug" sesi elde edersiniz.',
              en: 'Lightly rest the karate-chop edge of your picking hand right where strings leave the bridge saddles for a tight percussive thump.',
            },
          },
        ],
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
        question: { tr: 'E-şekli bare akor 5. perdede hangi majör akoru verir?', en: 'Which chord is an E-shape barre on fret 5?' },
        options: [{ tr: 'A Majör', en: 'A Major' }, { tr: 'D Majör', en: 'D Major' }, { tr: 'G Majör', en: 'G Major' }],
        correctIndex: 0,
        explanation: { tr: 'Kalın E telinin 5. perdesi La (A) notasıdır.', en: 'Fret 5 on the low E string is A.' },
      },
    ],
  },
  {
    id: 'triads-and-cycle4',
    number: 6,
    level: 'intermediate',
    title: { tr: 'Üçlüler (Triads), Çevrimler & Dörtlü Çemberi', en: 'Triads, Inversions & Cycle of 4ths' },
    summary: {
      tr: 'Berklee (Rick Peckham) & Open Music Theory ile üçlülerin üst üste dizilişi, 1-3-5 fonksiyonları, çevrimler ve 12 tonluk Cycle 4.',
      en: 'Master triad construction, 1–3–5 harmonic functions, inversions, and the 12-key Cycle of 4ths.',
    },
    durationMinutes: 14,
    sources: [SRC_BERKLEE, SRC_OMT],
    steps: [
      {
        id: 'tri-1',
        title: { tr: 'Triad Türleri ve Çevrimleri (Inversions)', en: 'Triad Types & Inversions' },
        body: {
          tr: 'Rick Peckham’ın vurguladığı gibi: akor ve arpej aynı notaların eşzamanlı veya sıralı çalınışıdır. Her üç sesin köke göre bir "fonksiyonu" vardır: 1 (kök), 3 (üçlü), 5 (beşli). En alttaki nota değişirse akorun çevrimi değişir.',
          en: 'Chords and arpeggios are two sides of the same coin. Each note has a function (1, 3, 5) relative to the root; changing the lowest note produces inversions.',
        },
        comparisonTable: {
          headers: [{ tr: 'Triad Türü', en: 'Quality' }, { tr: 'Aralık Yapısı', en: 'Intervals' }, { tr: 'Yarım Sesler', en: 'Semitones' }, { tr: 'C Örneği', en: 'C Example' }],
          rows: [
            [{ tr: 'Majör', en: 'Major' }, { tr: '1 – 3 – 5', en: '1 – 3 – 5' }, { tr: 'M3 (4) + m3 (3)', en: '4 + 3' }, { tr: 'C – E – G', en: 'C – E – G' }],
            [{ tr: 'Minör', en: 'Minor' }, { tr: '1 – b3 – 5', en: '1 – b3 – 5' }, { tr: 'm3 (3) + M3 (4)', en: '3 + 4' }, { tr: 'C – Eb – G', en: 'C – Eb – G' }],
            [{ tr: 'Eksik (Dim)', en: 'Diminished' }, { tr: '1 – b3 – b5', en: '1 – b3 – b5' }, { tr: 'm3 (3) + m3 (3)', en: '3 + 3' }, { tr: 'C – Eb – Gb', en: 'C – Eb – Gb' }],
            [{ tr: 'Artık (Aug)', en: 'Augmented' }, { tr: '1 – 3 – #5', en: '1 – 3 – #5' }, { tr: 'M3 (4) + M3 (4)', en: '4 + 4' }, { tr: 'C – E – G#', en: 'C – E – G#' }],
          ],
        },
        chordId: 'C',
      },
      {
        id: 'tri-2',
        title: { tr: 'Dörtlü Çemberi (Cycle of 4ths) ile 12 Ton', en: 'Cycle of 4ths Across All 12 Keys' },
        body: {
          tr: 'Akor yürüyüşleri pop, R&B, blues ve cazda en çok 4’lü yukarı (veya 5’li aşağı) ilerler: C → F → Bb → Eb → Ab → Db → Gb → B → E → A → D → G → C. Yeni bir akor veya triad şeklini bu çemberde 12 tonda gezmek klavyeyi tamamen ezberletir.',
          en: 'Practice any new voicing around the Cycle of 4ths (C → F → Bb → Eb → ... → G → C) to cover all 12 keys with zero repetition.',
        },
        chordId: 'E7',
        demoProgression: ['E7', 'A7', 'D7', 'G7'],
        defaultBpm: 76,
      },
    ],
    quiz: [
      {
        question: { tr: 'Eksik (diminished) triad hangi iki üçlü aralığından oluşur?', en: 'Which stacked intervals form a diminished triad?' },
        options: [{ tr: 'İki adet Minör 3’lü (3 + 3)', en: 'Two minor 3rds (3 + 3)' }, { tr: 'İki adet Majör 3’lü (4 + 4)', en: 'Two major 3rds (4 + 4)' }, { tr: 'M3 + m3', en: 'M3 + m3' }],
        correctIndex: 0,
        explanation: { tr: '1 – b3 – b5 yapısı 3 + 3 yarım sesten oluşur.', en: 'Diminished triads stack two minor 3rds (3 + 3 semitones).' },
      },
    ],
  },
  {
    id: 'scale-positions',
    number: 7,
    level: 'intermediate',
    title: { tr: 'El Pozisyonları, Gam Formülü & Pentatonik', en: 'Hand Positions, Major Scale & Pentatonics' },
    summary: {
      tr: 'Berklee (Larry Baione) el pozisyonları (1., 2., 5., 7. pozisyon), tek telden çapraz tele geçiş ve A Minör Pentatonik.',
      en: 'Apply Berklee hand positions, single-string WWHWWWH steps, and cross-string A Minor Pentatonic.',
    },
    durationMinutes: 14,
    sources: [SRC_BERKLEE, SRC_OMT],
    steps: [
      {
        id: 'sp-1',
        title: { tr: 'Berklee Pozisyon Sistemi', en: 'Berklee Hand Position System' },
        body: {
          tr: 'Bir pozisyon, işaret parmağınızın (1) bastığı perde numarasıyla adlandırılır. Tek tel üzerinde 1 oktavlık majör gam 12 perde sürer (W–W–H–W–W–W–H); teller arası geçiş yaparak aynı gamı elinizi hiç kaydırmadan 4 perdelik bir kutuda çalarsınız.',
          en: 'A position is named after the fret covered by finger 1. Crossing strings compresses a 12-fret single-string scale into one comfortable 4-fret hand span.',
        },
        comparisonTable: {
          headers: [{ tr: 'Pozisyon', en: 'Position' }, { tr: '1. Parmak', en: 'Finger 1' }, { tr: '4. Parmak', en: 'Finger 4' }],
          rows: [
            [{ tr: '1. Pozisyon', en: '1st Position' }, { tr: '1. Perde', en: 'Fret 1' }, { tr: '4. Perde', en: 'Fret 4' }],
            [{ tr: '2. Pozisyon', en: '2nd Position' }, { tr: '2. Perde', en: 'Fret 2' }, { tr: '5. Perde', en: 'Fret 5' }],
            [{ tr: '5. Pozisyon', en: '5th Position' }, { tr: '5. Perde', en: 'Fret 5' }, { tr: '8. Perde', en: 'Fret 8' }],
            [{ tr: '7. Pozisyon', en: '7th Position' }, { tr: '7. Perde', en: 'Fret 7' }, { tr: '10. Perde', en: 'Fret 10' }],
          ],
        },
        scale: { rootPc: 0, scaleId: 'major' },
      },
      {
        id: 'sp-2',
        title: { tr: '5. Pozisyonda A Minör Pentatonik & Blues', en: 'A Minor Pentatonic in 5th Position' },
        body: {
          tr: '5 notalı bu kutuyu öğrenirken sadece yukarı-aşağı koşmayın; her kısa cümleyi altın renkli kök notalarda (A) sonlandırın.',
          en: 'Don’t just run up and down the box—end short phrases on the amber root notes (A) so your lines sound intentional.',
        },
        challenge: {
          type: 'note',
          prompt: { tr: 'Sıra Sende: Kalın E telinde 5. perdeye (Kök A) tıklayın.', en: 'Your Turn: Click fret 5 (Root A) on the lowest E string.' },
          targetStringIndex: 0,
          targetFret: 5,
        },
        scale: { rootPc: 9, scaleId: 'minor-pentatonic' },
      },
    ],
    quiz: [
      {
        question: { tr: 'Tek bir tel üzerinde 1 oktavlık majör gam kaç perde mesafe kaplar?', en: 'How many frets does a one-octave major scale span on one single string?' },
        options: [{ tr: '12 perde', en: '12 frets' }, { tr: '5 perde', en: '5 frets' }, { tr: '7 perde', en: '7 frets' }],
        correctIndex: 0,
        explanation: { tr: 'W-W-H-W-W-W-H toplamı 2+2+1+2+2+2+1 = 12 yarım sestir.', en: 'W-W-H-W-W-W-H sums to exactly 12 semitones (12 frets).' },
      },
    ],
  },
  {
    id: 'fingerstyle-and-tunings',
    number: 8,
    level: 'intermediate',
    title: { tr: 'Fingerstyle (p-i-m-a), Notasyon & Alternatif Akort', en: 'Fingerstyle, Notations & Alternate Tunings' },
    summary: {
      tr: 'Berklee (Abigail Aronson Zocher): arpej vs melodik doku, parmak ses dengesi, 3 notasyon karşılaştırması ve Drop D / Open D.',
      en: 'Master p–i–m–a dynamic balance, compare staff/TAB/chord grids, and explore Drop D and Open D tunings.',
    },
    durationMinutes: 14,
    sources: [SRC_BERKLEE, SRC_WIKI],
    steps: [
      {
        id: 'fs-1',
        title: { tr: 'p–i–m–a Ses Dengesi & 3 Adımlı Metronom Pratiği', en: 'p–i–m–a Balance & 3-Step Metronome Study' },
        body: {
          tr: 'Arpejlerde sol el bir akoru sabit tutarken sağ el parmakları arka arkaya aynı parmağı tekrarlamadan döner. Berklee yöntemi 3 aşamadan oluşur: (1) Metronom nabzının tam ortasına oturmak, (2) Tüm gerginliği bırakıp gevşek tekrar etmek, (3) Sırayla p, i, m ve a parmaklarının ses seviyesini ve tonunu eşitlemek.',
          en: 'Practice arpeggios in 3 focused layers: (1) Sit deep in the metronome pulse, (2) Release all hand tension via relaxed repetition, (3) Balance volume and tone individually across p, i, m, and a.',
        },
        tabColumns: [
          { frets: [0, null, null, null, null, null] },
          { frets: [null, null, null, 0, null, null] },
          { frets: [null, null, null, null, 0, null] },
          { frets: [null, null, null, null, null, 0] },
          { frets: [null, null, null, null, 0, null] },
          { frets: [null, null, null, 0, null, null] },
        ],
        chordId: 'Em',
        demoArpeggio: { chordId: 'Em', pattern: [0, 3, 4, 5, 4, 3] },
        defaultBpm: 72,
      },
      {
        id: 'fs-2',
        title: { tr: 'Alternatif Akortlar (Drop D & Open D)', en: 'Alternate Tunings (Drop D & Open D)' },
        body: {
          tr: 'Open D (D–A–D–F#–A–D) akordunda boş teller doğrudan D majör akoru verir. 5. ve 3. tellerde hareketli "Brick" ve "Wedge" şekillerini kaydırıp diğer telleri drone olarak bırakarak sinematik akustik armoniler üretebilirsiniz.',
          en: 'Open D (D–A–D–F#–A–D) lets open strings ring a full D major chord. Slide simple two-finger "Brick" and "Wedge" shapes on strings 5 & 3 against ringing drone strings.',
        },
        comparisonTable: {
          headers: [{ tr: 'Akort', en: 'Tuning' }, { tr: 'Teller (6→1)', en: 'Strings (6→1)' }, { tr: 'Kullanım', en: 'Use Case' }],
          rows: [
            [{ tr: 'Standart', en: 'Standard' }, { tr: 'E–A–D–G–B–E', en: 'E–A–D–G–B–E' }, { tr: 'Tüm türler', en: 'All styles' }],
            [{ tr: 'Drop D', en: 'Drop D' }, { tr: 'D–A–D–G–B–E', en: 'D–A–D–G–B–E' }, { tr: 'Tek parmak power chord / rock', en: 'Heavy rock riffs' }],
            [{ tr: 'Open D', en: 'Open D' }, { tr: 'D–A–D–F#–A–D', en: 'D–A–D–F#–A–D' }, { tr: 'Slide / akustik drone', en: 'Slide / folk drones' }],
          ],
        },
        chordId: 'D',
        demoArpeggio: { chordId: 'D', pattern: [2, 3, 4, 5, 4, 3] },
        defaultBpm: 76,
      },
    ],
    quiz: [
      {
        question: { tr: 'Open D akordunda boş teller aynı anda vurulduğunda hangi akor duyulur?', en: 'Which chord rings when all open strings are strummed in Open D tuning?' },
        options: [{ tr: 'D Majör', en: 'D Major' }, { tr: 'E Minör', en: 'E Minor' }, { tr: 'C Majör', en: 'C Major' }],
        correctIndex: 0,
        explanation: { tr: 'D–A–D–F#–A–D notaları yalnızca D, F# ve A (D majör triad) içerir.', en: 'D, F#, and A spell a full D major triad.' },
      },
    ],
  },
];
