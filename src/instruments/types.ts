export type InstrumentId =
  | 'acoustic'
  | 'classical'
  | 'electric'
  | 'bass'
  | 'saz'
  | 'oud'
  | 'piano'
  | 'ney'
  | 'clarinet';

export type Language = 'tr' | 'en';
export type NoteNotation = 'letters' | 'solfege';
export type StudioMode = 'explore' | 'play' | 'lessons' | 'quiz';

export interface LocalizedText {
  tr: string;
  en: string;
}

export interface AnatomyPart {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  funFact?: LocalizedText;
  explodeOffset: [number, number, number];
  cameraTarget: [number, number, number];
  cameraPosition: [number, number, number];
}

export interface StringConfig {
  index: number; // 0 = lowest/thickest string
  note: string;  // e.g. 'E2'
  midi: number;  // e.g. 40
  gauge: number; // visual radius multiplier
  wound: boolean;
}

export interface AudioProfile {
  sampleBasePath?: string;
  synthesis?: 'karplus' | 'piano' | 'ney' | 'clarinet';
  attack: number;
  decay: number;
  damping: number;        // 0..1 Karplus-Strong high-frequency damping
  bodyFreq: number;       // resonant peak Hz
  bodyQ: number;
  drive: number;          // 0..1 subtle overdrive (electric)
  reverbMix: number;      // 0..1
  compressorThreshold: number;
  gain: number;
}

export interface InstrumentMaterials {
  bodyTop: string;
  bodySide: string;
  neck: string;
  fretboard: string;
  hardware: string;
  inlay: string;
  pickguard?: string;
  rosette?: string;
  accent?: string;
}

export interface InstrumentDefinition {
  id: InstrumentId;
  family: 'string' | 'keyboard' | 'wind' | 'percussion';
  name: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  fretCount: number;
  scaleLength: number; // scene units
  nutWidth: number;    // scene units
  bridgeWidth: number; // scene units
  bodyDepth: number;   // scene units
  bodyStyle:
    | 'dreadnought'
    | 'classical'
    | 'strat'
    | 'precision-bass'
    | 'saz'
    | 'oud'
    | 'piano'
    | 'ney'
    | 'clarinet';
  materials: InstrumentMaterials;
  strings: StringConfig[];
  parts: AnatomyPart[];
  audio: AudioProfile;
}
