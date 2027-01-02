import { SAZ_LESSONS } from './other/saz';
import { OUD_LESSONS } from './other/oud';
import { PIANO_LESSONS } from './other/piano';
import { NEY_LESSONS } from './other/ney';
import { CLARINET_LESSONS } from './other/clarinet';
import type { OtherInstrumentId, OtherInstrumentLesson } from './other/types';

export {
  OTHER_INSTRUMENT_IDS,
  isOtherInstrument,
  type OtherInstrumentId,
  type OtherInstrumentLesson,
  type OtherLessonDemoNote,
  type OtherLessonLevel,
  type OtherLessonQuiz,
} from './other/types';

export const OTHER_INSTRUMENT_LESSONS: OtherInstrumentLesson[] = [
  ...SAZ_LESSONS,
  ...OUD_LESSONS,
  ...PIANO_LESSONS,
  ...NEY_LESSONS,
  ...CLARINET_LESSONS,
];

export function getLessonsForOtherInstrument(id: OtherInstrumentId): OtherInstrumentLesson[] {
  return OTHER_INSTRUMENT_LESSONS.filter((l) => l.instrumentId === id).sort(
    (a, b) => a.order - b.order,
  );
}
