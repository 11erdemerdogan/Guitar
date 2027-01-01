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
    title: { tr: 'Anatomi, Tonewood, Akort, Action & Entonasyon', en: 'Anatomy, Tonewood, Tuning, Action & Intonation' },
    summary: {
      tr: 'Wikibooks Guitar & JustinGuitar Grade 1 Modül 0 temeliyle gitarın tüm parçalarını, ağaç rezonansını, tel yüksekliğini (action), 12. perde entonasyonunu ve akort tekniğini detaylı öğrenin.',
      en: 'A thorough guide covering guitar anatomy, tonewoods, action, 12th-fret intonation, and reliable tuning habits.',
    },
    durationMinutes: 15,
    sources: [SRC_WIKI, SRC_JUSTIN],
    practiceSchedule: [
      { task: { tr: '3D modelde her parçayı patlatılmış görünümle incele', en: 'Inspect every 3D part in exploded view' }, minutes: 4 },
      { task: { tr: 'Standart akort (E-A-D-G-B-E) alttan yukarı uygula', en: 'Tune up to pitch (E-A-D-G-B-E)' }, minutes: 4 },
      { task: { tr: '6 telin her birinde 12. perde entonasyon & cızırtı testi', en: '12th-fret octave & buzz check per string' }, minutes: 4 },
      { task: { tr: 'Oturma duruşu & sol el bilek açısı kontrolü', en: 'Posture & fretting-wrist alignment check' }, minutes: 3 },
    ],
    steps: [
      {
        id: 'anat-1',
        title: { tr: 'Gitar Tipleri & Gövde Ağaçları (Tonewood)', en: 'Guitar Types & Tonewoods' },
        body: {
          tr: 'Bir gitarın sesi üç temel faktörün birleşimidir: gövde şekli (dreadnought, klasik, solid-body), ağaç türü ve tel yapısı. Wikibooks Guitar el kitabında gövde üç kısma ayrılır: üst kasa (upper bout), bel (waist) ve alt kasa (lower bout).',
          en: 'Guitar sound comes from three elements: body geometry, wood species (tonewood), and string construction. Every guitar body divides into the upper bout, waist, and lower bout.',
        },
        sections: [
          {
            heading: { tr: '1. Akustik Çelik Tel vs Klasik Naylon Tel', en: '1. Steel-String Acoustic vs Nylon Classical' },
            content: {
              tr: 'Çelik telli akustik gitarlar (flat-top) parlak, güçlü ve metalik bir tını verir; pop, folk ve eşlik için idealdir. Klasik (İspanyol) gitarların sapı daha geniştir ve düşük gerginlikli naylon teller kullanır; bu yüzden yeni başlayanların parmak uçlarını daha az yorar ve sıcak, yuvarlak bir ton üretir.',
              en: 'Steel-string acoustics project brightly and cut through ensembles. Classical guitars use a wider flat neck with lower-tension nylon strings for a warm, mellow sound and gentler fingertip feel.',
            },
          },
          {
            heading: { tr: '2. Elektro Gitar Manyetikleri', en: '2. Electric Guitar Pickups' },
            content: {
              tr: 'Elektro gitarda akustik bir rezonans kutusu yerine dolu gövde (solid body) vardır. Tel titreşimi manyetik bobinlerle elektrik sinyaline çevrilir. Single-coil manyetikler parlak ve net; iki bobinli Humbucker manyetikler dip gürültüsünü kesip daha kalın, sıcak ve yüksek çıkışlı ton üretir.',
              en: 'Solid-body electrics convert string motion magnetically. Single-coils sound bright and articulate; dual-coil humbuckers cancel hum and drive amplifiers warmer and thicker.',
            },
          },
        ],
        comparisonTable: {
          headers: [
            { tr: 'Ağaç (Tonewood)', en: 'Tonewood' },
            { tr: 'Kullanım Alanı', en: 'Typical Use' },
            { tr: 'Ton Karakteri', en: 'Tone Character' },
          ],
          rows: [
            [{ tr: 'Ladin (Spruce)', en: 'Spruce' }, { tr: 'Akustik üst kapak', en: 'Acoustic top' }, { tr: 'Parlak, geniş dinamik aralık', en: 'Bright, strong projection' }],
            [{ tr: 'Sedir (Cedar)', en: 'Cedar' }, { tr: 'Klasik / fingerstyle', en: 'Classical / fingerstyle' }, { tr: 'Sıcak, yumuşak atak', en: 'Warm, mellow response' }],
            [{ tr: 'Maun (Mahogany)', en: 'Mahogany' }, { tr: 'Gövde / sap', en: 'Back/sides/neck' }, { tr: 'Dolgun orta frekans, uzun sustain', en: 'Thick mids, strong sustain' }],
            [{ tr: 'Akçaağaç (Maple)', en: 'Maple' }, { tr: 'Elektro sap / kapak', en: 'Electric neck/top' }, { tr: 'Keskin tiz, sıkı bas', en: 'Snappy highs, tight lows' }],
            [{ tr: 'Kızılağaç (Alder)', en: 'Alder' }, { tr: 'Strat tipi gövde', en: 'Strat-style body' }, { tr: 'Dengeli, temiz üst-mid', en: 'Balanced across spectrum' }],
          ],
        },
        instrumentNotes: {
          acoustic: {
            tr: 'Akustik gitarda sağ kolunuzu gövdenin üst kenarına yaslayın, ancak üst kapağı boğmayın.',
            en: 'Rest your right forearm on the upper edge without pressing heavily on the soundboard.',
          },
          classical: {
            tr: 'Klasik gitarda gitarı sol bacağınıza koyup sapı ~45° yukarı eğmek tüm perdelere dik açıyla ulaşmanızı sağlar.',
            en: 'Rest on your left leg at a ~45° angle so your left wrist stays straight.',
          },
          electric: {
            tr: 'İnce tel ve düşük action sayesinde bend ve hızlı legato teknikleri çok daha az güç ister.',
            en: 'Thinner strings and lower action make bends and legato require less pressure.',
          },
          bass: {
            tr: 'Bas gitarda standart 4 tel (E1-A1-D2-G2) gitardan bir oktav pestir; mutlaka dengeli bir askı kullanın.',
            en: '4-string bass sits one octave lower than guitar; always support its weight with a strap.',
          },
        },
        explodeAmount: 0.72,
      },
      {
        id: 'anat-2',
        title: { tr: 'Action (Tel Yüksekliği) & 12. Perde Entonasyonu', en: 'Action & 12th-Fret Intonation' },
        body: {
          tr: 'Wikibooks bakım bölümüne göre iki ayar çalım konforunu doğrudan belirler: Action ve Entonasyon. Akordu doğru bir gitar bile entonasyonu bozuksa 5. perdeden sonra akortsuz tınlar.',
          en: 'Two setup concepts determine whether a guitar feels effortless and sounds in tune everywhere: Action and Intonation.',
        },
        sections: [
          {
            heading: { tr: 'Action (Tel Yüksekliği) Testi', en: 'Checking Action' },
            content: {
              tr: 'Tellerin perde çubuklarına olan dikey mesafesidir. Action çok yüksekse özellikle 1.–5. perdelerde bare akorlar elinizi çabuk yorar. Çok alçaksa teller titreşirken diğer perdelere çarpar ve cızırdar (fret buzz). Elektro gitarda köprü vidalarıyla kolayca ayarlanır; akustikte luthier eşik altını düzeltir.',
              en: 'Action is string height over frets. Too high causes hand fatigue on barre chords; too low creates fret buzz. Adjustable via bridge screws on electrics; adjusted at the saddle by a luthier on acoustics.',
            },
          },
          {
            heading: { tr: 'Entonasyon Kontrolü (3 Adım)', en: '3-Step Intonation Check' },
            content: {
              tr: '1) Her teli boş olarak akort cihazıyla tam akortlayın. 2) Aynı telin 12. perdesine hafifçe basıp çalın (veya 12. perde doğal armoniğini dinleyin). 3) 12. perde tiz (sharp) çıkıyorsa tel çok kısadır — köprü eşiğini saptan uzaklaştırın; pes (flat) çıkıyorsa sapa yaklaştırın.',
              en: '1) Tune the open string accurately. 2) Play fret 12 cleanly and read your tuner. 3) If fret 12 is sharp, lengthen the string by moving the saddle away from the neck; if flat, move it closer.',
            },
          },
        ],
        theory: {
          formula: 'f(n) = f₀ × 2^(n/12)  |  n = 12 → 2 × f₀',
          explanation: {
            tr: '12. perde tel uzunluğunu tam yarıya böler; fiziksel olarak boş telin tam iki katı frekans (1 oktav) vermelidir.',
            en: 'Fret 12 halves the vibrating string length, doubling frequency to an exact octave.',
          },
        },
        challenge: {
          type: 'part',
          prompt: { tr: 'Sıra Sende: 3D modelde Köprü (Bridge) parçasına tıklayın.', en: 'Your Turn: Click the Bridge on the 3D guitar.' },
          targetPartId: 'bridge',
        },
        focusPartId: 'bridge',
        explodeAmount: 0.25,
      },
      {
        id: 'anat-3',
        title: { tr: 'Standart Akort, Üst Eşik & Parmak Sağlığı', en: 'Standard Tuning, Nut Slots & Finger Health' },
        body: {
          tr: 'JustinGuitar Grade 1 Modül 0’ın ilk kuralı: Her pratikten önce akort yapın! Akortsuz gitar kulağınızı yanlış eğitir.',
          en: 'Rule #1 of beginner training: always tune before practicing. Playing out of tune trains your ear incorrectly.',
        },
        sections: [
          {
            heading: { tr: 'Güvenilir Akort Rutini (E–A–D–G–B–E)', en: 'Reliable Tuning Routine' },
            content: {
              tr: 'Kalından inceye tel isimleri: E2 (Mi) – A2 (La) – D3 (Re) – G3 (Sol) – B3 (Si) – E4 (Mi). Akort ederken notaya daima biraz gevşekten (pest) yukarı doğru sıkarak yaklaşın. Böylece burgu dişlilerindeki boşluk kilitlenir. Üst eşik (nut) oluklarına kurşun kalem grafiti sürmek telin takılmasını önler.',
              en: 'From thickest to thinnest: E2–A2–D3–G3–B3–E4. Always tune UP into pitch from slightly flat to remove gear slack. Light pencil graphite in nut grooves stops strings from binding.',
            },
          },
          {
            heading: { tr: 'İlk Haftalarda Parmak Acısını Yönetme', en: 'Managing Early Fingertip Soreness' },
            content: {
              tr: 'Günde 15–20 dakikalık düzenli seanslar, haftada bir 2 saatlik seanstan kat kat verimlidir. Parmağınızı perde boşluğunun ortasına değil, metal perde çubuğunun hemen gerisine koyarsanız %40 daha az güçle cızırtısız ses alırsınız.',
              en: 'Daily 15–20 minute sessions build protective calluses faster and safer than long weekend marathons. Fretting right behind the fret wire takes far less pressure.',
            },
          },
        ],
        checklist: [
          { tr: 'Tüm 6 tel (E-A-D-G-B-E) alttan yukarı sıkarak akortlandı', en: 'All 6 strings tuned upward to pitch' },
          { tr: 'Her telin 12. perdesi boş telle aynı oktavı veriyor', en: '12th fret matches open string octave' },
          { tr: 'Parmağımı metal perde çubuğunun hemen gerisine dik basabiliyorum', en: 'I can fret cleanly right behind each fret wire' },
        ],
        challenge: {
          type: 'note',
          prompt: { tr: 'Sıra Sende: En kalın E telinde (T1) 3. perdeye (Sol / G) tıklayın.', en: 'Your Turn: Click fret 3 (G) on the lowest E string.' },
          targetStringIndex: 0,
          targetFret: 3,
        },
        focusPartId: 'frets',
        explodeAmount: 0.12,
      },
    ],
    quiz: [
      {
        question: { tr: '12. perde boş tele göre tiz (sharp) çıkıyorsa nasıl düzeltilir?', en: 'If fret 12 is sharp vs the open string, how is it fixed?' },
        options: [
          { tr: 'Köprü eşiği (saddle) saptan biraz geriye alınır', en: 'Move the bridge saddle slightly away from the neck' },
          { tr: 'Pickguard değiştirilir', en: 'Replace the pickguard' },
          { tr: 'Pena açısı değiştirilir', en: 'Angle the pick differently' },
        ],
        correctIndex: 0,
        explanation: { tr: 'Teli hafifçe uzatmak 12. perdenin tizliğini düşürüp boş telle eşitler.', en: 'Lengthening the string flattens fret 12 back into tune.' },
      },
      {
        question: { tr: 'Üst eşik (nut) oluklarında tel sıkışmasını önlemek için hangi ev yöntemi kullanılır?', en: 'What simple household trick lubricates sticky nut slots?' },
        options: [
          { tr: 'Yumuşak kurşun kalem grafiti', en: 'Soft pencil graphite' },
          { tr: 'Su sürmek', en: 'Water droplets' },
          { tr: 'Yapıştırıcı sürmek', en: 'Glue' },
        ],
        correctIndex: 0,
        explanation: { tr: 'Grafit kuru ve güvenli bir kayganlaştırıcı olarak akort kararlılığını artırır.', en: 'Graphite acts as a dry lubricant so strings slide smoothly when tuning.' },
      },
    ],
  },
  {
    id: 'open-chords',
    number: 2,
    level: 'beginner',
    title: { tr: '8 Temel Açık Akor (JustinGuitar Grade 1)', en: '8 Essential Open Chords (Grade 1)' },
    summary: {
      tr: 'D, A, E, Em, Am, C, G ve Dm akorlarının her birini tel-tel parmak yerleşimi, susturma kuralları ve 1 Dakika Geçişleriyle öğrenin.',
      en: 'Detailed finger-by-finger instruction for D, A, E, Em, Am, C, G, and Dm with muting rules and 1-Minute Changes.',
    },
    durationMinutes: 18,
    sources: [SRC_JUSTIN, SRC_WIKI, SRC_OMT],
    practiceSchedule: [
      { task: { tr: 'Her akor için tel-tel netlik testi (arpej çekerek)', en: 'String-by-string clarity test per chord' }, minutes: 5 },
      { task: { tr: '1 Dakika Geçiş: D ↔ A ve E ↔ Am', en: '1-Min Changes: D ↔ A and E ↔ Am' }, minutes: 5 },
      { task: { tr: '1 Dakika Geçiş: Am ↔ C ve G ↔ C', en: '1-Min Changes: Am ↔ C and G ↔ C' }, minutes: 5 },
      { task: { tr: '2 akorlu şarkıda 4/4 eşlik', en: '2-chord song accompaniment' }, minutes: 5 },
    ],
    steps: [
      {
        id: 'oc-d-a',
        title: { tr: 'Aşama 1: D & A Majör (Ortak İşaret Parmağı)', en: 'Stage 1: D & A Major (Anchor Finger)' },
        body: {
          tr: 'JustinGuitar Grade 1 Modül 1’in temeli D ve A akorlarıdır çünkü yüzlerce şarkıyı hemen çalmanızı sağlar ve işaret parmağı (1) ikisinde de G telinde ortak rehber görevi görür.',
          en: 'D and A are the cornerstone first chords—they unlock dozens of songs immediately while sharing finger 1 on the G string as a pivot.',
        },
        sections: [
          {
            heading: { tr: 'D Majör (Sadece ince 4 tel: × × O 1 3 2)', en: 'D Major (Top 4 strings only)' },
            content: {
              tr: '• İşaret (1): G teli 2. perde (A notası)\n• Orta (2): ince E teli 2. perde (F# notası)\n• Yüzük (3): B teli 3. perde (D notası)\n• Kalın E ve A telleri (×) çalınmaz; taramayı 4. telden (D) başlatın.',
              en: '• Finger 1: G fret 2 (A)\n• Finger 2: high E fret 2 (F#)\n• Finger 3: B fret 3 (D)\n• Skip low E & A (×); strum from open D.',
            },
          },
          {
            heading: { tr: 'A Majör (5 tel: × O 1 2 3 O)', en: 'A Major (5 strings)' },
            content: {
              tr: '• İşaret (1): G teli 2. perde — dikkat: JustinGuitar orta boşluğu korumak için 1. parmağı D yerine G teline yerleştirmeyi önerir!\n• Orta (2): D teli 2. perde\n• Yüzük (3): B teli 2. perde. Kalın E teli susturulur (×).',
              en: '• Place fingers compactly across D, G, and B at fret 2 (or anchor finger 1 on G fret 2 so D↔A switches glide effortlessly). Mute low E (×).',
            },
          },
        ],
        theory: {
          formula: 'D: D–F#–A (1–3–5)  |  A: A–C#–E (1–3–5)',
          explanation: {
            tr: 'Her iki majör triad da altta Majör 3’lü (4 yarım ses), üstte Minör 3’lü (3 yarım ses) içerir.',
            en: 'Both major triads stack a major 3rd (4 semitones) under a minor 3rd (3 semitones).',
          },
        },
        oneMinuteChange: { chordA: 'D', chordB: 'A', targetChanges: 30 },
        chordId: 'D',
      },
      {
        id: 'oc-e-em',
        title: { tr: 'Aşama 2: E Majör & Em (Tek Parmaklık Dönüşüm)', en: 'Stage 2: E Major & Em (1-Finger Shift)' },
        body: {
          tr: 'Tüm 6 telin dolgunça tınladığı en güçlü açık akor çiftidir. Em’den E’ye geçerken yalnızca işaret parmağını G telinin 1. perdesine indirip kaldırırsınız.',
          en: 'Both chords ring all 6 strings open. The only difference is placing or lifting finger 1 on G fret 1.',
        },
        comparisonTable: {
          headers: [{ tr: 'Akor', en: 'Chord' }, { tr: 'Notalar (1–3–5)', en: 'Notes' }, { tr: '3. Derece', en: '3rd' }, { tr: 'Hissiyat', en: 'Mood' }],
          rows: [
            [{ tr: 'E Majör', en: 'E Major' }, { tr: 'E – G# – B', en: 'E – G# – B' }, { tr: 'G# (M3)', en: 'G# (M3)' }, { tr: 'Parlak, güçlü', en: 'Bright, heroic' }],
            [{ tr: 'Em (Minör)', en: 'Em (Minor)' }, { tr: 'E – G – B', en: 'E – G – B' }, { tr: 'G (m3)', en: 'G (m3)' }, { tr: 'Sıcak, hüzünlü', en: 'Warm, reflective' }],
          ],
        },
        oneMinuteChange: { chordA: 'E', chordB: 'Am', targetChanges: 30 },
        chordId: 'E',
      },
      {
        id: 'oc-am-c',
        title: { tr: 'Aşama 3: Am & C Majör (İki Ortak Parmak)', en: 'Stage 3: Am & C Major (Two Anchors)' },
        body: {
          tr: 'Am akorunda D-2 (2), G-2 (3), B-1 (1) basılır. C akoruna geçerken 1. (B-1) ve 2. (D-2) parmaklarınız KLAVYEDE SABİT KALIR; sadece 3. parmak G-2’den A-3’e zıplar.',
          en: 'Keep fingers 1 (B-1) and 2 (D-2) completely planted between Am and C; only finger 3 jumps from G-2 to A-3.',
        },
        checklist: [
          { tr: 'Am’de kalın E teli (×) susturuldu', en: 'Low E string muted on Am' },
          { tr: 'C’de ince E teli cızırtısız ve açık tınlıyor', en: 'High E rings clearly on C' },
          { tr: 'Am ↔ C geçişinde 1. ve 2. parmak kalkmıyor', en: 'Fingers 1 & 2 stay anchored during Am ↔ C' },
        ],
        oneMinuteChange: { chordA: 'Am', chordB: 'C', targetChanges: 30 },
        chordId: 'C',
      },
      {
        id: 'oc-g-dm',
        title: { tr: 'Aşama 4: G Majör & Dm (8’li Set Tamam)', en: 'Stage 4: G Major & Dm (Complete Set of 8)' },
        body: {
          tr: 'G majörde 3. perdedeki kalın ve ince E telleri iki oktavlık bir Sol (G) çerçevesi kurar. Dm (Re Minör) ise ince 4 telde üçgen bir şekil oluşturur (G-2, B-3, ince E-1).',
          en: 'G spans two octaves across the outer E strings; Dm forms a tight triangle on the top 4 strings (G-2, B-3, E-1).',
        },
        chordId: 'Dm',
      },
    ],
    quiz: [
      {
        question: { tr: 'Am ↔ C geçişinde hangi parmaklar klavyeden kalkmadan sabit kalır?', en: 'Which fingers stay anchored between Am and C?' },
        options: [
          { tr: 'İşaret (1) ve Orta (2) parmaklar', en: 'Index (1) and Middle (2)' },
          { tr: 'Yüzük (3) ve Serçe (4) parmaklar', en: 'Ring (3) and Pinky (4)' },
          { tr: 'Tüm parmaklar havaya kalkar', en: 'All fingers lift off' },
        ],
        correctIndex: 0,
        explanation: { tr: 'Her iki akorda da B-1 (1) ve D-2 (2) birebir aynı yerdedir.', en: 'Both chords share B-1 and D-2 identically.' },
      },
    ],
  },
  {
    id: 'chord-transitions',
    number: 3,
    level: 'beginner',
    title: { tr: 'Akor Geçişleri & Günlük 20 Dk Pratik Rutini', en: 'Chord Transitions & 20-Min Daily Routine' },
    summary: {
      tr: 'Open Music Theory işlevsel armonisi ve JustinGuitar’ın 20 dakikalık çalışma şablonuyla kesintisiz şarkı eşliğine geçin.',
      en: 'Combine functional harmony with a proven 20-minute daily practice plan for seamless song playing.',
    },
    durationMinutes: 12,
    sources: [SRC_JUSTIN, SRC_OMT],
    practiceSchedule: [
      { task: { tr: 'Akort + 1 dk parmak ısıtma', en: 'Tune + 1-min finger warmup' }, minutes: 2 },
      { task: { tr: '1 Dakika Geçiş: G ↔ C (30+)', en: '1-Min Changes: G ↔ C (30+)' }, minutes: 4 },
      { task: { tr: '1 Dakika Geçiş: C ↔ D (30+)', en: '1-Min Changes: C ↔ D (30+)' }, minutes: 4 },
      { task: { tr: 'I–V–vi–IV yürüyüşü (metronomlu)', en: 'I–V–vi–IV loop with metronome' }, minutes: 5 },
      { task: { tr: 'Sevdiğiniz 1 şarkıyla eşlik', en: 'Play along to 1 favorite song' }, minutes: 5 },
    ],
    steps: [
      {
        id: 'tr-1',
        title: { tr: '1 Dakika Geçiş Protokolü (G ↔ C)', en: '1-Minute Changes Protocol (G ↔ C)' },
        body: {
          tr: '60 saniyelik kronometreyi başlatın ve her TEMİZ geçişte +1 butonuna basın. Hızlı ama kirli çalmak kas hafızasını yanlış eğitir; "yavaş = akıcı, akıcı = hızlı".',
          en: 'Start the 60s timer and tap +1 only for CLEAN switches. Slow practice builds accurate muscle memory: slow is smooth, smooth is fast.',
        },
        oneMinuteChange: { chordA: 'G', chordB: 'C', targetChanges: 30 },
        chordId: 'G',
        demoProgression: ['G', 'C', 'G', 'C'],
        defaultBpm: 66,
      },
      {
        id: 'tr-2',
        title: { tr: 'İşlevsel Armoni: I – V – vi – IV', en: 'Functional Harmony: I – V – vi – IV' },
        body: {
          tr: 'Open Music Theory’de her akorun yürüyüşte bir görevi vardır: I (Tonik) = ev/istikrar, V (Dominant) = çözülmek isteyen gerilim, vi = duygusal göreceli minör, IV (Predominant) = hazırlık.',
          en: 'Every chord carries a role: I (Tonic) feels like home, V (Dominant) pulls strongly home, vi adds contrast, and IV prepares the turnaround.',
        },
        theory: {
          formula: 'I(C) → V(G) → vi(Am) → IV(F)',
          explanation: {
            tr: 'Bu 4 akor sırasını değiştirerek onlarca klasik pop ve rock yürüyüşü elde edebilirsiniz (ör. vi–IV–I–V).',
            en: 'Rotating the same four chords (e.g. vi–IV–I–V) creates dozens of hit progressions.',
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
        question: { tr: 'C – G – Am – F yürüyüşünde "ev / çözüm" hissini veren Tonik akor hangisidir?', en: 'Which chord acts as Tonic (home) in C – G – Am – F?' },
        options: [
          { tr: 'C (I)', en: 'C (I)' },
          { tr: 'G (V)', en: 'G (V)' },
          { tr: 'F (IV)', en: 'F (IV)' },
        ],
        correctIndex: 0,
        explanation: { tr: 'Do majör tonalitesinde I derecesi (C) merkez ve istikrar noktasıdır.', en: 'In C major, the I chord (C) is home base.' },
      },
    ],
  },
  {
    id: 'basic-rhythm',
    number: 4,
    level: 'beginner',
    title: { tr: 'Ritim, Ghost Strum & Ton Bölgeleri', en: 'Rhythm, Ghost Strum & Tone Zones' },
    summary: {
      tr: 'Berklee Guitar Handbook’tan Sul Tasto / Normale / Ponticello ton kontrolü ve 4/4 sağ el sarkaç tekniği.',
      en: 'Apply Berklee tone zones (Sul Tasto, Normale, Ponticello) with pendulum 4/4 strumming patterns.',
    },
    durationMinutes: 12,
    sources: [SRC_BERKLEE, SRC_JUSTIN],
    steps: [
      {
        id: 'rhy-1',
        title: { tr: '3 Sağ El Ton Bölgesi (Doğal EQ)', en: '3 Right-Hand Tone Zones' },
        body: {
          tr: 'Berklee eğitmeni Abigail Aronson Zocher, akustik gitarda ton kontrolünü klasik müzikteki 3 bölgeye ayırır. Elektro gitarda manyetik anahtarı ne yapıyorsa akustikte sağ elin pozisyonu aynı şeyi yapar.',
          en: 'Just like switching pickups on electric guitar, shifting your right hand across three zones sculpts warmth vs brightness acoustically.',
        },
        comparisonTable: {
          headers: [{ tr: 'Bölge', en: 'Zone' }, { tr: 'Konum', en: 'Position' }, { tr: 'Ses Karakteri', en: 'Sound' }],
          rows: [
            [{ tr: 'Sul Tasto', en: 'Sul Tasto' }, { tr: 'Klavyeye yakın', en: 'Over fretboard' }, { tr: 'Sıcak, tatlı, yuvarlak', en: 'Warm, sweet, round' }],
            [{ tr: 'Normale', en: 'Normale' }, { tr: 'Ses deliği kenarı', en: 'Soundhole edge' }, { tr: 'Dengeli, dolgun', en: 'Balanced daily tone' }],
            [{ tr: 'Ponticello', en: 'Ponticello' }, { tr: 'Köprüye yakın', en: 'Near bridge' }, { tr: 'Parlak, keskin, net', en: 'Bright, crisp, biting' }],
          ],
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
          tr: '1 – 2 – & – (3) – & – 4 – & ritminde 3. vuruşun aşağısında bileğiniz durmaz; havada hareket ederek zamanlamayı korur. Vuruş oklarını ve sesli metronomu birlikte kullanın.',
          en: 'On beat 3, your wrist continues downward through the air without contacting strings, keeping your internal pulse locked.',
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
          label: { tr: '72 BPM’de 4 tam ölçü kesintisiz çalın', en: 'Strum 4 straight bars at 72 BPM' },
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
        question: { tr: 'Daha parlak ve keskin (sharp) bir akustik ton için hangi bölgede çalınır?', en: 'Which right-hand zone produces the brightest, sharpest tone?' },
        options: [
          { tr: 'Ponticello (köprüye yakın)', en: 'Ponticello (near the bridge)' },
          { tr: 'Sul Tasto (klavyeye yakın)', en: 'Sul Tasto (near fretboard)' },
          { tr: 'Kafa arkasında', en: 'Behind headstock' },
        ],
        correctIndex: 0,
        explanation: { tr: 'Köprüye yakın titreşim daha fazla üst harmonik içerir ve net/parlak duyulur.', en: 'Plucking closer to the bridge excites stronger upper harmonics.' },
      },
    ],
  },
];
