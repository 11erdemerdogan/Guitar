export interface FlashcardItem {
  id: string;
  questionTr: string;
  answerTr: string;
  questionEn: string;
  answerEn: string;
  category: string;
}

export interface SrsProgress {
  /** Interval in days */
  interval: number;
  /** Next due timestamp (ms) */
  dueAt: number;
  reps: number;
}

const SRS_STORAGE_KEY = 'syntara-srs-v1';

export const MUSIC_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'std-tuning',
    category: 'Akort',
    questionTr: 'Standart 6 telli gitar akort düzeni (kalından inceye) nedir?',
    answerTr: 'E - A - D - G - B - E (Mi - La - Re - Sol - Si - Mi).',
    questionEn: 'What is standard 6-string guitar tuning (low to high)?',
    answerEn: 'E - A - D - G - B - E.',
  },
  {
    id: 'major-triad',
    category: 'Akorlar',
    questionTr: 'Bir Majör akor hangi 3 aralıktan oluşur?',
    answerTr: 'Kök ses (1), Büyük Üçlü (3 — +4 yarım ses) ve Tam Beşli (5 — +7 yarım ses).',
    questionEn: 'Which 3 intervals form a Major triad?',
    answerEn: 'Root (1), Major 3rd (+4 semitones), and Perfect 5th (+7 semitones).',
  },
  {
    id: 'minor-triad',
    category: 'Akorlar',
    questionTr: 'Majör ile Minör akor arasındaki temel fark nedir?',
    answerTr: 'Minör akorda 3. derece yarım ses pesleşir (Küçük Üçlü: +3 yarım ses), bu da hüzünlü bir renk verir.',
    questionEn: 'What is the main difference between a Major and Minor triad?',
    answerEn: 'A Minor triad lowers the 3rd by one semitone (Minor 3rd: +3 semitones), giving it a darker color.',
  },
  {
    id: 'octave-fret',
    category: 'Klavye',
    questionTr: '12. perdede çalınan nota açık telin nesi olur?',
    answerTr: 'Tam 1 oktav tizi (frekansı tam 2 katı).',
    questionEn: 'What is the note at the 12th fret relative to the open string?',
    answerEn: 'Exactly one octave higher (double the frequency).',
  },
  {
    id: 'saz-courses',
    category: 'Saz / Bağlama',
    questionTr: 'Kısa sap bağlamada (kara düzen) tel grupları genellikle hangi notalara akortlanır?',
    answerTr: 'Alt: La (A), Orta: Re (D), Üst: Sol (G) — 3 takım (kurs) çift/üçlü tel.',
    questionEn: 'What are the typical 3 courses on a short-neck Baglama (Saz)?',
    answerEn: 'Bottom: A, Middle: D, Top: G (3 grouped courses).',
  },
  {
    id: 'metronome-tip',
    category: 'Ritim',
    questionTr: 'Hızlı pasajları temiz çalmanın en etkili çalışma yöntemi nedir?',
    answerTr: 'Yavaş bir BPM değerinde hatasız 3 kez üst üste çalıp tempoyu 4–5 BPM artırmak.',
    questionEn: 'What is the best way to practice fast passages cleanly?',
    answerEn: 'Play cleanly 3 times in a row at a slow BPM, then raise the tempo by 4–5 BPM.',
  },
];

export function loadSrsMap(): Record<string, SrsProgress> {
  try {
    const raw = window.localStorage.getItem(SRS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, SrsProgress>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function rateSrsCard(
  map: Record<string, SrsProgress>,
  cardId: string,
  rating: 'hard' | 'good' | 'easy',
): Record<string, SrsProgress> {
  const prev = map[cardId] ?? { interval: 0, dueAt: 0, reps: 0 };
  let nextInterval = 1;
  if (rating === 'hard') {
    nextInterval = 1;
  } else if (rating === 'good') {
    nextInterval = prev.reps === 0 ? 3 : Math.min(30, Math.round(prev.interval * 1.8));
  } else {
    nextInterval = prev.reps === 0 ? 7 : Math.min(60, Math.round(prev.interval * 2.5));
  }
  const next: Record<string, SrsProgress> = {
    ...map,
    [cardId]: {
      interval: nextInterval,
      reps: prev.reps + 1,
      dueAt: Date.now() + nextInterval * 86_400_000,
    },
  };
  try {
    window.localStorage.setItem(SRS_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  return next;
}

export function getDueCards(
  cards: FlashcardItem[],
  map: Record<string, SrsProgress>,
): FlashcardItem[] {
  const now = Date.now();
  return cards.filter((c) => (map[c.id]?.dueAt ?? 0) <= now);
}
