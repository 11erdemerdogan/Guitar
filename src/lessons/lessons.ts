import type { LocalizedText } from '../instruments/types';
import type { ScaleId } from '../theory/scales';

export interface LessonStep {
  id: string;
  title: LocalizedText;
  body: LocalizedText;
  focusPartId?: string;
  explodeAmount?: number;
  chordId?: string;
  scale?: { rootPc: number; scaleId: ScaleId };
  demoProgression?: string[]; // chord IDs played in sequence
}

export interface LessonDefinition {
  id: string;
  number: number;
  title: LocalizedText;
  summary: LocalizedText;
  durationMinutes: number;
  steps: LessonStep[];
}

export const LESSONS: LessonDefinition[] = [
  {
    id: 'anatomy-basics',
    number: 1,
    title: { tr: 'Gitarın Anatomisi', en: 'Guitar Anatomy' },
    summary: {
      tr: 'Gövde, sap, klavye, köprü ve burguların sesi nasıl oluşturduğunu patlatılmış görünümle keşfedin.',
      en: 'Discover how the body, neck, fretboard, bridge, and tuners shape sound using exploded view.',
    },
    durationMinutes: 4,
    steps: [
      {
        id: 'anat-1',
        title: { tr: 'Patlatılmış Görünüm', en: 'Exploded Overview' },
        body: {
          tr: 'Tüm gitarlar üç ana bölgeden oluşur: sesi üreten ve yükselten gövde, notaların basıldığı sap/klavye ve akordu sağlayan kafa/burgular.',
          en: 'Every guitar has three main zones: the body that shapes sound, the neck/fretboard where notes are played, and the headstock/tuners.',
        },
        explodeAmount: 0.75,
      },
      {
        id: 'anat-2',
        title: { tr: 'Köprü ve Eşik', en: 'Bridge & Saddle' },
        body: {
          tr: 'Köprü tellerin alt ucunu sabitler ve titreşimi gövdeye (veya elektro gitarda manyetiklere) aktarır.',
          en: 'The bridge anchors the strings and transfers vibrations to the soundboard (or pickups on electric models).',
        },
        focusPartId: 'bridge',
        explodeAmount: 0.25,
      },
      {
        id: 'anat-3',
        title: { tr: 'Klavye ve Perdeler', en: 'Fretboard & Frets' },
        body: {
          tr: 'Her perde çubuğu sesi tam bir yarım ses (semitone) inceltir. Örneğin boş Mi telinden 1. perdeye bastığınızda Fa notası elde edersiniz.',
          en: 'Each metal fret raises the pitch by one semitone. Pressing the 1st fret of an open E string produces F.',
        },
        focusPartId: 'frets',
        explodeAmount: 0.15,
      },
      {
        id: 'anat-4',
        title: { tr: 'Akort Burguları', en: 'Tuning Pegs' },
        body: {
          tr: 'Burguları çevirerek telin gerginliğini değiştirirsiniz: daha gergin tel daha tiz, gevşek tel daha pes ses verir.',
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
        chordId: 'Em',
      },
      {
        id: 'chord-am',
        title: { tr: 'Am (La Minör)', en: 'Am (A Minor)' },
        body: {
          tr: 'Em şeklini bir tel aşağı indirip Si (B) telinin 1. perdesine işaret parmağınızı ekleyin. En kalın Mi telini susturabilirsiniz.',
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
        chordId: 'C',
      },
      {
        id: 'chord-g',
        title: { tr: 'G (Sol Majör)', en: 'G (G Major)' },
        body: {
          tr: 'Parlak ve güçlü tınlayan açık akordur. 3. perdedeki bas ve tiz Sol notaları geniş bir rezonans verir.',
          en: 'Bright and resonant open chord anchored by low and high G notes on the 3rd fret.',
        },
        chordId: 'G',
      },
      {
        id: 'chord-d',
        title: { tr: 'D (Re Majör)', en: 'D (D Major)' },
        body: {
          tr: 'En ince 4 teli tarayarak üçgen parmak yerleşimiyle temiz ve net bir majör tını elde edin.',
          en: 'Strum the top 4 strings with a compact triangle shape for a crisp major chord.',
        },
        chordId: 'D',
      },
    ],
  },
  {
    id: 'scale-logic',
    number: 3,
    title: { tr: 'Gamların Mantığı', en: 'How Scales Work' },
    summary: {
      tr: 'Minör Pentatonik ve Majör gam kalıplarını 3D klavyede kök nota vurgularıyla tanıyın.',
      en: 'Visualize Minor Pentatonic and Major scale patterns across the 3D fretboard with root markers.',
    },
    durationMinutes: 5,
    steps: [
      {
        id: 'scale-1',
        title: { tr: 'La Minör Pentatonik', en: 'A Minor Pentatonic' },
        body: {
          tr: 'Sadece 5 notadan oluştuğu için neredeyse her rock/blues doğaçlamasında uyumlu duyulur. Altın renkli noktalar kök (La/A) notalardır.',
          en: 'Built from just 5 notes, it sounds musical over countless rock and blues grooves. Amber dots highlight root (A) notes.',
        },
        scale: { rootPc: 9, scaleId: 'minor-pentatonic' },
      },
      {
        id: 'scale-2',
        title: { tr: 'Do Majör Gamı', en: 'C Major Scale' },
        body: {
          tr: 'Hiç diyez veya bemol içermeyen doğal gamdır (Do-Re-Mi-Fa-Sol-La-Si). Klavyedeki tüm beyaz nota ilişkilerini buradan okuyabilirsiniz.',
          en: 'Contains no sharps or flats (C-D-E-F-G-A-B). A clear map for learning fretboard intervals.',
        },
        scale: { rootPc: 0, scaleId: 'major' },
      },
      {
        id: 'scale-3',
        title: { tr: 'Mi Blues Gamı', en: 'E Blues Scale' },
        body: {
          tr: 'Minör pentatoniğe eklenen “blue note” (b5) karaktere ifade gücü ve gerginlik katar.',
          en: 'Adds the soulful “blue note” (b5) to minor pentatonic for expressive bends and phrasing.',
        },
        scale: { rootPc: 4, scaleId: 'blues' },
      },
    ],
  },
  {
    id: 'chord-transitions',
    number: 4,
    title: { tr: 'Akor Geçiş Pratiği', en: 'Chord Transition Practice' },
    summary: {
      tr: 'Klasik Em → G → D → C yürüyüşünü animasyonlu olarak dinleyin ve parmak geçişlerini hızlandırın.',
      en: 'Follow and hear the classic Em → G → D → C progression with animated chord changes.',
    },
    durationMinutes: 5,
    steps: [
      {
        id: 'prog-1',
        title: { tr: 'Ortak Parmak Stratejisi', en: 'Anchor Fingers' },
        body: {
          tr: 'Akor değiştirirken yerinden oynaması gerekmeyen parmakları (ör. Am ↔ C geçişinde işaret ve orta parmak) klavyede tutun.',
          en: 'Keep fingers that stay on the same fret anchored during chord changes (e.g. Am ↔ C).',
        },
        chordId: 'Am',
      },
      {
        id: 'prog-2',
        title: { tr: 'Ritimli Yürüyüş: Em → G → D → C', en: 'Progression: Em → G → D → C' },
        body: {
          tr: 'Aşağıdaki “Bu Adımı Göster / Çal” butonuna basarak 4 akorluk yürüyüşün 3D klavyede otomatik geçişini ve sesini takip edin.',
          en: 'Press “Show / Play Step” to watch and hear the 4-chord progression animate automatically on the 3D guitar.',
        },
        chordId: 'Em',
        demoProgression: ['Em', 'G', 'D', 'C'],
      },
      {
        id: 'prog-3',
        title: { tr: 'Akustik Pop Yürüyüşü: C → G → Am → F', en: 'Pop Progression: C → G → Am → F' },
        body: {
          tr: 'Yüzlerce modern şarkıda kullanılan klasik 4 akor döngüsünü dinleyin.',
          en: 'Hear the iconic four-chord loop heard across hundreds of modern songs.',
        },
        chordId: 'C',
        demoProgression: ['C', 'G', 'Am', 'F'],
      },
    ],
  },
];
