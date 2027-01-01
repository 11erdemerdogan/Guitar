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
    title: { tr: 'Bare Akorlar, Power Chord & Susturma', en: 'Barre Chords, Power Chords & Muting' },
    summary: {
      tr: 'E ve A şekilli bare akorlar, hareketli power chord riffleri, palm muting ve raking teknikleri.',
      en: 'Movable E- and A-shape barre chords, rock power chords, palm muting, and clean string muting.',
    },
    durationMinutes: 12,
    sources: [SRC_WIKI],
    steps: [
      {
        id: 'bp-1',
        title: { tr: 'F Majör (E-Şekli Bare) & Kemik Kenarı', en: 'F Major Barre & Bony Edge' },
        body: {
          tr: 'Bare akorlarda işaret parmağını düz bastırmak yerine hafifçe sol (kemikli) kenarına çevirin. E-şekli bare akorunu 1. perdede (F), 3. perdede (G), 5. perdede (A) kaydırarak tüm majör akorları çalabilirsiniz.',
          en: 'Roll your index finger slightly onto its firm outer edge. Shifting the E-shape barre turns fret 1 into F, fret 3 into G, and fret 5 into A.',
        },
        mistakes: [
          {
            problem: { tr: 'Bilekte çabuk yorulma', en: 'Fast wrist fatigue' },
            fix: { tr: 'Parmaklarınızla mengene gibi sıkmak yerine sağ kolunuzla gitar gövdesini hafifçe geri çekerek kaldıraç etkisi yaratın.', en: 'Pull gently back with your strumming forearm to create natural leverage instead of clamping hard.' },
          },
        ],
        drill: {
          label: { tr: 'F akorunda 6 teli tek tek temiz duyurun (4 tekrar)', en: 'Pick all 6 strings of F cleanly (4 reps)' },
          targetReps: 4,
          bpm: 60,
        },
        chordId: 'F',
      },
      {
        id: 'bp-2',
        title: { tr: 'Power Chords, Palm Muting & Raking', en: 'Power Chords, Palm Muting & Raking' },
        body: {
          tr: 'Wikibooks’a göre Power chord (1–5) sadece kök ve beşli notadan oluşur. Sağ elinizin ayasını köprüye hafifçe yaslayarak yapılan palm muting, rock ve metal rifflerine sıkı ve vurgulu bir atak verir.',
          en: 'Power chords (1–5) combine only root and fifth. Resting the edge of your picking hand lightly on the bridge produces tight, percussive palm-muted riffs.',
        },
        theory: {
          formula: '1 – 5  (E5: E–B | G5: G–D | A5: A–E)',
          explanation: {
            tr: 'Üçlü nota olmadığından yüksek gain/overdrive altında çamurlaşmaz.',
            en: 'Without a 3rd interval, power chords stay punchy and clear under heavy overdrive.',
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
        question: { tr: 'E-şekli tam bare akor 3. perdede hangi akoru verir?', en: 'Which chord is an E-shape barre on fret 3?' },
        options: [
          { tr: 'G (Sol) Majör', en: 'G Major' },
          { tr: 'A (La) Majör', en: 'A Major' },
          { tr: 'D (Re) Majör', en: 'D Major' },
        ],
        correctIndex: 0,
        explanation: {
          tr: 'Kalın E telinin 3. perdesi Sol (G) notasıdır.',
          en: 'Fret 3 on the lowest E string is G.',
        },
      },
    ],
  },
  {
    id: 'triads-and-cycle4',
    number: 6,
    level: 'intermediate',
    title: { tr: 'Üçlüler (Triads), Çevrimler & Dörtlü Çemberi', en: 'Triads, Inversions & Cycle of 4ths' },
    summary: {
      tr: 'Berklee (Rick Peckham) ve Open Music Theory yaklaşımıyla 1–3–5 fonksiyonları, triad çevrimleri ve 12 tonluk dörtlü çemberi.',
      en: 'Learn 1–3–5 chord functions, triad inversions, and the Cycle of 4ths (Berklee & Open Music Theory).',
    },
    durationMinutes: 12,
    sources: [SRC_BERKLEE, SRC_OMT],
    steps: [
      {
        id: 'tri-1',
        title: { tr: 'Triad Kurulumu: Üst Üste Üçlüler', en: 'Building Triads by Stacking 3rds' },
        body: {
          tr: 'Rick Peckham’a göre gitar klavyesinde akor ve melodi aynı madalyonun iki yüzüdür. Majör triad: altta bir majör üçlü (4 yarım ses, C→E) + üstte bir minör üçlü (3 yarım ses, E→G). Bu notalara "fonksiyon" denir: 1=kök, 3=üçlü, 5=beşli.',
          en: 'A major triad stacks a major 3rd (4 semitones, C→E) underneath a minor 3rd (3 semitones, E→G). Function labels (1, 3, 5) tell you each note’s exact harmonic job.',
        },
        theory: {
          formula: 'Majör: M3 + m3 (4+3)  |  Minör: m3 + M3 (3+4)',
          explanation: {
            tr: 'Üç notanın sırası değişse de (C–E–G, E–G–C veya G–C–E) aynı C majör triad’ı (çevrimleri) elde edilir.',
            en: 'Rearranging C–E–G creates 1st inversion (E bass) and 2nd inversion (G bass).',
          },
        },
        chordId: 'C',
      },
      {
        id: 'tri-2',
        title: { tr: 'Dörtlü Çemberi (Cycle of 4ths)', en: 'Cycle of 4ths Navigation' },
        body: {
          tr: 'Pop, blues, R&B ve cazda akorlar sık sık 4’lü yukarı (veya 5’li aşağı) hareket eder: C → F → Bb → Eb → Ab → Db → Gb → B → E → A → D → G → C. Bu çember tüm 12 tonu tekrarsız dolaşır ve E7 → A7 → D7 → G7 gibi yürüyüşlerin neden bu kadar doğal duyulduğunu açıklar.',
          en: 'Countless songs move up by 4ths (C → F → Bb → Eb → ... → G → C). Practicing chords around the Cycle of 4ths builds mastery in all 12 keys.',
        },
        chordId: 'E7',
        demoProgression: ['E7', 'A7', 'D7', 'G7'],
        defaultBpm: 76,
      },
    ],
    quiz: [
      {
        question: { tr: 'Majör triad hangi iki üçlü aralığın üst üste binmesiyle oluşur?', en: 'Which stacked thirds form a major triad?' },
        options: [
          { tr: 'Altta Majör 3’lü (4) + üstte Minör 3’lü (3)', en: 'Major 3rd (4) underneath Minor 3rd (3)' },
          { tr: 'İki adet Minör 3’lü (3 + 3)', en: 'Two Minor 3rds (3 + 3)' },
          { tr: 'İki adet Tam 4’lü', en: 'Two Perfect 4ths' },
        ],
        correctIndex: 0,
        explanation: {
          tr: 'C → E (4 yarım ses) + E → G (3 yarım ses) = C Majör triad.',
          en: 'Major 3rd + minor 3rd creates a stable major triad.',
        },
      },
    ],
  },
  {
    id: 'scale-positions',
    number: 7,
    level: 'intermediate',
    title: { tr: 'El Pozisyonları, Gam & Pentatonik', en: 'Hand Positions, Scales & Pentatonics' },
    summary: {
      tr: 'Berklee (Larry Baione) el pozisyonu kavramı (1., 2., 5., 7. pozisyon), tek telden çapraz tele geçiş ve A Minör Pentatonik.',
      en: 'Learn Berklee hand positions (1st, 2nd, 5th, 7th), WWHWWWH scale construction, and A Minor Pentatonic.',
    },
    durationMinutes: 12,
    sources: [SRC_BERKLEE, SRC_OMT],
    steps: [
      {
        id: 'sp-1',
        title: { tr: 'Pozisyon Nedir? (1., 2., 5., 7. Pozisyon)', en: 'What is a Hand Position?' },
        body: {
          tr: 'Larry Baione’ye göre gitar pozisyonu 1. parmağınızın bastığı perde numarasıyla tanımlanır: 1. pozisyonda işaret parmağınız 1. perdedeki tüm notaları, 5. pozisyonda 5. perdedeki tüm notaları yönetir. Tek bir telde 1 oktavlık majör gam 12 perde sürerken, teller arası geçerek sadece 4 perdelik bir alanda rahatça çalınır.',
          en: 'A position is defined by the fret your 1st finger plays (1st position = fret 1, 5th position = fret 5). Moving across strings shrinks a 12-fret single-string scale into one compact 4-fret box.',
        },
        theory: {
          formula: 'W – W – H – W – W – W – H',
          explanation: {
            tr: 'Tam adım (W) = 2 perde, Yarım adım (H) = 1 perde. Bu şablon her kök notadan majör gam üretir.',
            en: 'Whole step = 2 frets, half step = 1 fret. Works starting from any note on any string.',
          },
        },
        scale: { rootPc: 0, scaleId: 'major' },
      },
      {
        id: 'sp-2',
        title: { tr: '5. Pozisyonda La Minör Pentatonik', en: 'A Minor Pentatonic in 5th Position' },
        body: {
          tr: 'İşaret parmağınızı 5. perdeye (kalın E telinde La/A) yerleştirin. 5 notalı bu kutuyu yukarı-aşağı çalarken altın renkli kök notalara (A) mutlaka dönün.',
          en: 'Anchor finger 1 at fret 5 (A on the low E string). Practice ascending and descending while resolving phrases back to amber root markers.',
        },
        challenge: {
          type: 'note',
          prompt: { tr: 'Sıra Sende: Kalın E telinde 5. perdeye (A / La kök) tıklayın.', en: 'Your Turn: Click fret 5 (Root A) on the lowest E string.' },
          targetStringIndex: 0,
          targetFret: 5,
        },
        scale: { rootPc: 9, scaleId: 'minor-pentatonic' },
      },
    ],
    quiz: [
      {
        question: { tr: 'Gitarda "5. pozisyon" ne anlama gelir?', en: 'What defines "5th position" on guitar?' },
        options: [
          { tr: '1. (işaret) parmağın 5. perdeyi yönettiği yerleşim', en: '1st (index) finger covering fret 5' },
          { tr: '5. telin boş çalınması', en: 'Playing the open 5th string' },
          { tr: '5 tane akorun sırayla çalınması', en: 'Playing 5 chords in a row' },
        ],
        correctIndex: 0,
        explanation: {
          tr: 'Berklee pozisyon sistemi işaret parmağının bulunduğu perdeyle adlandırılır.',
          en: 'Hand position is always named after the fret covered by finger 1.',
        },
      },
    ],
  },
  {
    id: 'fingerstyle-and-tunings',
    number: 8,
    level: 'intermediate',
    title: { tr: 'Fingerstyle (p-i-m-a), Notasyon & Alternatif Akort', en: 'Fingerstyle, Notations & Alternate Tunings' },
    summary: {
      tr: 'Berklee (Abigail Aronson Zocher): parmaklar arası ses dengesi, gevşek tekrar, dizek/TAB/akor şeması karşılaştırması ve Drop D / Open D.',
      en: 'Balance p–i–m–a tone and volume, compare chord grids vs TAB, and explore Drop D and Open D tunings.',
    },
    durationMinutes: 12,
    sources: [SRC_BERKLEE, SRC_WIKI],
    steps: [
      {
        id: 'fs-1',
        title: { tr: 'p–i–m–a Ses Dengesi & Gevşek Tekrar', en: 'p–i–m–a Tone Balance & Relaxation' },
        body: {
          tr: 'Arpej çalarken hiçbir zaman aynı sağ el parmağını arka arkaya iki kez kullanmayın. Metronomu yavaşlatıp sırayla sadece p (başparmak), sonra i, m ve a parmaklarının ses seviyesini ve ton kalitesini dinleyin. Hız değil, gevşeklik birincil şarttır.',
          en: 'In arpeggios, avoid repeating the same right-hand finger twice in a row. Loop slowly with the metronome, focusing on balanced tone and volume across p, i, m, and a. Relaxation precedes speed.',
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
          label: { tr: 'Her parmak aynı ses şiddetinde olacak şekilde 4 tur çalın', en: 'Play 4 relaxed loops with even dynamics' },
          targetReps: 4,
          bpm: 72,
        },
        chordId: 'Em',
        demoArpeggio: { chordId: 'Em', pattern: [0, 3, 4, 5, 4, 3] },
        defaultBpm: 72,
      },
      {
        id: 'fs-2',
        title: { tr: 'Alternatif Akortlar: Drop D & Open D (DADFAD)', en: 'Alternate Tunings: Drop D & Open D' },
        body: {
          tr: 'Drop D’de sadece 6. tel (kalın E) bir tam ses indirilerek D yapılır ve tek parmakla power chord basılır. Open D (D–A–D–F#–A–D) ise boş telleri vurduğunuzda doğrudan D majör akoru verir; hareketli "Brick" ve "Wedge" şekilleriyle drone armonileri yaratır.',
          en: 'Drop D lowers only string 6 from E to D for heavy one-finger power chords. Open D tunes open strings to a lush D major chord ideal for movable drone voicings.',
        },
        chordId: 'D',
        demoArpeggio: { chordId: 'D', pattern: [2, 3, 4, 5, 4, 3] },
        defaultBpm: 76,
      },
    ],
    quiz: [
      {
        question: { tr: 'Drop D akordunda hangi tel bir tam ses düşürülür?', en: 'Which string is lowered one whole step in Drop D tuning?' },
        options: [
          { tr: '6. tel (kalın E → D)', en: '6th string (low E → D)' },
          { tr: '1. tel (ince E → D)', en: '1st string (high E → D)' },
          { tr: '3. tel (G → F)', en: '3rd string (G → F)' },
        ],
        correctIndex: 0,
        explanation: {
          tr: 'Drop D’de yalnızca en kalın Mi teli Re (D) notasına indirilir.',
          en: 'Drop D lowers only the lowest E string down to D.',
        },
      },
    ],
  },
];
