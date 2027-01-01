import type { InstrumentDefinition } from './types';

export const clarinetInstrument: InstrumentDefinition = {
  id: 'clarinet',
  family: 'wind',
  name: { tr: 'Klarnet', en: 'Clarinet' },
  subtitle: { tr: 'Abanoz Gövde • Gümüş Tuşlar • Üflemeli', en: 'Ebony Body • Silver Keys • Woodwind' },
  description: {
    tr: 'Sıcak, duygulu ve çok yönlü ahşap nefesli çalgı klarnet; cazdan Balkan ve Türk müziğine kadar geniş bir alanda parlar.',
    en: 'Warm, expressive single-reed woodwind celebrated across Turkish music, jazz, and classical repertoire.',
  },
  fretCount: 8,
  scaleLength: 4.8,
  nutWidth: 0.22,
  bridgeWidth: 0.45,
  bodyDepth: 0.28,
  bodyStyle: 'clarinet',
  materials: {
    bodyTop: '#16171d',
    bodySide: '#111218',
    neck: '#1b1d25',
    fretboard: '#101116',
    hardware: '#e2e8f0',
    inlay: '#cbd5e1',
  },
  // Do4–Do5 arası kolay klarnet notaları
  strings: [
    { index: 0, note: 'C4', midi: 60, gauge: 0.01, wound: false },
    { index: 1, note: 'D4', midi: 62, gauge: 0.01, wound: false },
    { index: 2, note: 'E4', midi: 64, gauge: 0.01, wound: false },
    { index: 3, note: 'F4', midi: 65, gauge: 0.01, wound: false },
    { index: 4, note: 'G4', midi: 67, gauge: 0.01, wound: false },
    { index: 5, note: 'A4', midi: 69, gauge: 0.01, wound: false },
    { index: 6, note: 'B4', midi: 71, gauge: 0.01, wound: false },
    { index: 7, note: 'C5', midi: 72, gauge: 0.01, wound: false },
  ],
  parts: [
    {
      id: 'body',
      name: { tr: 'Abanoz Gövde', en: 'Grenadilla Body' },
      description: {
        tr: 'Afrika abanoz ağacından tornalanmış silindirik gövde zengin alt ve orta harmonikler üretir.',
        en: 'Cylindrical grenadilla body delivering rich, mellow odd harmonics.',
      },
      explodeOffset: [0, 0, -0.2],
      cameraTarget: [0, 0, 0],
      cameraPosition: [0, 0.3, 6.0],
    },
    {
      id: 'keys',
      name: { tr: 'Gümüş Tuş Sistemi', en: 'Silver Keywork' },
      description: {
        tr: 'Gümüş kaplama tuşlara tıklayarak klarnetin sıcak ahşap nefesli tonlarını hemen çalabilirsin.',
        en: 'Tap any silver key ring to hear warm synthesized clarinet tones.',
      },
      explodeOffset: [0, 0, 0.25],
      cameraTarget: [0.2, 0, 0],
      cameraPosition: [0.2, 0.25, 4.4],
    },
    {
      id: 'bell',
      name: { tr: 'Kalak (Bell)', en: 'Bell' },
      description: {
        tr: 'Alt uçtaki genişleyen kalak, alt seslerin güçlü ve dengeli yayılmasını sağlar.',
        en: 'Flared lower bell projecting warm low notes across the stage.',
      },
      explodeOffset: [-0.45, 0, 0.1],
      cameraTarget: [-2.2, 0, 0],
      cameraPosition: [-2.2, 0.2, 3.8],
    },
  ],
  audio: {
    synthesis: 'clarinet',
    attack: 0.075,
    decay: 1.45,
    damping: 0.55,
    bodyFreq: 1150,
    bodyQ: 1.3,
    drive: 0.04,
    reverbMix: 0.32,
    compressorThreshold: -19,
    gain: 0.86,
  },
};
