import type { LessonDefinition } from './types';

const SRC_WIKI = {
  label: 'Wikibooks Guitar',
  url: 'https://en.wikibooks.org/wiki/Guitar/Print_Version',
};
const SRC_JUSTIN = {
  label: 'JustinGuitar Grade 1',
  url: 'https://www.justinguitar.com/classes/beginner-guitar-course-grade-one',
};
const SRC_BERKLEE = {
  label: 'Berklee Guitar Handbook',
  url: 'https://assets.online.berklee.edu/handbooks/berklee-online-guitar-handbook.pdf',
};
const SRC_OMT = {
  label: 'Open Music Theory',
  url: 'https://openmusictheory.github.io/',
};

export const BEGINNER_LESSONS: LessonDefinition[] = [
  {
    id: 'anatomy-basics',
    number: 1,
    level: 'beginner',
    title: { tr: 'Anatomi, Akort, Action & Entonasyon', en: 'Anatomy, Tuning, Action & Intonation' },
    summary: {
      tr: 'Gitarın sesi nasıl ürettiğini, doğru tel yüksekliğini (action), 12. perde entonasyon kontrolünü ve güvenilir akort tekniğini öğrenin.',
      en: 'Understand how guitar components shape tone, check string action and 12th-fret intonation, and build reliable tuning habits.',
    },
    durationMinutes: 12,
    sources: [SRC_WIKI, SRC_JUSTIN],
    practiceSchedule: [
      { task: { tr: '3D anatomi parçalarını tek tek inceleme', en: 'Inspect all 3D anatomy parts' }, minutes: 3 },
      { task: { tr: 'Standart akort (E-A-D-G-B-E) alttan yukarı kontrol', en: 'Tune up to pitch (E-A-D-G-B-E)' }, minutes: 3 },
      { task: { tr: '12. perde oktav & cızırtı testi (her telde)', en: '12th-fret octave & buzz check per string' }, minutes: 4 },
    ],
    steps: [
      {
        id: 'anat-1',
        title: { tr: 'Gövde, Ağaç & Rezonans Fiziği', en: 'Body, Tonewood & Resonance' },
        body: {
          tr: 'Wikibooks kaynaklarına göre gövde üç bölgeden oluşur: üst kasa (upper bout), bel (waist) ve alt kasa (lower bout). Akustik/klasik gitarda ladin (spruce) parlak ve güçlü bir projeksiyon, sedir (cedar) daha sıcak bir ton, maun (mahogany) ise dolgun orta frekanslar üretir. Elektro gitarda gövde şekli ve ağaç türü sustain üzerinde etkilidir, asıl sinyali manyetikler taşır.',
          en: 'A guitar body consists of upper bout, waist, and lower bout. Spruce tops project brightly, cedar warms the tone, and mahogany emphasizes rich mids. On solid-body electrics, sustain comes from body density while magnetic pickups capture string vibration.',
        },
        goal: {
          tr: '3D modeli döndürüp gövde, sap ve kafa birleşim yerlerini (heel/joint) inceleyin.',
          en: 'Orbit the 3D guitar and locate the body, neck joint (heel), and headstock.',
        },
        instrumentNotes: {
          acoustic: {
            tr: 'Akustik çelik tellerde gövde içindeki truss rod yüksek tel gerginliğini dengeler; sağ kolunuzu üst kapağa bastırmayın.',
            en: 'A steel-string truss rod counteracts string tension; keep your forearm light on the top so it resonates freely.',
          },
          classical: {
            tr: 'Klasik gitarda naylon tellerin gerginliği düşüktür; çoğu klasik gitarda truss rod bulunmaz ve sol bacakta 45° eğimle tutulur.',
            en: 'Nylon strings exert lower tension, so most classical guitars omit a truss rod. Angle the neck ~45° on your left leg.',
          },
          electric: {
            tr: 'Manyetikler bobin ve mıknatısla tel titreşimini elektrik sinyaline çevirir. Single-coil parlak ve net; Humbucker gürültüsüz ve kalındır.',
            en: 'Single-coil pickups deliver bright snap; dual-coil humbuckers cancel hum with warmer, thicker output.',
          },
          bass: {
            tr: 'Bas gitar standart gitardan bir oktav pes (E1-A1-D2-G2) akort edilir ve uzun skala (genellikle 34 inç) kalın tellerin temiz tınlamasını sağlar.',
            en: 'Bass is tuned one octave below guitar (E1-A1-D2-G2) with a longer scale length for tight low-end pitch.',
          },
        },
        explodeAmount: 0.72,
      },
      {
        id: 'anat-2',
        title: { tr: 'Action (Tel Yüksekliği) & Entonasyon', en: 'Action & 12th-Fret Intonation' },
        body: {
          tr: 'Action, tellerin perde çubuklarına olan yüksekliğidir. Çok yüksekse bare akorlar parmakları yorar; çok alçaksa teller cızırdar (fret buzz). Entonasyon ise gitarın tüm klavyede doğru tınlamasıdır: boş teli çalın, ardından aynı telin 12. perdesini çalın. İkisi tam bir oktav ve akortlu olmalıdır. Eğer 12. perde tiz kalıyorsa köprü eşiği (saddle) saptan uzaklaştırılır.',
          en: 'Action is the height of strings above the frets. Too high causes fatigue; too low causes fret buzz. Intonation ensures accuracy up the neck: compare the open string against fret 12. If fret 12 reads sharp, move the bridge saddle slightly back.',
        },
        theory: {
          formula: 'f(n) = f₀ × 2^(n/12)  |  n = 12 → 2 × f₀',
          explanation: {
            tr: '12. perde telin titreşen boyunu tam yarıya indirir; bu nedenle frekans tam 2 katına çıkar.',
            en: 'Fret 12 divides the vibrating string exactly in half, doubling its frequency.',
          },
        },
        challenge: {
          type: 'part',
          prompt: { tr: 'Sıra Sende: 3D modelde Köprü (Bridge) parçasına tıklayın.', en: 'Your Turn: Click the Bridge on the 3D guitar.' },
          hint: { tr: 'Entonasyon vidalarının ve tel bağlama bloğunun olduğu parça.', en: 'Where the saddle and string anchors live on the lower bout.' },
          targetPartId: 'bridge',
        },
        focusPartId: 'bridge',
        explodeAmount: 0.25,
      },
      {
        id: 'anat-3',
        title: { tr: 'Parmak Ucu Acısı, Nasır ve Doğru Basış', en: 'Finger Pain, Calluses & Clean Fretting' },
        body: {
          tr: 'JustinGuitar Grade 1’de vurgulandığı gibi ilk haftalarda parmak uçlarının ağrıması tamamen normaldir. Uzun tek seanslar yerine günde 15–20 dakikalık düzenli pratik nasırların güvenle oluşmasını sağlar. Temiz ses için parmağınızı perde boşluğunun ortasına değil, metal çubuğun hemen gerisine dik açıyla koyun.',
          en: 'Sore fingertips are normal early on. Short daily 15–20 minute sessions build calluses much faster than one long weekend session. Fretting right behind the metal fret wire minimizes required finger pressure.',
        },
        mistakes: [
          {
            problem: { tr: 'Tel cızırtısı ve parmakların gereğinden fazla sıkılması', en: 'Fret buzz & squeezing too hard' },
            fix: { tr: 'Başparmağı sapın arkasına ortalayın ve sadece sesi temiz çıkaracak kadar hafif basınç uygulayın.', en: 'Center your thumb behind the neck and use only the minimum pressure needed for a clear ring.' },
          },
        ],
        challenge: {
          type: 'note',
          prompt: { tr: 'Sıra Sende: En kalın telde (T1) 3. perdeye (Sol / G) tıklayın.', en: 'Your Turn: Click fret 3 (G) on the lowest E string.' },
          targetStringIndex: 0,
          targetFret: 3,
        },
        focusPartId: 'frets',
        explodeAmount: 0.12,
      },
      {
        id: 'anat-4',
        title: { tr: 'Güvenilir Akort & Üst Eşik Bakımı', en: 'Reliable Tuning & Nut Slots' },
        body: {
          tr: 'Tellerin üst eşik (nut) oluklarında sıkışması akort kaçmasının en yaygın nedenidir. Her pratik öncesi akort yaparken notaya daima alttan (gevşekten) yukarı doğru sıkarak yaklaşın. (İpucu: Bir yumuşak kurşun kalemin grafiti üst eşik oluklarını kayganlaştırır.)',
          en: 'Strings sticking in nut slots cause many tuning issues. Always tune UP into pitch from slightly flat so gears stay taut. (Tip: soft pencil graphite lightly lubricates nut slots.)',
        },
        challenge: {
          type: 'part',
          prompt: { tr: 'Sıra Sende: 3D modelde Kafa (Headstock) bölgesine tıklayın.', en: 'Your Turn: Click the Headstock on the 3D model.' },
          targetPartId: 'headstock',
        },
        focusPartId: 'headstock',
        explodeAmount: 0.18,
      },
    ],
    quiz: [
      {
        question: { tr: 'Gitarın 12. perdesi boş tele göre tiz (sharp) çalıyorsa sorun nedir?', en: 'If fret 12 sounds sharp compared to the open string, what needs adjusting?' },
        options: [
          { tr: 'Entonasyon (köprü eşiği biraz geriye alınmalı)', en: 'Intonation (move bridge saddle slightly back)' },
          { tr: 'Pickguard değiştirilmeli', en: 'Replace the pickguard' },
          { tr: 'Sadece yeni pena kullanılmalı', en: 'Use a thinner pick' },
        ],
        correctIndex: 0,
        explanation: {
          tr: 'Entonasyon ayarı köprü eşiğinin yatay mesafesini ayarlayarak klavye boyunca akordu eşitler.',
          en: 'Adjusting saddle length corrects intonation across all frets.',
        },
      },
      {
        question: { tr: 'Akort yaparken en kararlı yöntem hangisidir?', en: 'Which tuning habit holds pitch best?' },
        options: [
          { tr: 'Notaya yukarıdan gevşeterek inmek', en: 'Tune down from sharp' },
          { tr: 'Notaya alttan (gevşekten) sıkarak çıkmak', en: 'Always tune up from slightly flat' },
          { tr: 'Haftada sadece bir kez akort etmek', en: 'Tune only once a week' },
        ],
        correctIndex: 1,
        explanation: {
          tr: 'Alttan yukarı sıkarak gelmek burgu dişlilerindeki boşluğu alır.',
          en: 'Tuning upward eliminates gear slack in the tuning machines.',
        },
      },
    ],
  },
  {
    id: 'open-chords',
    number: 2,
    level: 'beginner',
    title: { tr: '8 Temel Açık Akor (JustinGuitar Grade 1)', en: '8 Essential Open Chords (Grade 1)' },
    summary: {
      tr: 'D, A, E, Em, Am, C, G ve Dm açık akorlarını 2D şemalar, parmak açıları ve tek-tel netlik testleriyle öğrenin.',
      en: 'Master D, A, E, Em, Am, C, G, and Dm with 2D diagrams, finger angles, and single-string clarity checks.',
    },
    durationMinutes: 15,
    sources: [SRC_JUSTIN, SRC_WIKI],
    practiceSchedule: [
      { task: { tr: 'Her akorda tek tek tel kontrolü (cızırtı yok)', en: 'Single-string clarity test per chord' }, minutes: 5 },
      { task: { tr: '1 Dakika Geçiş: D ↔ A (hedef 30+)', en: '1-Min Changes: D ↔ A (goal 30+)' }, minutes: 3 },
      { task: { tr: '1 Dakika Geçiş: Em ↔ Am (hedef 30+)', en: '1-Min Changes: Em ↔ Am (goal 30+)' }, minutes: 3 },
      { task: { tr: 'Temel 4 vuruşlu şarkı eşliği', en: '4-beat song accompaniment' }, minutes: 5 },
    ],
    steps: [
      {
        id: 'oc-d',
        title: { tr: 'D Majör & Ortak Parmak (Anchor)', en: 'D Major & Anchor Finger' },
        body: {
          tr: 'JustinGuitar Grade 1 ilk olarak D ve A akorlarını öğretir çünkü aralarında işaret parmağı (1) ortak bir bağlantı kurar. D akorunda G-2 (1), ince E-2 (2) ve B-3 (3) perdelerine basın. Kalın E ve A telleri (×) çalınmaz; taramayı 4. telden (D) başlatın.',
          en: 'Start with D and A—they share finger 1 as an anchor! For D: G-2 (1), high E-2 (2), B-3 (3). Skip E and A strings (×).',
        },
        theory: {
          formula: '1 – 3 – 5  (D – F# – A)',
          explanation: {
            tr: 'Majör üçlü F#, ince E telinin 2. perdesinde yer alır ve parlak rengi verir.',
            en: 'F# on the high E string defines D major’s bright sound.',
          },
        },
        oneMinuteChange: { chordA: 'D', chordB: 'A', targetChanges: 30 },
        chordId: 'D',
      },
      {
        id: 'oc-a',
        title: { tr: 'A Majör (Kompakt Parmak Dizilimi)', en: 'A Major (Stacked Fingers)' },
        body: {
          tr: 'D, G ve B tellerinin 2. perdesine işaret (1), orta (2) ve yüzük (3) parmaklarınızı yerleştirin. En kalın E teli susturulur (×). D↔A geçişinde 1. parmağınızı G telinde kaydırmayı deneyin.',
          en: 'Stack fingers on D, G, and B at fret 2, muting low E (×). Keep finger 1 close to the G string when switching D↔A.',
        },
        chordId: 'A',
      },
      {
        id: 'oc-e-em',
        title: { tr: 'E Majör & Em (1 Parmaklık Fark)', en: 'E Major & Em (1-Finger Difference)' },
        body: {
          tr: 'E majör ve Em arasındaki tek fark işaret parmağıdır (G teli 1. perde). Em’den E’ye geçerken sadece işaret parmağını koyup kaldırarak iki temel akoru birden kazanırsınız. Tüm 6 tel tınlar.',
          en: 'The only difference between Em and E is your index finger on G fret 1! Both chords ring all 6 strings open and bold.',
        },
        theory: {
          formula: 'E: 1-3-5 (E-G#-B)  |  Em: 1-b3-5 (E-G-B)',
          explanation: {
            tr: 'Tek bir yarım seslik fark (G# → G) akorun ruh halini parlaktan hüzünlüye çevirir.',
            en: 'Lowering the 3rd by one half-step (G# → G) turns major into minor.',
          },
        },
        oneMinuteChange: { chordA: 'E', chordB: 'Am', targetChanges: 30 },
        chordId: 'E',
      },
      {
        id: 'oc-am-c',
        title: { tr: 'Am & C Majör (Ortak İki Parmak)', en: 'Am & C Major (Two Shared Fingers)' },
        body: {
          tr: 'Am ve C arasında 1. (B-1) ve 2. (D-2) parmaklar hiç yer değiştirmez! Sadece yüzük parmağınız (3) G-2 ile A-3 arasında hareket eder. Kalın E teli her iki akorda da susturulur.',
          en: 'Fingers 1 (B-1) and 2 (D-2) stay completely planted between Am and C! Only finger 3 hops between G-2 and A-3.',
        },
        chordId: 'C',
        oneMinuteChange: { chordA: 'Am', chordB: 'C', targetChanges: 30 },
      },
      {
        id: 'oc-g-dm',
        title: { tr: 'G Majör & Dm (8 Akor Tamamlandı)', en: 'G Major & Dm (Full Set of 8)' },
        body: {
          tr: 'G majör 6 telin tamamıyla dolgun tınlar; Dm (Re minör) ise ince 4 telde üçgen bir şekil kurar (G-2, B-3, ince E-1). Bu 8 açık akorla yüzlerce pop, rock ve folk şarkısını çalabilirsiniz.',
          en: 'G rings big across all 6 strings; Dm creates a tight triangle on the top 4 strings. These 8 open chords unlock hundreds of songs.',
        },
        chordId: 'Dm',
      },
    ],
    quiz: [
      {
        question: { tr: 'E majör ile Em (Mi minör) arasındaki tek nota farkı nedir?', en: 'What single note separates E major from E minor?' },
        options: [
          { tr: 'G# (majör 3’lü) yerine G (minör 3’lü)', en: 'G# (major 3rd) lowered to G (minor 3rd)' },
          { tr: 'Kök nota E yerine F', en: 'Root E raised to F' },
          { tr: 'Beşli B yerine C', en: 'Fifth B raised to C' },
        ],
        correctIndex: 0,
        explanation: {
          tr: '3. derecenin yarım ses pesleşmesi her majör triadı minöre çevirir.',
          en: 'Lowering the 3rd by one semitone converts any major triad into minor.',
        },
      },
    ],
  },
  {
    id: 'chord-transitions',
    number: 3,
    level: 'beginner',
    title: { tr: 'Akor Geçişleri, 1 Dakika Egzersizi & Rutin', en: 'Chord Changes, 1-Min Drill & Routine' },
    summary: {
      tr: 'JustinGuitar’ın ünlü 1 Dakika Akor Değişim yöntemi ve günlük 20 dakikalık çalışma programıyla hızlanın.',
      en: 'Accelerate smooth switching using the 1-Minute Changes drill and a structured 20-minute daily routine.',
    },
    durationMinutes: 10,
    sources: [SRC_JUSTIN, SRC_OMT],
    practiceSchedule: [
      { task: { tr: 'Isınma ve akort kontrolü', en: 'Warmup & tuning check' }, minutes: 2 },
      { task: { tr: '1 Dakika Geçiş: G ↔ C & C ↔ D', en: '1-Min Changes: G ↔ C & C ↔ D' }, minutes: 5 },
      { task: { tr: 'Em → G → D → C kesintisiz metronomlu döngü', en: 'Continuous Em → G → D → C loop' }, minutes: 8 },
      { task: { tr: 'Serbest şarkı / keyifli çalım', en: 'Fun song play-along' }, minutes: 5 },
    ],
    steps: [
      {
        id: 'tr-1',
        title: { tr: '1 Dakika Geçiş Kuralı (Hedef: 30–60)', en: 'The 1-Minute Changes Rule (Goal: 30–60)' },
        body: {
          tr: 'Kronometreyi 60 saniyeye kurun ve iki akor arasında mümkün olduğunca temiz gidip gelin. 30 geçişe ulaştığınızda temel akıcılığa, 60 geçişe ulaştığınızda şarkı hızına hazırsınız demektir.',
          en: 'Set a 60-second timer and alternate cleanly between two chords. Hitting 30/min unlocks basic fluency; 60/min feels effortless in real songs.',
        },
        oneMinuteChange: { chordA: 'G', chordB: 'C', targetChanges: 30 },
        chordId: 'G',
        demoProgression: ['G', 'C', 'G', 'C'],
        defaultBpm: 66,
      },
      {
        id: 'tr-2',
        title: { tr: 'Klasik Yürüyüş: I – V – vi – IV (C–G–Am–F)', en: 'Classic Loop: I – V – vi – IV (C–G–Am–F)' },
        body: {
          tr: 'Open Music Theory’de işlevsel armoniyle açıklanan bu döngü, tonik (I) istikrarından dominant (V) gerilimine, ardından göreceli minör (vi) ve subdominant (IV) rengine akar.',
          en: 'In functional harmony, I establishes home, V builds pull, vi adds emotional contrast, and IV sets up the smooth return.',
        },
        theory: {
          formula: 'I (Tonic) → V (Dom) → vi (Tonic rel.) → IV (Predom)',
          explanation: {
            tr: 'Bir akor yürüyüşündeki “duygu”, akorların tek tek isimlerinden çok birbirlerine göre işlevlerinden doğar.',
            en: 'A progression’s emotional arc comes from harmonic function rather than isolated chord names.',
          },
        },
        strumPattern: [
          { label: '1', direction: 'down', accent: true },
          { label: '2', direction: 'down' },
          { label: '&', direction: 'up' },
          { label: '3', direction: 'rest' },
          { label: '&', direction: 'up' },
          { label: '4', direction: 'down' },
          { label: '&', direction: 'up' },
        ],
        chordId: 'C',
        demoProgression: ['C', 'G', 'Am', 'F'],
        defaultBpm: 72,
      },
    ],
    quiz: [
      {
        question: { tr: '1 Dakika Geçiş egzersizinde bir sonraki modüle geçmek için temel hedef nedir?', en: 'What is a typical Grade 1 benchmark in 1-Minute Changes?' },
        options: [
          { tr: 'Dakikada en az 30 temiz geçiş', en: 'At least 30 clean changes per minute' },
          { tr: 'Dakikada 5 geçiş', en: '5 changes per minute' },
          { tr: 'Hız önemsizdir', en: 'Speed never matters' },
        ],
        correctIndex: 0,
        explanation: {
          tr: '30/dk temel şarkı eşliği için güvenli bir eşiktir; sonraki hedef 60/dk’dır.',
          en: '30 clean changes per minute is the baseline for smooth song accompaniment.',
        },
      },
    ],
  },
  {
    id: 'basic-rhythm',
    number: 4,
    level: 'beginner',
    title: { tr: 'Ritim, Ghost Strum & Ton Bölgeleri', en: 'Rhythm, Ghost Strum & Tone Zones' },
    summary: {
      tr: 'Berklee’den Sul Tasto / Normale / Ponticello ton bölgelerini ve kesintisiz sağ el sarkaç tekniğini öğrenin.',
      en: 'Learn Berklee right-hand tone zones (Sul Tasto, Normale, Ponticello) and continuous pendulum strumming.',
    },
    durationMinutes: 10,
    sources: [SRC_BERKLEE, SRC_JUSTIN],
    steps: [
      {
        id: 'rhy-1',
        title: { tr: 'Sağ El Ton Bölgeleri (Doğal EQ)', en: 'Right-Hand Tone Zones (Natural EQ)' },
        body: {
          tr: 'Berklee Guitar Handbook’a göre akustik/klasik gitarda manyetik anahtarı yerine sağ elin yerini değiştirirsiniz: (1) Sul Tasto (klavyeye yakın): daha sıcak, yuvarlak ve tatlı ton. (2) Normale (ses deliği/orta): dengeli günlük ton. (3) Ponticello (köprüye yakın): parlak, keskin ve net ton.',
          en: 'Just like an electric pickup switch, move your strumming hand for tone: Sul Tasto (over fretboard) = warm/sweet; Normale (soundhole edge) = balanced; Ponticello (near bridge) = bright/crisp.',
        },
        strumPattern: [
          { label: '1', direction: 'down', accent: true },
          { label: '2', direction: 'down' },
          { label: '&', direction: 'up' },
          { label: '3', direction: 'down', accent: true },
          { label: '&', direction: 'up' },
          { label: '4', direction: 'down' },
          { label: '&', direction: 'up' },
        ],
        chordId: 'G',
        demoProgression: ['G', 'D', 'Em', 'C'],
        defaultBpm: 76,
      },
      {
        id: 'rhy-2',
        title: { tr: 'Ghost Strum & Kamp Ateşi Kalıbı', en: 'Ghost Strum & Classic Pattern' },
        body: {
          tr: '1 – 2 – & – (3) – & – 4 – & kalıbında 3. vuruşun aşağı hareketinde bileğiniz havada sallanır ancak tellere değmez. Metronomu açıp bu "hayalet vuruşu" içselleştirin.',
          en: 'In 1 – 2 – & – (3) – & – 4 – &, your wrist still drops on beat 3 without touching strings. Turn on the metronome to lock it in.',
        },
        strumPattern: [
          { label: '1', direction: 'down', accent: true },
          { label: '2', direction: 'down' },
          { label: '&', direction: 'up' },
          { label: '3', direction: 'rest' },
          { label: '&', direction: 'up' },
          { label: '4', direction: 'down' },
          { label: '&', direction: 'up' },
        ],
        drill: {
          label: { tr: '72 BPM’de 4 tam ölçü kesintisiz çalın', en: 'Play 4 consecutive bars at 72 BPM' },
          targetReps: 4,
          bpm: 72,
        },
        chordId: 'Em',
        demoProgression: ['Em', 'C', 'G', 'D'],
        defaultBpm: 72,
      },
    ],
    quiz: [
      {
        question: { tr: 'Daha sıcak ve yuvarlak bir ton için sağ eliniz nerede çalmalıdır?', en: 'Where should you strum for the warmest, sweetest tone?' },
        options: [
          { tr: 'Köprüye çok yakın (Ponticello)', en: 'Right next to the bridge (Ponticello)' },
          { tr: 'Klavyeye yakın (Sul Tasto)', en: 'Near the fretboard (Sul Tasto)' },
          { tr: 'Üst eşiğin arkasında', en: 'Behind the nut' },
        ],
        correctIndex: 1,
        explanation: {
          tr: 'Sul Tasto (klavye yakını) tiz harmonikleri yumuşatıp yuvarlak bir ses verir.',
          en: 'Playing sul tasto emphasizes warmer fundamental resonance.',
        },
      },
    ],
  },
];
