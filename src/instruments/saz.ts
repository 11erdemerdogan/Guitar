import type { InstrumentDefinition } from './types';

export const sazInstrument: InstrumentDefinition = {
  id: 'saz',
  family: 'string',
  name: { tr: 'Saz (Bağlama)', en: 'Saz (Baglama)' },
  subtitle: { tr: 'Uzun Sap • 3 Telli Grup • Türk Halk Müziği', en: 'Long Neck • 3 Courses • Turkish Folk' },
  description: {
    tr: 'Anadolu’nun simge çalgısı bağlama, armut biçimli dut teknesi ve parlak mızraplı tınısıyla uzun havalar, türküler ve oyun havalarına hayat verir.',
    en: 'The iconic Turkish folk lute featuring a pear-shaped mulberry bowl and a bright, expressive plucked tone.',
  },
  fretCount: 19,
  scaleLength: 5.15,
  nutWidth: 0.28,
  bridgeWidth: 0.36,
  bodyDepth: 0.72,
  bodyStyle: 'saz',
  materials: {
    bodyTop: '#d7b27a',
    bodySide: '#6e3717',
    neck: '#5c2f15',
    fretboard: '#3d1e0e',
    hardware: '#d8b26e',
    inlay: '#f1e4c6',
    rosette: '#8b4d23',
  },
  // Bozuk düzen (G-D-A): Alt La (A4), Orta Re (D4), Üst Sol (G3)
  strings: [
    { index: 0, note: 'G3', midi: 55, gauge: 0.013, wound: true },
    { index: 1, note: 'D4', midi: 62, gauge: 0.011, wound: false },
    { index: 2, note: 'A4', midi: 69, gauge: 0.0085, wound: false },
  ],
  parts: [
    {
      id: 'body',
      name: { tr: 'Tekne (Gövde)', en: 'Bowl (Tekne)' },
      description: {
        tr: 'Genellikle dut, ardıç veya ceviz ağacından oyularak yapılan armut biçimli rezonans gövdesidir.',
        en: 'A pear-shaped resonant soundbox traditionally carved from mulberry, juniper, or walnut wood.',
      },
      explodeOffset: [0, 0, -0.7],
      cameraTarget: [-1.1, 0, 0],
      cameraPosition: [-1.1, 0.3, 4.8],
    },
    {
      id: 'bridge',
      name: { tr: 'Eşik (Köprü)', en: 'Bridge (Eşik)' },
      description: {
        tr: 'Tellerin titreşimini ince ladin göğüs kapağına ileten küçük şimşir veya akçaağaç parçasıdır.',
        en: 'Small wooden bridge transferring string vibrations straight onto the spruce soundboard.',
      },
      explodeOffset: [-0.25, 0, 0.55],
      cameraTarget: [-1.6, 0, 0.2],
      cameraPosition: [-1.6, 0.25, 2.8],
    },
    {
      id: 'neck',
      name: { tr: 'Uzun Sap', en: 'Long Neck' },
      description: {
        tr: '19–23 perdeye sahip ince uzun sap, mikrotonal komalı türkü seslerine kolay erişim sunar.',
        en: 'Slim extended neck holding 19–23 tied frets including Turkish microtonal intervals.',
      },
      explodeOffset: [0.45, 0, -0.2],
      cameraTarget: [1.3, 0, 0],
      cameraPosition: [1.3, 0.2, 4.5],
    },
    {
      id: 'headstock',
      name: { tr: 'Burgular', en: 'Tuning Pegs' },
      description: {
        tr: 'Geleneksel sürtünmeli ahşap burgular tellerin gerginliğini ayarlar.',
        en: 'Traditional friction wooden pegs used to tune the three courses.',
      },
      explodeOffset: [1.1, 0, 0.2],
      cameraTarget: [3.6, 0, 0],
      cameraPosition: [3.6, 0.2, 3.0],
    },
  ],
  audio: {
    synthesis: 'karplus',
    attack: 0.003,
    decay: 2.2,
    damping: 0.32,
    bodyFreq: 340,
    bodyQ: 2.2,
    drive: 0.06,
    reverbMix: 0.28,
    compressorThreshold: -18,
    gain: 0.88,
  },
};
