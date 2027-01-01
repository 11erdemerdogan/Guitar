import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Map as MapIcon,
  Minus,
  Music2,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
  Square,
  Star,
  Volume2,
} from 'lucide-react';
import { getInstrument } from '../../instruments/registry';
import { useStudioStore } from '../../store/useStudioStore';
import { audioEngine } from '../../audio/audioEngine';
import { CHORDS, getChordFretsForStringCount } from '../../theory/chords';
import { midiToFrequency } from '../../theory/notes';
import { applyCents, centsToNeedleAngle } from '../lesson1/lesson1Math';
import {
  CHAPTER_1_MISSIONS,
  CHAPTER_2_MISSIONS,
  CHAPTER_3_MISSIONS,
  CHAPTER_4_MISSIONS,
  CHAPTER_5_MISSIONS,
  CHAPTER_6_MISSIONS,
  CHAPTER_7_MISSIONS,
  CHAPTER_8_MISSIONS,
  ROADMAP_CHAPTERS,
  getChapterMissions,
  type JourneyMission,
  type MelodyNoteStep,
} from './journeyData';

interface FirstChapterJourneyProps {
  onRegisterPartClick: (cb: ((partId: string) => void) | null) => void;
  onOpenClassicLessons?: () => void;
}

const MINI_TUNE_STRINGS = [
  { index: 0, solfege: 'Mi', letter: 'E', startCents: -20 },
  { index: 2, solfege: 'Re', letter: 'D', startCents: 20 },
  { index: 5, solfege: 'Mi', letter: 'E', startCents: -15 },
];

