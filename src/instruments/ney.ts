import type { InstrumentDefinition } from './types';

export const neyInstrument: InstrumentDefinition = {
  id: 'ney',
  family: 'wind',
  name: { tr: 'Ney', en: 'Ney' },
  subtitle: { tr: '9 Boğum • 7 Perde Deliği • Üflemeli', en: '9 Nodes • 7 Holes • Reed Flute' },
  description: {
    tr: 'Klasik Türk müziğinin en huzurlu ve mistik nefesli çalgısı ney; doğal kamış gövdesi ve buğulu nefes sesiyle ruhu dinlendirir.',
    en: 'An ancient end-blown Turkish reed flute celebrated for its warm, breathy, meditative tone.',
  },
  fretCount: 7,
  scaleLength: 5.0,
  nutWidth: 0.24,
  bridgeWidth: 0.24,
  bodyDepth: 0.24,
  bodyStyle: 'ney',
  materials: {
    bodyTop: '#cfa15b',
    bodySide: '#9e6f31',
    neck: '#c89954',
    fretboard: '#7c5321',
    hardware: '#e5e7eb',
    inlay: '#f8fafc',
  },
  // Türk neyi Rast/Kız neyi kolay başlangıç notaları (Re4–Re5)
  strings: [
    { index: 0, note: 'D4', midi: 62, gauge: 0.01, wound: false },
    { index: 1, note: 'E4', midi: 64, gauge: 0.01, wound: false },
    { index: 2, note: 'F#4', midi: 66, gauge: 0.01, wound: false },
    { index: 3, note: 'G4', midi: 67, gauge: 0.01, wound: false },
    { index: 4, note: 'A4', midi: 69, gauge: 0.01, wound: false },
    { index: 5, note: 'B4', midi: 71, gauge: 0.01, wound: false },
    { index: 6, note: 'C#5', midi: 73, gauge: 0.01, wound: false },
  ],
  parts: [
    {
      id: 'body',
      name: { tr: 'Kamış Gövde (9 Boğum)', en: '9-Node Reed Body' },
      description: {
        tr: 'Özel olarak kurutulmuş doğal kamıştan 9 boğumlu olarak yapılır.',
        en: 'Crafted from a naturally cured nine-node river reed.',
      },
      explodeOffset: [0, 0, -0.2],
      cameraTarget: [0, 0, 0],
      cameraPosition: [0, 0.3, 6.2],
    },
    {
      id: 'mouthpiece',
      name: { tr: 'Başpare', en: 'Mouthpiece (Başpare)' },
      description: {
        tr: 'Üst uca takılan boynuz, fildişi veya ahşap ağızlık, üfleme açısını ve sıcaklığı belirler.',
        en: 'Conical horn or wood mouthpiece guiding air across the reed rim.',
      },
      explodeOffset: [0.4, 0, 0.2],
      cameraTarget: [2.6, 0, 0],
      cameraPosition: [2.6, 0.2, 3.2],
    },
    {
      id: 'holes',
      name: { tr: 'Perde Delikleri', en: 'Finger Holes' },
      description: {
        tr: 'Öndeki 6 deliğe ve arkadaki aşiran deliğine tıklayarak neyin mistik seslerini çalabilirsin.',
        en: 'Tap any of the glowing holes to hear the breathy ney scale.',
      },
      explodeOffset: [0, 0, 0.25],
      cameraTarget: [-0.4, 0, 0],
      cameraPosition: [-0.4, 0.2, 4.4],
    },
  ],
  audio: {
    synthesis: 'ney',
    attack: 0.14,
    decay: 1.9,
    damping: 0.72,
    bodyFreq: 950,
    bodyQ: 1.6,
    drive: 0,
    reverbMix: 0.48,
    compressorThreshold: -22,
    gain: 0.9,
  },
};
