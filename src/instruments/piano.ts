import type { InstrumentDefinition } from './types';

export const pianoInstrument: InstrumentDefinition = {
  id: 'piano',
  family: 'keyboard',
  name: { tr: 'Piyano', en: 'Piano' },
  subtitle: { tr: '2 Oktav • Do3–Do5 • 25 Tuş', en: '2 Octaves • C3–C5 • 25 Keys' },
  description: {
    tr: 'Müziğin temel klavye çalgısı piyano; beyaz ve siyah tuşlarıyla akorları, melodileri ve armoniyi görerek öğrenmeyi çok kolaylaştırır.',
    en: 'The foundational keyboard instrument—white and black keys make chords, melodies, and harmony visually intuitive.',
  },
  fretCount: 12,
  scaleLength: 4.5,
  nutWidth: 0.4,
  bridgeWidth: 0.5,
  bodyDepth: 0.5,
  bodyStyle: 'piano',
  materials: {
    bodyTop: '#14171f',
    bodySide: '#2c170e',
    neck: '#11131a',
    fretboard: '#f8fafc',
    hardware: '#d8b26e',
    inlay: '#f59e0b',
  },
  // Used for fallback note displays
  strings: [
    { index: 0, note: 'C3', midi: 48, gauge: 0.01, wound: false },
    { index: 1, note: 'E3', midi: 52, gauge: 0.01, wound: false },
    { index: 2, note: 'G3', midi: 55, gauge: 0.01, wound: false },
    { index: 3, note: 'C4', midi: 60, gauge: 0.01, wound: false },
    { index: 4, note: 'E4', midi: 64, gauge: 0.01, wound: false },
    { index: 5, note: 'G4', midi: 67, gauge: 0.01, wound: false },
  ],
  parts: [
    {
      id: 'body',
      name: { tr: 'Kasa (Gövde)', en: 'Cabinet & Soundboard' },
      description: {
        tr: 'Parlak abanoz kasa ve yan maun paneller güçlü rezonansı dengeler.',
        en: 'Glossy ebony cabinet framed by warm mahogany cheek blocks.',
      },
      explodeOffset: [0, 0, -0.3],
      cameraTarget: [0, 0, 0],
      cameraPosition: [0, 2.2, 6.2],
    },
    {
      id: 'keys',
      name: { tr: 'Beyaz & Siyah Tuşlar', en: 'White & Black Keys' },
      description: {
        tr: 'Herhangi bir tuşa tıklayarak veya dokunarak piyano sesini hemen duyabilirsin.',
        en: 'Click or tap any of the 25 keys (C3–C5) to play rich synthesized piano tones.',
      },
      explodeOffset: [0, 0, 0.25],
      cameraTarget: [0, -0.2, 0.5],
      cameraPosition: [0, 2.4, 5.2],
    },
  ],
  audio: {
    synthesis: 'piano',
    attack: 0.006,
    decay: 2.6,
    damping: 0.45,
    bodyFreq: 520,
    bodyQ: 1.1,
    drive: 0,
    reverbMix: 0.3,
    compressorThreshold: -18,
    gain: 0.85,
  },
};
