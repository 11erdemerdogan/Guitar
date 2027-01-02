export interface ParsedNoteToken {
  raw: string;
  label: string;
  midi: number | null; // null for rest
  isRest: boolean;
  beats: number; // 1 = quarter beat, 2 = held (~), 0.5 = quick
}

const SOLFEGE_MAP: Record<string, number> = {
  do: 0,
  re: 2,
  mi: 4,
  fa: 5,
  sol: 7,
  la: 9,
  si: 11,
};

const LETTER_MAP: Record<string, number> = {
  c: 0,
  d: 2,
  e: 4,
  f: 5,
  g: 7,
  a: 9,
  b: 11,
};

const TR_DISPLAY = ['Do', 'Do#', 'Re', 'Mi♭', 'Mi', 'Fa', 'Fa#', 'Sol', 'La♭', 'La', 'Si♭', 'Si'];

/**
 * Pure, deterministic, zero-AI note parser supporting:
 * - Turkish solfege: Do, Re, Mi, Fa, Sol, La, Si (case-insensitive)
 * - English letters: C, D, E, F, G, A, B
 * - Accidentals: #, ♯, b, ♭ (e.g., Do#, Sib, F#4, Bb3)
 * - Optional octave digit 2–6 (defaults to defaultOctave = 4)
 * - Duration suffix "~" to hold twice as long (beats: 2)
 * - Rests: "-", "es", "rest", "r"
 */
export function parseNoteText(input: string, defaultOctave = 4): ParsedNoteToken[] {
  const cleaned = input
    .replace(/[,;|/]+/g, ' ')
    .replace(/\n+/g, ' ')
    .trim();

  if (!cleaned) return [];

  const parts = cleaned.split(/\s+/).filter(Boolean);
  const tokens: ParsedNoteToken[] = [];

  for (const raw of parts) {
    const lower = raw.toLowerCase().replace(/ı/g, 'i').replace(/ş/g, 's');

    // Rest tokens
    if (lower === '-' || lower === '.' || lower === 'es' || lower === 'rest' || lower === 'r') {
      tokens.push({ raw, label: 'es', midi: null, isRest: true, beats: 1 });
      continue;
    }

    // Check hold suffix (~)
    const isHeld = raw.endsWith('~');
    const body = isHeld ? raw.slice(0, -1) : raw;

    // Match Turkish solfege or English letter + optional accidental + optional octave
    const match = body.match(/^(sol|do|re|mi|fa|la|si|[a-gA-G])([#♯b♭]?)([2-6]?)$/i);
    if (!match) continue;

    const noteKey = match[1].toLowerCase();
    const accidental = match[2];
    const octStr = match[3];

    let pc = SOLFEGE_MAP[noteKey];
    if (pc === undefined) pc = LETTER_MAP[noteKey];
    if (pc === undefined) continue;

    if (accidental === '#' || accidental === '♯') pc += 1;
    else if (accidental === 'b' || accidental === '♭') pc -= 1;

    const octave = octStr ? Number(octStr) : defaultOctave;
    const midi = Math.max(24, Math.min(96, (octave + 1) * 12 + pc));
    const displayPc = ((midi % 12) + 12) % 12;
    const label = `${TR_DISPLAY[displayPc]}${octStr || ''}${isHeld ? '~' : ''}`;

    tokens.push({
      raw,
      label,
      midi,
      isRest: false,
      beats: isHeld ? 2 : 1,
    });
  }

  return tokens;
}

export const SAMPLE_NOTE_PRESETS = [
  {
    id: 'huseyni',
    label: 'Hüseyni',
    text: 'La Si Do Re~ Do Si La~',
  },
  {
    id: 'hicaz',
    label: 'Hicaz',
    text: 'La Sib Do# Re~ Do# Sib La~',
  },
  {
    id: 'scale-c',
    label: 'Do Majör',
    text: 'Do Re Mi Fa Sol La Si Do5~',
  },
  {
    id: 'eng-melody',
    label: 'C-D-E',
    text: 'E4 E4 F4 G4 G4 F4 E4 D4 C4~',
  },
];
