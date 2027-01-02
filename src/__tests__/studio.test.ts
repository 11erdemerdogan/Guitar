import { describe, expect, it } from 'vitest';
import { getInstrument, listInstruments } from '../instruments/registry';
import { formatNoteName, midiToFrequency } from '../theory/notes';
import { CHORDS, formatChordSymbol, getChordFretsForStringCount } from '../theory/chords';
import { getScalePositions } from '../theory/scales';
import { generateQuizRound } from '../quiz/quizGenerator';
import { LESSONS } from '../lessons/lessons';

describe('Instrument Registry', () => {
  it('registers all 9 instruments with unique part IDs', () => {
    const all = listInstruments();
    expect(all.map((i) => i.id).sort()).toEqual([
      'acoustic',
      'bass',
      'clarinet',
      'classical',
      'electric',
      'ney',
      'oud',
      'piano',
      'saz',
    ]);
    for (const inst of all) {
      expect(inst.strings.length).toBeGreaterThanOrEqual(3);
      const ids = inst.parts.map((p) => p.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it('gives bass guitar 4 strings, saz 3 courses, and classical/acoustic/electric/oud 6 strings', () => {
    expect(getInstrument('bass').strings).toHaveLength(4);
    expect(getInstrument('saz').strings).toHaveLength(3);
    expect(getInstrument('oud').strings).toHaveLength(6);
    expect(getInstrument('acoustic').strings).toHaveLength(6);
    expect(getInstrument('classical').strings).toHaveLength(6);
    expect(getInstrument('electric').strings).toHaveLength(6);
  });
});

describe('Music Theory Engine', () => {
  it('converts MIDI note numbers to exact equal-temperament frequencies', () => {
    expect(midiToFrequency(69)).toBeCloseTo(440, 4);
    expect(midiToFrequency(57)).toBeCloseTo(220, 4);
    expect(midiToFrequency(40)).toBeCloseTo(82.4069, 3);
  });

  it('formats notes in both C-D-E and Do-Re-Mi notations', () => {
    expect(formatNoteName(60, 'letters', true)).toBe('C4');
    expect(formatNoteName(60, 'solfege', true)).toBe('Do4');
    expect(formatNoteName(64, 'solfege', false)).toBe('Mi');
    expect(formatNoteName(67, 'solfege', false)).toBe('Sol');
  });

  it('provides 15 chords and adapts fret arrays for 4-string bass', () => {
    expect(CHORDS.length).toBeGreaterThanOrEqual(15);
    const em = CHORDS.find((c) => c.id === 'Em')!;
    expect(getChordFretsForStringCount(em, 6)).toHaveLength(6);
    expect(getChordFretsForStringCount(em, 4)).toHaveLength(4);
    expect(formatChordSymbol(em, 'letters')).toBe('Em');
    expect(formatChordSymbol(em, 'solfege')).toBe('Mim');
  });

  it('computes valid scale positions with root flags', () => {
    const acoustic = getInstrument('acoustic');
    const positions = getScalePositions(acoustic, 9, 'minor-pentatonic', 12);
    expect(positions.length).toBeGreaterThan(10);
    expect(positions.some((p) => p.isRoot)).toBe(true);
    expect(positions.every((p) => p.fret >= 0 && p.fret <= 12)).toBe(true);
  });
});

describe('Lessons & Quiz Generator', () => {
  it('includes 12 guided lessons split evenly across beginner, intermediate, and advanced', () => {
    expect(LESSONS).toHaveLength(12);
    expect(LESSONS.filter((l) => l.level === 'beginner')).toHaveLength(4);
    expect(LESSONS.filter((l) => l.level === 'intermediate')).toHaveLength(4);
    expect(LESSONS.filter((l) => l.level === 'advanced')).toHaveLength(4);

    const chordIds = new Set(CHORDS.map((c) => c.id));
    for (const lesson of LESSONS) {
      expect(lesson.steps.length).toBeGreaterThan(0);
      expect(lesson.quiz.length).toBeGreaterThan(0);
      for (const q of lesson.quiz) {
        expect(q.options.length).toBeGreaterThanOrEqual(2);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(q.options.length);
      }
      for (const step of lesson.steps) {
        if (step.chordId) {
          expect(chordIds.has(step.chordId)).toBe(true);
        }
        if (step.demoProgression) {
          for (const cid of step.demoProgression) {
            expect(chordIds.has(cid)).toBe(true);
          }
        }
        if (step.demoArpeggio) {
          expect(chordIds.has(step.demoArpeggio.chordId)).toBe(true);
          expect(step.demoArpeggio.pattern.length).toBeGreaterThan(0);
        }
        if (step.scale) {
          const positions = getScalePositions(
            getInstrument('electric'),
            step.scale.rootPc,
            step.scale.scaleId,
            12,
          );
          expect(positions.length).toBeGreaterThan(0);
        }
      }
    }
  });

  it('generates valid rounds for all 4 quiz types', () => {
    const guitar = getInstrument('electric');
    const types = ['anatomy', 'note', 'chord', 'ear'] as const;
    for (const type of types) {
      const round = generateQuizRound(type, guitar, 'tr', 'letters', 5);
      expect(round).toHaveLength(5);
      for (const q of round) {
        if (type === 'anatomy') {
          expect(q.targetPartId).toBeTruthy();
        } else {
          expect(q.options.some((o) => o.id === q.correctId)).toBe(true);
        }
      }
    }
  });
});

import {
  applyCents,
  centsToNeedleAngle,
  computeIntonationCents,
  frequencyAtFret,
  stringLengthRatioAtFret,
} from '../components/lesson1/lesson1Math';

describe('Lesson 1 Interactive Lab Math', () => {
  it('computes exact string length ratios and octave doubling at fret 12', () => {
    expect(stringLengthRatioAtFret(0)).toBeCloseTo(1, 5);
    expect(stringLengthRatioAtFret(12)).toBeCloseTo(0.5, 5);
    expect(frequencyAtFret(82.4069, 12)).toBeCloseTo(164.8138, 3);
  });

  it('applies cents detuning, maps tuner needle angles, and adjusts intonation', () => {
    expect(applyCents(440, 0)).toBeCloseTo(440, 5);
    expect(applyCents(440, 1200)).toBeCloseTo(880, 4);
    expect(centsToNeedleAngle(-50)).toBe(-48);
    expect(centsToNeedleAngle(0)).toBe(0);
    expect(centsToNeedleAngle(50)).toBe(48);
    expect(Math.abs(computeIntonationCents(16, 5))).toBeLessThanOrEqual(1);
  });
});

import { ROADMAP_CHAPTERS, getChapterMissions } from '../components/journey/journeyData';

describe('Interactive 8-Chapter Guitar Journey', () => {
  it('activates all 8 chapters totaling 64 missions with valid chord and note references', () => {
    expect(ROADMAP_CHAPTERS).toHaveLength(8);
    expect(ROADMAP_CHAPTERS.every((c) => c.status === 'active')).toBe(true);

    const chordIds = new Set(CHORDS.map((c) => c.id));
    let totalMissions = 0;

    for (let ch = 1; ch <= 8; ch++) {
      const missions = getChapterMissions(ch);
      expect(missions.length).toBeGreaterThan(0);
      totalMissions += missions.length;

      for (const m of missions) {
        if (m.chordId) {
          expect(chordIds.has(m.chordId)).toBe(true);
        }
        if (m.switchPair) {
          for (const pairItem of m.switchPair) {
            expect(chordIds.has(pairItem.id)).toBe(true);
          }
        }
        if (m.songSequence) {
          for (const seqItem of m.songSequence) {
            expect(chordIds.has(seqItem.id)).toBe(true);
          }
        }
        if (m.quizChords) {
          for (const qItem of m.quizChords) {
            expect(chordIds.has(qItem.id)).toBe(true);
          }
        }
        if (m.notes) {
          for (const n of m.notes) {
            expect(n.stringIndex).toBeGreaterThanOrEqual(0);
            expect(n.stringIndex).toBeLessThanOrEqual(5);
            expect(n.fret).toBeGreaterThanOrEqual(0);
          }
        }
      }
    }

    expect(totalMissions).toBe(64);
  });
});

import { getSampleUrl, midiToSampleNoteName } from '../audio/sampleLibrary';

describe('Multi-Sample Library (Step 1)', () => {
  it('maps MIDI notes to exact flat sample names with zero pitch-shifting', () => {
    expect(midiToSampleNoteName(40)).toBe('E2');
    expect(midiToSampleNoteName(49)).toBe('Db3');
    expect(midiToSampleNoteName(60)).toBe('C4');
    expect(midiToSampleNoteName(66)).toBe('Gb4');
    expect(midiToSampleNoteName(70)).toBe('Bb4');
  });

  it('builds valid FluidR3_GM HTTPS sample URLs for all 9 instruments', () => {
    for (const inst of listInstruments()) {
      const url = getSampleUrl(inst.id, 60);
      expect(url.startsWith('https://cdn.jsdelivr.net/gh/gleitz/midi-js-soundfonts@gh-pages/FluidR3_GM/')).toBe(true);
      expect(url.endsWith('/C4.mp3')).toBe(true);
    }
  });
});

import { computeFrequencyDependentDamping } from '../audio/karplusStrong';
import { NATURAL_NOISE_GAIN } from '../audio/naturalNoises';

describe('Physical Modeling Fallback & Natural Noises (Steps 6 & 10)', () => {
  it('increases loop damping smoothly for higher frequencies', () => {
    const lowE = computeFrequencyDependentDamping(82.4, 0.48);
    const a4 = computeFrequencyDependentDamping(440, 0.48);
    const highE = computeFrequencyDependentDamping(1318, 0.48);
    expect(a4).toBeGreaterThan(lowE);
    expect(highE).toBeGreaterThan(a4);
    expect(highE).toBeLessThanOrEqual(0.52);
  });

  it('keeps natural noise layer approximately -18 dB beneath the main note', () => {
    const db = 20 * Math.log10(NATURAL_NOISE_GAIN);
    expect(db).toBeGreaterThan(-19);
    expect(db).toBeLessThan(-17);
  });
});

import { OTHER_INSTRUMENT_IDS, getLessonsForOtherInstrument } from '../lessons/otherInstruments';

describe('8-Chapter Non-Guitar Journeys (Saz, Ud, Piano, Ney, Clarinet)', () => {
  it('provides exactly 8 ordered lessons with valid MIDI notes and quizzes for each instrument', () => {
    const seenIds = new Set<string>();
    for (const id of OTHER_INSTRUMENT_IDS) {
      const list = getLessonsForOtherInstrument(id);
      expect(list.length).toBe(8);
      list.forEach((lesson, idx) => {
        expect(seenIds.has(lesson.id)).toBe(false);
        seenIds.add(lesson.id);
        expect(lesson.order).toBe(idx + 1);
        expect(lesson.demoNotes.length).toBeGreaterThan(0);
        for (const n of lesson.demoNotes) {
          expect(n.midi).toBeGreaterThanOrEqual(24);
          expect(n.midi).toBeLessThanOrEqual(96);
          expect(n.durationSec).toBeGreaterThan(0);
        }
        if (lesson.quiz) {
          expect(lesson.quiz.correctIndex).toBeGreaterThanOrEqual(0);
          expect(lesson.quiz.correctIndex).toBeLessThan(lesson.quiz.options.tr.length);
          expect(lesson.quiz.options.tr.length).toBe(lesson.quiz.options.en.length);
        }
      });
    }
  });
});

import { parseNoteText } from '../theory/noteParser';

describe('Zero-AI Note Parser', () => {
  it('parses Turkish solfege, English letters, accidentals, octaves, rests, and hold suffix', () => {
    const tokens = parseNoteText('La Sib Do# Re~ - E4 G4~', 4);
    expect(tokens.length).toBe(7);
    expect(tokens[0]).toMatchObject({ midi: 69, isRest: false, beats: 1 });
    expect(tokens[1]).toMatchObject({ midi: 70, isRest: false });
    expect(tokens[2]).toMatchObject({ midi: 61, isRest: false });
    expect(tokens[3]).toMatchObject({ midi: 62, beats: 2 });
    expect(tokens[4]).toMatchObject({ isRest: true, midi: null });
    expect(tokens[5]).toMatchObject({ midi: 64, beats: 1 });
    expect(tokens[6]).toMatchObject({ midi: 67, beats: 2 });
  });

  it('ignores junk text cleanly without throwing', () => {
    expect(parseNoteText('hello 999 !!! Do,,, Re', 4).map((t) => t.midi)).toEqual([60, 62]);
  });
});

