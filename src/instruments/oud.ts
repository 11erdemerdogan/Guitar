import type { InstrumentDefinition } from './types';

export const oudInstrument: InstrumentDefinition = {
  id: 'oud',
  family: 'string',
  name: { tr: 'Ud', en: 'Oud' },
  subtitle: { tr: 'Perdesiz • 6 Kurs Tel • 3 Kafes Rozet', en: 'Fretless • 6 Courses • 3 Rosettes' },
  description: {
    tr: 'Türk ve Doğu müziğinin sultanı ud; perdesiz klavyesi, geniş armut teknesi ve 3 oymalı kafesli ses deliğiyle derin, sıcak ve büyülü bir ses üretir.',
    en: 'The fretless king of Eastern music, prized for its deep warm tone, pear-shaped bowl, and three intricately carved rosettes.',
  },
  fretCount: 16,
  scaleLength: 4.15,
  nutWidth: 0.38,
  bridgeWidth: 0.56,
  bodyDepth: 0.82,
  bodyStyle: 'oud',
  materials: {
    bodyTop: '#e0c091',
    bodySide: '#4a2514',
    neck: '#3a1c0f',
    fretboard: '#1e120c',
    hardware: '#2a1810',
    inlay: '#d4a359',
    rosette: '#8d5b32',
  },
  // Akustik ve telefon hoparlöründe dengeli, sıcak Türk/Arap ud akordu (Kalın -> İnce)
  strings: [
    { index: 0, note: 'A2', midi: 45, gauge: 0.015, wound: true },
    { index: 1, note: 'D3', midi: 50, gauge: 0.013, wound: true },
    { index: 2, note: 'G3', midi: 55, gauge: 0.012, wound: true },
    { index: 3, note: 'C4', midi: 60, gauge: 0.0105, wound: true },
    { index: 4, note: 'E4', midi: 64, gauge: 0.009, wound: false },
    { index: 5, note: 'A4', midi: 69, gauge: 0.008, wound: false },
  ],
  parts: [
    {
      id: 'body',
      name: { tr: 'Tekne & Göğüs', en: 'Bowl & Soundboard' },
      description: {
        tr: 'Dilimli ahşap çıtalardan örülen geniş tekne ve ince ladin göğüs kapağı derin rezonans verir.',
        en: 'Wide ribbed wooden bowl paired with a thin spruce top for lush acoustic depth.',
      },
      explodeOffset: [0, 0, -0.7],
      cameraTarget: [-1.0, 0, 0],
      cameraPosition: [-1.0, 0.2, 5.0],
    },
    {
      id: 'soundhole',
      name: { tr: 'Kafesli Rozetler', en: 'Carved Rosettes' },
      description: {
        tr: 'Udun ön kapağındaki 1 büyük, 2 küçük oymalı kafes hem süsleme hem ses çıkışı sağlar.',
        en: 'One large central and two smaller carved soundhole rosettes project warm overtones.',
      },
      explodeOffset: [0, 0, 0.45],
      cameraTarget: [-0.85, 0, 0.2],
      cameraPosition: [-0.85, 0.1, 3.2],
    },
    {
      id: 'fretboard',
      name: { tr: 'Perdesiz Klavye', en: 'Fretless Fingerboard' },
      description: {
        tr: 'Perde olmadığı için Türk makamlarındaki tüm ara sesler ve glissando (kaydırma) serbestçe çalınır.',
        en: 'Completely fretless surface allowing fluid glissandi and authentic makam microtones.',
      },
      explodeOffset: [0.4, 0, 0.3],
      cameraTarget: [0.9, 0, 0.1],
      cameraPosition: [0.9, 0.1, 3.6],
    },
    {
      id: 'headstock',
      name: { tr: 'Bükülü Burgu Kutusu', en: 'Bent Pegbox' },
      description: {
        tr: 'Geriye doğru bükülmüş burgu kutusu, udun en ayırt edici siluet özelliğidir.',
        en: 'Sharply angled pegbox that creates tension across the nut without extra guides.',
      },
      explodeOffset: [0.9, -0.25, 0.15],
      cameraTarget: [2.8, -0.1, 0],
      cameraPosition: [2.8, 0.2, 3.0],
    },
  ],
  audio: {
    synthesis: 'karplus',
    attack: 0.012,
    decay: 2.3,
    damping: 0.7,
    bodyFreq: 215,
    bodyQ: 2.2,
    drive: 0,
    reverbMix: 0.24,
    compressorThreshold: -18,
    gain: 0.88,
  },
};
