const STORAGE_KEY = 'syntara-engagement-v1';

export interface EngagementData {
  currentStreak: number;
  bestStreak: number;
  lastActiveDate: string | null;
  visitedInstruments: string[];
  /** YYYY-MM-DD -> activity count for the heatmap & sparkline */
  dailyCounts: Record<string, number>;
}

export interface BadgeDef {
  id: string;
  labelTr: string;
  labelEn: string;
  descTr: string;
  descEn: string;
  unlocked: boolean;
}

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function yesterdayIso(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

export function loadEngagement(): EngagementData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        currentStreak: 0,
        bestStreak: 0,
        lastActiveDate: null,
        visitedInstruments: [],
        dailyCounts: {},
      };
    }
    const parsed = JSON.parse(raw) as Partial<EngagementData>;
    return {
      currentStreak: Number(parsed.currentStreak) || 0,
      bestStreak: Number(parsed.bestStreak) || 0,
      lastActiveDate: typeof parsed.lastActiveDate === 'string' ? parsed.lastActiveDate : null,
      visitedInstruments: Array.isArray(parsed.visitedInstruments)
        ? parsed.visitedInstruments.filter((x): x is string => typeof x === 'string')
        : [],
      dailyCounts:
        parsed.dailyCounts && typeof parsed.dailyCounts === 'object' ? parsed.dailyCounts : {},
    };
  } catch {
    return {
      currentStreak: 0,
      bestStreak: 0,
      lastActiveDate: null,
      visitedInstruments: [],
      dailyCounts: {},
    };
  }
}

export function recordActivity(instrumentId?: string): EngagementData {
  const data = loadEngagement();
  const today = todayIso();
  const yesterday = yesterdayIso();

  if (data.lastActiveDate !== today) {
    if (data.lastActiveDate === yesterday) {
      data.currentStreak += 1;
    } else {
      data.currentStreak = 1;
    }
    data.lastActiveDate = today;
    if (data.currentStreak > data.bestStreak) {
      data.bestStreak = data.currentStreak;
    }
  }

  data.dailyCounts[today] = (data.dailyCounts[today] ?? 0) + 1;

  if (instrumentId && !data.visitedInstruments.includes(instrumentId)) {
    data.visitedInstruments.push(instrumentId);
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }

  return data;
}

export function computeBadges(
  data: EngagementData,
  completedLessonsCount: number,
): BadgeDef[] {
  return [
    {
      id: 'first-note',
      labelTr: 'İlk Adım',
      labelEn: 'First Step',
      descTr: 'İlk kez pratik yaptın',
      descEn: 'Started your first practice session',
      unlocked: data.currentStreak >= 1,
    },
    {
      id: 'streak-3',
      labelTr: '3 Günlük Seri',
      labelEn: '3-Day Streak',
      descTr: '3 gün üst üste çalış',
      descEn: 'Practice 3 days in a row',
      unlocked: data.bestStreak >= 3,
    },
    {
      id: 'multi-inst',
      labelTr: 'Çoklu Enstrüman',
      labelEn: 'Multi-Instrument',
      descTr: '3 farklı enstrüman dene',
      descEn: 'Try 3 different instruments',
      unlocked: data.visitedInstruments.length >= 3,
    },
    {
      id: 'explorer-all',
      labelTr: 'Tam Orkestra',
      labelEn: 'Full Orchestra',
      descTr: '9 enstrümanın tamamını keşfet',
      descEn: 'Explore all 9 instruments',
      unlocked: data.visitedInstruments.length >= 9,
    },
    {
      id: 'lesson-starter',
      labelTr: 'Çırak',
      labelEn: 'Apprentice',
      descTr: 'İlk dersini tamamla',
      descEn: 'Complete your first lesson',
      unlocked: completedLessonsCount >= 1,
    },
  ];
}