export function FirstChapterJourney({
  onRegisterPartClick,
  onOpenClassicLessons,
}: FirstChapterJourneyProps) {
  const instrumentId = useStudioStore((s) => s.instrumentId);
  const completedMissions = useStudioStore((s) => s.journeyCompletedMissions);
  const journeyXp = useStudioStore((s) => s.journeyXp);
  const lastPlayedNote = useStudioStore((s) => s.lastPlayedNote);

  const setInstrumentId = useStudioStore((s) => s.setInstrumentId);
  const setExplodeAmount = useStudioStore((s) => s.setExplodeAmount);
  const setSelectedPartId = useStudioStore((s) => s.setSelectedPartId);
  const setActiveChordId = useStudioStore((s) => s.setActiveChordId);
  const setActiveScale = useStudioStore((s) => s.setActiveScale);
  const setHighlightMarkers = useStudioStore((s) => s.setHighlightMarkers);
  const completeJourneyMission = useStudioStore((s) => s.completeJourneyMission);

  const instrument = useMemo(() => getInstrument(instrumentId), [instrumentId]);

  const [view, setView] = useState<'roadmap' | 'mission'>('mission');
  const [chapterNum, setChapterNum] = useState<number>(() => {
    const ch1AllDone = CHAPTER_1_MISSIONS.every((m) => completedMissions.includes(m.id));
    return ch1AllDone ? 2 : 1;
  });

  const activeMissions = getChapterMissions(chapterNum);

  const [missionIdx, setMissionIdx] = useState(() => {
    const firstIncomplete = activeMissions.findIndex((m) => !completedMissions.includes(m.id));
    return firstIncomplete === -1 ? 0 : firstIncomplete;
  });

  const mission: JourneyMission = activeMissions[missionIdx] ?? activeMissions[0];

  const [subIndex, setSubIndex] = useState(0);
  const [missionDone, setMissionDone] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  // Mini tuner state (Chapter 1 Mission 5)
  const [tuneIdx, setTuneIdx] = useState(0);
  const [tuneOffsets, setTuneOffsets] = useState<number[]>(
    MINI_TUNE_STRINGS.map((s) => s.startCents),
  );

  // Chord switch counter (Chapter 2 Mission 4)
  const [switchCount, setSwitchCount] = useState(0);
  const [lastSwitchId, setLastSwitchId] = useState<string | null>(null);

  // Chord quiz state (Chapter 2 Mission 8)
  const [quizRound, setQuizRound] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizPicked, setQuizPicked] = useState<string | null>(null);

  // Song / rhythm playback state
  const [songPlaying, setSongPlaying] = useState(false);
  const [songChordIdx, setSongChordIdx] = useState(0);
  const [songBeat, setSongBeat] = useState(-1);
  const songTimersRef = useRef<number[]>([]);
  const lastPluckSigRef = useRef<string>('');

  const stopSong = () => {
    songTimersRef.current.forEach((id) => window.clearTimeout(id));
    songTimersRef.current = [];
    audioEngine.stopScheduled();
    setSongPlaying(false);
    setSongBeat(-1);
  };

  useEffect(() => {
    return () => {
      stopSong();
      onRegisterPartClick(null);
      setHighlightMarkers([]);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Reset sub-state & configure 3D guitar when switching missions
  useEffect(() => {
    stopSong();
    setSubIndex(0);
    setMissionDone(completedMissions.includes(mission.id));
    setFeedback(null);
    setActiveScale(null);
    setSelectedPartId(null);
    setTuneIdx(0);
    setTuneOffsets(MINI_TUNE_STRINGS.map((s) => s.startCents));
    setSwitchCount(0);
    setLastSwitchId(null);
    setQuizRound(0);
    setQuizScore(0);
    setQuizPicked(null);

    if (mission.kind === 'part-hunt') {
      setActiveChordId(null);
      setHighlightMarkers([]);
      setExplodeAmount(0.28);
    } else if (mission.kind === 'first-song' || mission.kind === 'rhythm-strum') {
      setExplodeAmount(0);
      setHighlightMarkers([]);
      setActiveChordId(mission.songSequence?.[0]?.id ?? mission.chordId ?? 'Em');
    } else if (mission.kind === 'chord-switch' && mission.switchPair) {
      setExplodeAmount(0);
      setHighlightMarkers([]);
      setActiveChordId(mission.switchPair[0].id);
    } else if (mission.kind === 'chord-quiz' && mission.quizChords?.length) {
      setExplodeAmount(0);
      setHighlightMarkers([]);
      setActiveChordId(mission.quizChords[0].id);
    } else if (mission.kind === 'mini-tune') {
      setExplodeAmount(0.15);
      setActiveChordId(null);
      setHighlightMarkers([]);
    } else {
      setExplodeAmount(0);
      setActiveChordId(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mission.id]);

  // Keep 3D glowing marker synced to the current target note
  useEffect(() => {
    if (view !== 'mission') return;
    if (
      mission.kind === 'string-tour' ||
      mission.kind === 'pitch-climb' ||
      mission.kind === 'clean-press' ||
      mission.kind === 'melody' ||
      mission.kind === 'chord-build'
    ) {
      const notes = mission.notes ?? [];
      if (mission.kind === 'chord-build' && subIndex >= notes.length) {
        if (mission.chordId) {
          setHighlightMarkers([]);
          setActiveChordId(mission.chordId);
        }
        return;
      }
      const target = notes[subIndex];
      if (!target) {
        setHighlightMarkers([]);
        return;
      }
      setActiveChordId(null);
      setHighlightMarkers([
        {
          stringIndex: target.stringIndex,
          fret: target.fret,
          color: '#f59e0b',
          label: `${target.solfege} (${target.letter})`,
        },
      ]);
    }
  }, [view, mission, subIndex, setHighlightMarkers, setActiveChordId]);

  // Register 3D part clicks for Mission 1 (part-hunt)
  useEffect(() => {
    if (view !== 'mission' || mission.kind !== 'part-hunt' || !mission.parts) {
      onRegisterPartClick(null);
      return;
    }
    const target = mission.parts[subIndex];
    if (!target) {
      onRegisterPartClick(null);
      return;
    }
    onRegisterPartClick((partId: string) => {
      if (partId === target.id) {
        setSelectedPartId(partId);
        setFeedback({ ok: true, text: `Harika! ${target.name}: ${target.role}` });
        if (subIndex + 1 >= mission.parts!.length) {
          setMissionDone(true);
          completeJourneyMission(mission.id, mission.xp);
        } else {
          setSubIndex((i) => i + 1);
        }
      } else {
        setFeedback({
          ok: false,
          text: `Çok yaklaştın! Şimdi "${target.name}" parçasını dene.`,
        });
      }
    });
    return () => onRegisterPartClick(null);
  }, [view, mission, subIndex, onRegisterPartClick, setSelectedPartId, completeJourneyMission]);

  // Listen to 3D string/fret clicks for note/melody/chord-build missions
  useEffect(() => {
    if (view !== 'mission' || !lastPlayedNote) return;
    if (
      mission.kind !== 'string-tour' &&
      mission.kind !== 'pitch-climb' &&
      mission.kind !== 'clean-press' &&
      mission.kind !== 'melody' &&
      mission.kind !== 'chord-build'
    ) {
      return;
    }
    const target: MelodyNoteStep | undefined = mission.notes?.[subIndex];
    if (!target) return;

    const sig = `${mission.id}-${subIndex}-${lastPlayedNote.stringIndex}-${lastPlayedNote.fret}-${Date.now() >> 7}`;
    if (lastPluckSigRef.current === sig) return;
    lastPluckSigRef.current = sig;

    if (
      lastPlayedNote.stringIndex === target.stringIndex &&
      lastPlayedNote.fret === target.fret
    ) {
      setFeedback({ ok: true, text: `Harika! ${target.solfege} (${target.letter}) çaldın!` });
      const next = subIndex + 1;
      setSubIndex(next);
      if (next >= (mission.notes?.length ?? 0) && mission.kind !== 'chord-build') {
        setMissionDone(true);
        completeJourneyMission(mission.id, mission.xp);
      }
    } else {
      setFeedback({
        ok: false,
        text: `Parlayan "${target.solfege} (${target.letter})" noktasına tıkla!`,
      });
    }
  }, [lastPlayedNote, view, mission, subIndex, completeJourneyMission]);

  const handleTapTargetNote = (target: MelodyNoteStep) => {
    audioEngine.playNote(instrument, target.stringIndex, target.fret, 0.9);
    setFeedback({ ok: true, text: `Harika! ${target.solfege} (${target.letter}) sesi böyle!` });
    const next = subIndex + 1;
    setSubIndex(next);
    if (next >= (mission.notes?.length ?? 0) && mission.kind !== 'chord-build') {
      setMissionDone(true);
      completeJourneyMission(mission.id, mission.xp);
    }
  };

  const handleStrumChord = (chordId: string, finishMission = false) => {
    const chord = CHORDS.find((c) => c.id === chordId);
    if (!chord) return;
    setActiveChordId(chordId);
    audioEngine.strumChord(
      instrument,
      getChordFretsForStringCount(chord, instrument.strings.length),
      46,
      0.9,
    );
    if (finishMission) {
      setMissionDone(true);
      completeJourneyMission(mission.id, mission.xp);
      setFeedback({ ok: true, text: `Tebrikler! ${mission.chordLabel ?? chordId} akorunu çaldın!` });
    }
  };

  const handleDemoMelody = () => {
    const notes = mission.notes ?? [];
    if (!notes.length) return;
    audioEngine.playSequence(
      instrument,
      notes.map((n) => ({ stringIndex: n.stringIndex, fret: n.fret })),
      360,
    );
  };

  const handleStartSequence = () => {
    if (songPlaying) {
      stopSong();
      return;
    }
    const sequence = mission.songSequence ?? [
      { id: 'Em', solfege: 'Mim', letter: 'Em' },
      { id: 'Am', solfege: 'Lam', letter: 'Am' },
      { id: 'Em', solfege: 'Mim', letter: 'Em' },
      { id: 'Am', solfege: 'Lam', letter: 'Am' },
    ];
    const beatsPerChord = mission.strumArrows?.length ?? 4;
    const beatMs = beatsPerChord > 4 ? 520 : 650;

    setSongPlaying(true);
    sequence.forEach((item, cIdx) => {
      Array.from({ length: beatsPerChord }, (_, beat) => beat).forEach((beat) => {
        const delay = (cIdx * beatsPerChord + beat) * beatMs;
        const timer = window.setTimeout(() => {
          setSongChordIdx(cIdx);
          setSongBeat(beat);
          setActiveChordId(item.id);
          const chord = CHORDS.find((c) => c.id === item.id);
          if (chord) {
            const isUp = mission.strumArrows?.[beat] === '↑';
            const frets = getChordFretsForStringCount(chord, instrument.strings.length);
            audioEngine.strumChord(
              instrument,
              isUp ? [...frets].reverse() : frets,
              beat === 0 ? 48 : 30,
              beat === 0 ? 0.92 : isUp ? 0.58 : 0.72,
            );
          }
          if (cIdx === sequence.length - 1 && beat === beatsPerChord - 1) {
            const doneTimer = window.setTimeout(() => {
              setSongPlaying(false);
              setSongBeat(-1);
              setMissionDone(true);
              completeJourneyMission(mission.id, mission.xp);
              setFeedback({
                ok: true,
                text: 'Müthiş! Bu bölümü baştan sona ritimle çaldın! 🎉',
              });
            }, 680);
            songTimersRef.current.push(doneTimer);
          }
        }, delay);
        songTimersRef.current.push(timer);
      });
    });
  };

  // ── ROADMAP VIEW (8 Chapters) ──────────────────────────────────────────
  if (view === 'roadmap') {
    const allMissionsCount =
      CHAPTER_1_MISSIONS.length +
      CHAPTER_2_MISSIONS.length +
      CHAPTER_3_MISSIONS.length +
      CHAPTER_4_MISSIONS.length +
      CHAPTER_5_MISSIONS.length +
      CHAPTER_6_MISSIONS.length +
      CHAPTER_7_MISSIONS.length +
      CHAPTER_8_MISSIONS.length;
    const overallPct = Math.round((completedMissions.length / Math.max(1, allMissionsCount)) * 100);
    return (
      <aside className="pointer-events-auto studio-panel custom-scrollbar flex max-h-[calc(100vh-6rem)] w-full max-w-[390px] flex-col gap-3 overflow-y-auto rounded-2xl p-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-white">Sıfırdan Gitar Yolculuğu</h2>
              <p className="text-[11px] text-amber-300">
                {completedMissions.length}/{allMissionsCount} görev · %{overallPct} · {journeyXp} XP
              </p>
            </div>
            <button
              type="button"
              onClick={() => setView('mission')}
              className="rounded-xl bg-amber-500 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-400"
            >
              Devam Et
            </button>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-400 transition-all duration-500"
              style={{ width: `${overallPct}%` }}
            />
          </div>
        </div>

        {/* Active chapters (1–8) */}
        {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => {
          const ch = ROADMAP_CHAPTERS[num - 1];
          const list = getChapterMissions(num);
          const chDone = list.filter((m) => completedMissions.includes(m.id)).length;
          const isCurrentCh = chapterNum === num;
          return (
            <div
              key={num}
              className={`rounded-xl p-3 ring-1 ${
                isCurrentCh
                  ? 'bg-amber-500/[0.08] ring-amber-400/35'
                  : 'bg-white/[0.04] ring-white/[0.08]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="text-xs font-bold text-amber-200">{ch.title}</div>
                <span
                  className={`shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                    chDone === list.length
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : 'bg-white/[0.08] text-slate-300'
                  }`}
                >
                  {chDone}/{list.length}
                </span>
              </div>
              <p className="mt-0.5 text-[11px] text-slate-300">{ch.subtitle}</p>
              <div className="mt-2.5 grid grid-cols-5 gap-1.5">
                {list.map((m, idx) => {
                  const done = completedMissions.includes(m.id);
                  const active = isCurrentCh && idx === missionIdx;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setChapterNum(num);
                        setMissionIdx(idx);
                        setView('mission');
                      }}
                      className={`flex flex-col items-center justify-center rounded-xl py-2 font-mono text-xs font-bold transition ring-1 ${
                        done
                          ? 'bg-emerald-500/20 text-emerald-300 ring-emerald-400/40'
                          : active
                            ? 'bg-amber-500 text-slate-950 ring-amber-300'
                            : 'bg-white/[0.06] text-slate-200 ring-white/10 hover:bg-white/15'
                      }`}
                    >
                      <span>{done ? '★' : m.number}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}

        {onOpenClassicLessons && (
          <button
            type="button"
            onClick={onOpenClassicLessons}
            className="rounded-xl bg-white/[0.05] py-2 text-[11px] font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            Klasik Ders Kütüphanesine Bak
          </button>
        )}
      </aside>
    );
  }

  // ── SINGLE-FOCUS MISSION VIEW ──────────────────────────────────────────
  const pct = Math.round(((missionIdx + (missionDone ? 1 : 0)) / activeMissions.length) * 100);
  const currentTargetNote = mission.notes?.[subIndex];
  const currentTargetPart = mission.parts?.[subIndex];

  const tuneTarget = MINI_TUNE_STRINGS[tuneIdx];
  const tuneStrObj = instrument.strings[tuneTarget.index] ?? instrument.strings[0];
  const tuneBaseFreq = midiToFrequency(tuneStrObj.midi);
  const tuneCents = tuneOffsets[tuneIdx] ?? 0;
  const tuneOk = Math.abs(tuneCents) <= 3;

  const adjustTune = (delta: number) => {
    const nextVal = Math.max(-45, Math.min(45, tuneCents + delta));
    const nextArr = [...tuneOffsets];
    nextArr[tuneIdx] = nextVal;
    setTuneOffsets(nextArr);
    audioEngine.playFrequency(instrument, applyCents(tuneBaseFreq, nextVal), 1.6, 0.9);
    const doneCount = nextArr.filter((v) => Math.abs(v) <= 3).length;
    if (doneCount === MINI_TUNE_STRINGS.length) {
      setMissionDone(true);
      completeJourneyMission(mission.id, mission.xp);
      setFeedback({ ok: true, text: 'Süper! 3 teli de kendi başına akort ettin! 🎉' });
    }
  };

  // Quiz target for chord-quiz
  const quizPool = mission.quizChords ?? [];
  const quizTargets = [quizPool[0], quizPool[3], quizPool[2]].filter(Boolean);
  const currentQuizChord = quizTargets[quizRound];

  return (
    <aside className="pointer-events-auto studio-panel custom-scrollbar flex max-h-[calc(100vh-6rem)] w-full max-w-[390px] flex-col gap-3.5 overflow-y-auto rounded-2xl p-4">
      {/* Top XP + Chapter button */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setView('roadmap')}
          className="inline-flex items-center gap-1 rounded-lg bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-slate-200 hover:bg-white/15"
        >
          <MapIcon className="h-3.5 w-3.5 text-amber-300" />
          Bölüm {chapterNum}
        </button>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-lg bg-amber-500/15 px-2 py-1 font-mono text-[11px] font-bold text-amber-300 ring-1 ring-amber-400/30">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            {journeyXp} XP
          </span>
          <span className="font-mono text-[11px] text-slate-400">
            {mission.number}/{activeMissions.length}
          </span>
        </div>
      </div>

      {/* Smooth progress bar */}
      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-400 transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Mission headline */}
      <div>
        <div className="text-[11px] font-semibold text-amber-300">{mission.subtitle}</div>
        <h2 className="mt-0.5 text-lg font-bold leading-snug text-white">{mission.title}</h2>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-200">{mission.instruction}</p>
      </div>

      {/* PART HUNT */}
      {mission.kind === 'part-hunt' && mission.parts && (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-1.5">
            {mission.parts.map((p, idx) => {
              const found = idx < subIndex || missionDone;
              const active = idx === subIndex && !missionDone;
              return (
                <span
                  key={p.id}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ring-1 ${
                    found
                      ? 'bg-emerald-500/20 text-emerald-300 ring-emerald-400/40'
                      : active
                        ? 'bg-amber-500 text-slate-950 ring-amber-300'
                        : 'bg-white/[0.04] text-slate-400 ring-white/[0.08]'
                  }`}
                >
                  {found ? '✓ ' : ''}
                  {p.name}
                </span>
              );
            })}
          </div>
          {currentTargetPart && !missionDone && (
            <div className="rounded-xl bg-amber-500/15 p-3 text-xs font-semibold text-amber-100 ring-1 ring-amber-400/40">
              3D gitarda <span className="underline">{currentTargetPart.name}</span> parçasına tıkla!
            </div>
          )}
        </div>
      )}

      {/* NOTE / MELODY / CHORD-BUILD */}
      {(mission.kind === 'string-tour' ||
        mission.kind === 'pitch-climb' ||
        mission.kind === 'clean-press' ||
        mission.kind === 'melody' ||
        mission.kind === 'chord-build') &&
        mission.notes && (
          <div className="space-y-2.5">
            <div className="flex flex-wrap gap-1.5">
              {mission.notes.map((n, idx) => {
                const done = idx < subIndex || missionDone;
                const active = idx === subIndex && !missionDone;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => audioEngine.playNote(instrument, n.stringIndex, n.fret, 0.9)}
                    className={`flex min-w-[46px] flex-col items-center rounded-xl px-2 py-1.5 transition ring-1 ${
                      done
                        ? 'bg-emerald-500/20 text-emerald-200 ring-emerald-400/40'
                        : active
                          ? 'bg-amber-500 text-slate-950 ring-amber-300 scale-105'
                          : 'bg-white/[0.05] text-slate-300 ring-white/10'
                    }`}
                  >
                    <span className="text-xs font-bold leading-none">{n.solfege}</span>
                    <span className="mt-0.5 font-mono text-[9px] opacity-75">({n.letter})</span>
                  </button>
                );
              })}
            </div>

            {currentTargetNote && !missionDone && (
              <button
                type="button"
                onClick={() => handleTapTargetNote(currentTargetNote)}
                className="flex w-full items-center justify-between rounded-xl bg-amber-500/15 px-3.5 py-3 text-left ring-1 ring-amber-400/45 transition hover:bg-amber-500/25"
              >
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                    Şimdi Buna Dokun (3D veya Buraya)
                  </div>
                  <div className="mt-0.5 text-base font-bold text-white">
                    {currentTargetNote.solfege}{' '}
                    <span className="font-mono text-xs font-normal text-amber-200">
                      ({currentTargetNote.letter})
                    </span>
                    {currentTargetNote.fret === 0
                      ? ' — Boş Tel'
                      : ` — ${currentTargetNote.fret}. Boşluk`}
                  </div>
                </div>
                <Volume2 className="h-5 w-5 text-amber-300" />
              </button>
            )}

            {mission.kind === 'melody' && (
              <button
                type="button"
                onClick={handleDemoMelody}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-white/[0.07] py-2 text-xs font-medium text-amber-200 hover:bg-white/15"
              >
                <Music2 className="h-3.5 w-3.5" />
                Melodiyi Önce Dinle
              </button>
            )}

            {mission.kind === 'chord-build' &&
              mission.chordId &&
              subIndex >= mission.notes.length && (
                <button
                  type="button"
                  onClick={() => handleStrumChord(mission.chordId!, true)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/25 hover:bg-emerald-400"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Tüm Telleri Tara ({mission.chordLabel})
                </button>
              )}
          </div>
        )}

      {/* CHORD SWITCH (Chapter 2) */}
      {mission.kind === 'chord-switch' && mission.switchPair && (
        <div className="space-y-2.5">
          <div className="grid grid-cols-2 gap-2">
            {mission.switchPair.map((ch) => {
              const active = lastSwitchId === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    handleStrumChord(ch.id, false);
                    if (lastSwitchId !== ch.id) {
                      const next = switchCount + 1;
                      setLastSwitchId(ch.id);
                      setSwitchCount(next);
                      setFeedback({ ok: true, text: `${ch.solfege} (${ch.letter})! Harika geçiş.` });
                      if (next >= 6) {
                        setMissionDone(true);
                        completeJourneyMission(mission.id, mission.xp);
                      }
                    }
                  }}
                  className={`flex flex-col items-center rounded-xl py-4 font-bold ring-1 transition ${
                    active
                      ? 'bg-amber-500 text-slate-950 ring-amber-300 scale-[1.03]'
                      : 'bg-white/[0.06] text-white ring-white/10 hover:bg-white/15'
                  }`}
                >
                  <span className="text-xl">{ch.solfege}</span>
                  <span className="font-mono text-xs opacity-75">({ch.letter})</span>
                </button>
              );
            })}
          </div>
          <div className="text-center font-mono text-xs text-emerald-300">
            Geçiş Sayacı: {switchCount} / 6
          </div>
        </div>
      )}

      {/* MINI TUNER */}
      {mission.kind === 'mini-tune' && (
        <div className="space-y-2.5">
          <div className="flex gap-1.5">
            {MINI_TUNE_STRINGS.map((ts, idx) => {
              const ok = Math.abs(tuneOffsets[idx] ?? 0) <= 3;
              const active = idx === tuneIdx;
              return (
                <button
                  key={ts.index}
                  type="button"
                  onClick={() => {
                    setTuneIdx(idx);
                    audioEngine.playFrequency(
                      instrument,
                      applyCents(
                        midiToFrequency(instrument.strings[ts.index].midi),
                        tuneOffsets[idx] ?? 0,
                      ),
                      1.5,
                      0.9,
                    );
                  }}
                  className={`flex flex-1 items-center justify-center gap-1 rounded-xl py-2 text-xs font-bold ring-1 transition ${
                    active
                      ? 'bg-amber-500 text-slate-950 ring-amber-300'
                      : ok
                        ? 'bg-emerald-500/20 text-emerald-300 ring-emerald-400/40'
                        : 'bg-white/[0.05] text-slate-200 ring-white/10'
                  }`}
                >
                  {ok && <CheckCircle2 className="h-3.5 w-3.5" />}
                  {ts.solfege} ({ts.letter})
                </button>
              );
            })}
          </div>

          <div className="flex flex-col items-center rounded-xl bg-slate-950/75 p-3 ring-1 ring-white/[0.08]">
            <svg viewBox="0 0 220 100" className="w-full max-w-[210px]">
              <path
                d="M 25 90 A 85 85 0 0 1 195 90"
                fill="none"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <path
                d="M 96 8 A 85 85 0 0 1 124 8"
                fill="none"
                stroke="#10b981"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <g transform={`rotate(${centsToNeedleAngle(tuneCents)} 110 90)`}>
                <line
                  x1="110"
                  y1="90"
                  x2="110"
                  y2="18"
                  stroke={tuneOk ? '#34d399' : '#f59e0b'}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </g>
              <circle cx="110" cy="90" r="6" fill="#e2e8f0" />
            </svg>

            <div className={`text-xs font-bold ${tuneOk ? 'text-emerald-400' : 'text-amber-300'}`}>
              {tuneOk ? 'Tam Akortlu! ✓' : tuneCents < 0 ? 'Biraz Pes — Sık!' : 'Biraz Tiz — Gevşet!'}
            </div>

            <div className="mt-2.5 flex w-full gap-2">
              <button
                type="button"
                onClick={() => adjustTune(-5)}
                className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-white/[0.08] py-2 text-xs font-bold text-white hover:bg-white/15"
              >
                <Minus className="h-3.5 w-3.5" /> Gevşet
              </button>
              <button
                type="button"
                onClick={() =>
                  audioEngine.playFrequency(instrument, applyCents(tuneBaseFreq, tuneCents), 1.6, 0.9)
                }
                className="rounded-xl bg-white/10 px-3 text-amber-300 hover:bg-white/20"
              >
                <Volume2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => adjustTune(5)}
                className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-amber-500 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400"
              >
                <Plus className="h-3.5 w-3.5" /> Sık
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FIRST SONG & RHYTHM STRUM */}
      {(mission.kind === 'first-song' || mission.kind === 'rhythm-strum') && (
        <div className="space-y-3">
          <div className="grid grid-cols-4 gap-1.5">
            {(mission.songSequence ?? []).map((item, idx) => (
              <div
                key={idx}
                className={`rounded-xl py-2.5 text-center font-bold ring-1 transition ${
                  songPlaying && songChordIdx === idx
                    ? 'bg-amber-500 text-slate-950 ring-amber-300 scale-105'
                    : 'bg-white/[0.05] text-slate-300 ring-white/10'
                }`}
              >
                <div className="text-sm">{item.solfege}</div>
                <div className="font-mono text-[10px] opacity-75">({item.letter})</div>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-2">
            {(mission.strumArrows ?? ['↓', '↓', '↓', '↓']).map((arrow, b) => (
              <span
                key={b}
                className={`flex h-10 w-10 flex-col items-center justify-center rounded-xl font-mono text-sm font-bold transition ${
                  songBeat === b
                    ? 'bg-emerald-400 text-slate-950 scale-110'
                    : 'bg-white/10 text-slate-300'
                }`}
              >
                <span className="text-base leading-none">{arrow}</span>
                <span className="text-[9px] opacity-75">{b + 1}</span>
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={handleStartSequence}
            className={`flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition ${
              songPlaying
                ? 'bg-rose-500/25 text-rose-200 ring-1 ring-rose-400/50'
                : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
            }`}
          >
            {songPlaying ? (
              <>
                <Square className="h-4 w-4 fill-current" /> Durdur
              </>
            ) : (
              <>
                <Play className="h-4 w-4 fill-current" />{' '}
                {mission.kind === 'rhythm-strum' ? 'Ritmi Başlat!' : 'Şarkıyı Başlat!'}
              </>
            )}
          </button>
        </div>
      )}

      {/* CHORD QUIZ (Chapter 2 Final) */}
      {mission.kind === 'chord-quiz' && currentQuizChord && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>Soru {quizRound + 1} / {quizTargets.length}</span>
            <span className="font-mono text-amber-300">Doğru: {quizScore}</span>
          </div>

          <button
            type="button"
            onClick={() => handleStrumChord(currentQuizChord.id, false)}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-white/[0.07] py-2.5 text-xs font-semibold text-amber-200 hover:bg-white/15"
          >
            <Volume2 className="h-4 w-4" />
            Sesi Tekrar Çal
          </button>

          <div className="grid grid-cols-2 gap-1.5">
            {quizPool.map((opt) => {
              const isPicked = quizPicked === opt.id;
              const isCorrect = opt.id === currentQuizChord.id;
              let style = 'bg-white/[0.05] text-white ring-white/10 hover:bg-white/15';
              if (quizPicked) {
                if (isCorrect) style = 'bg-emerald-500/20 text-emerald-200 ring-emerald-400/50';
                else if (isPicked) style = 'bg-rose-500/20 text-rose-200 ring-rose-400/50';
                else style = 'bg-white/[0.02] text-slate-500 ring-white/5';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={!!quizPicked}
                  onClick={() => {
                    setQuizPicked(opt.id);
                    const ok = opt.id === currentQuizChord.id;
                    const newScore = ok ? quizScore + 1 : quizScore;
                    if (ok) {
                      setQuizScore(newScore);
                      setFeedback({ ok: true, text: `Doğru! Bu ${opt.solfege} (${opt.letter}) akoruydu.` });
                    } else {
                      setFeedback({ ok: false, text: `Bu aslında ${currentQuizChord.solfege} (${currentQuizChord.letter}) akoruydu.` });
                    }
                    window.setTimeout(() => {
                      if (quizRound + 1 >= quizTargets.length) {
                        setMissionDone(true);
                        completeJourneyMission(mission.id, mission.xp);
                      } else {
                        const nextR = quizRound + 1;
                        setQuizRound(nextR);
                        setQuizPicked(null);
                        handleStrumChord(quizTargets[nextR].id, false);
                      }
                    }, 950);
                  }}
                  className={`rounded-xl py-2.5 text-xs font-bold ring-1 transition ${style}`}
                >
                  {opt.solfege} <span className="font-mono opacity-75">({opt.letter})</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Friendly tip */}
      <div className="flex items-start gap-2 rounded-xl bg-sky-500/10 p-2.5 text-[11px] leading-relaxed text-sky-100 ring-1 ring-sky-400/20">
        <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-300" />
        <span>{mission.friendlyTip}</span>
      </div>

      {feedback && (
        <div
          className={`rounded-xl p-2.5 text-xs font-medium ring-1 ${
            feedback.ok
              ? 'bg-emerald-500/15 text-emerald-200 ring-emerald-400/40'
              : 'bg-rose-500/15 text-rose-200 ring-rose-400/40'
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* Next / Finish CTA */}
      {missionDone ? (
        missionIdx + 1 < activeMissions.length ? (
          <button
            type="button"
            onClick={() => setMissionIdx((i) => i + 1)}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-500 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/25 hover:bg-emerald-400"
          >
            Sonraki Görev (+{activeMissions[missionIdx + 1].xp} XP)
            <ChevronRight className="h-4 w-4" />
          </button>
        ) : chapterNum === 1 ? (
          <button
            type="button"
            onClick={() => {
              setInstrumentId('acoustic');
              setChapterNum(2);
              setMissionIdx(0);
            }}
            className="w-full rounded-xl bg-amber-500 py-3 text-sm font-bold text-slate-950 hover:bg-amber-400"
          >
            🎉 Bölüm 2’ye Geç (İlk 5 Açık Akor)!
          </button>
        ) : chapterNum === 2 ? (
          <button
            type="button"
            onClick={() => {
              setChapterNum(3);
              setMissionIdx(0);
            }}
            className="w-full rounded-xl bg-amber-500 py-3 text-sm font-bold text-slate-950 hover:bg-amber-400"
          >
            🎉 Bölüm 3’e Geç (Gerçek Şarkılara Eşlik)!
          </button>
        ) : chapterNum === 3 ? (
          <button
            type="button"
            onClick={() => {
              setChapterNum(4);
              setMissionIdx(0);
            }}
            className="w-full rounded-xl bg-amber-500 py-3 text-sm font-bold text-slate-950 hover:bg-amber-400"
          >
            🎉 Bölüm 4’e Geç (Parmak Stili & Arpejler)!
          </button>
        ) : chapterNum === 4 ? (
          <button
            type="button"
            onClick={() => {
              setInstrumentId('electric');
              setChapterNum(5);
              setMissionIdx(0);
            }}
            className="w-full rounded-xl bg-amber-500 py-3 text-sm font-bold text-slate-950 hover:bg-amber-400"
          >
            🎉 Bölüm 5’e Geç (Bare & Elektro Gitar)!
          </button>
        ) : chapterNum === 5 ? (
          <button
            type="button"
            onClick={() => {
              setChapterNum(6);
              setMissionIdx(0);
            }}
            className="w-full rounded-xl bg-amber-500 py-3 text-sm font-bold text-slate-950 hover:bg-amber-400"
          >
            🎉 Bölüm 6’ya Geç (Klavyede Tüm Notalar)!
          </button>
        ) : chapterNum === 6 ? (
          <button
            type="button"
            onClick={() => {
              setChapterNum(7);
              setMissionIdx(0);
            }}
            className="w-full rounded-xl bg-amber-500 py-3 text-sm font-bold text-slate-950 hover:bg-amber-400"
          >
            🎉 Bölüm 7’ye Geç (İlk Soloların)!
          </button>
        ) : chapterNum === 7 ? (
          <button
            type="button"
            onClick={() => {
              setInstrumentId('bass');
              setChapterNum(8);
              setMissionIdx(0);
            }}
            className="w-full rounded-xl bg-amber-500 py-3 text-sm font-bold text-slate-950 hover:bg-amber-400"
          >
            🎉 Bölüm 8’e Geç (Kendi Müziğin & Bas Gitar)!
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setView('roadmap')}
            className="w-full rounded-xl bg-amber-500 py-3 text-sm font-bold text-slate-950 hover:bg-amber-400"
          >
            🎉 Tüm 8 Bölümü Tamamladın! Yol Haritası
          </button>
        )
      ) : (
        <div className="flex items-center justify-between pt-1">
          <button
            type="button"
            onClick={() => {
              setSubIndex(0);
              setSwitchCount(0);
              setFeedback(null);
            }}
            className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-white"
          >
            <RotateCcw className="h-3 w-3" /> Baştan Al
          </button>
          {missionIdx + 1 < activeMissions.length && (
            <button
              type="button"
              onClick={() => setMissionIdx((i) => i + 1)}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-300 hover:text-amber-200"
            >
              Atla <ChevronRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      )}
    </aside>
  );
}
