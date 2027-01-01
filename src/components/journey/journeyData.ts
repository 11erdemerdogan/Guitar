export type JourneyMissionKind =
  | 'part-hunt'       // Click glowing/target 3D parts
  | 'string-tour'     // Click each of the 6 strings in order
  | 'pitch-climb'     // Click open -> fret 1 -> 2 -> 3 -> 5 on same string
  | 'clean-press'     // Learn left-hand finger numbers & hit clean target frets
  | 'mini-tune'       // Tune 3 slightly out-of-tune strings with big +/- buttons
  | 'melody'          // Follow glowing 3D lights to play a real melody
  | 'chord-build'     // Build a chord finger-by-finger on 3D, then strum
  | 'chord-switch'    // Switch cleanly between two chords
  | 'rhythm-strum'    // Interactive down/up beat lights
  | 'chord-quiz'      // Ear/visual quick quiz across learned chords
  | 'first-song';     // Live beat lights + play a chord progression

export interface MelodyNoteStep {
  stringIndex: number; // 0 = thickest low Mi (E), 5 = thinnest high Mi (E)
  fret: number;
  solfege: string;     // big label e.g. 'Do'
  letter: string;      // small hint e.g. 'C'
  finger?: number;
}

export interface JourneyMission {
  id: string;
  number: number;
  kind: JourneyMissionKind;
  xp: number;
  title: string;
  subtitle: string;
  instruction: string;
  friendlyTip: string;
  /** Target part IDs for part-hunt */
  parts?: Array<{ id: string; name: string; role: string }>;
  /** Melody notes or sequence steps */
  notes?: MelodyNoteStep[];
  /** Chord IDs for chord-build / switch / song */
  chordId?: string;
  chordLabel?: string; // e.g. 'Mim (Em)'
  /** Pair of chords for chord-switch missions */
  switchPair?: [
    { id: string; solfege: string; letter: string },
    { id: string; solfege: string; letter: string },
  ];
  /** Progression for first-song / rhythm-strum */
  songSequence?: Array<{ id: string; solfege: string; letter: string }>;
  /** Beat arrows for rhythm-strum */
  strumArrows?: Array<'↓' | '↑'>;
  /** Chords for quick chord-quiz */
  quizChords?: Array<{ id: string; solfege: string; letter: string }>;
}

export interface RoadmapChapter {
  number: number;
  title: string;
  subtitle: string;
  status: 'active' | 'coming-soon';
  missionsCount: number;
}

export const ROADMAP_CHAPTERS: RoadmapChapter[] = [
  {
    number: 1,
    title: 'Bölüm 1: İlk Dokunuş ve İlk Şarkın',
    subtitle: 'Gitarı tanı, telleri duy, ilk melodini ve ilk 2 akorlu şarkını çal.',
    status: 'active',
    missionsCount: 10,
  },
  {
    number: 2,
    title: 'Bölüm 2: İlk 5 Açık Akor & Ritim',
    subtitle: 'Do, Sol, Re, Lam, Mim akorları ve aşağı–yukarı vuruş kalıpları.',
    status: 'active',
    missionsCount: 8,
  },
  {
    number: 3,
    title: 'Bölüm 3: Gerçek Şarkılara Eşlik',
    subtitle: '4 akorlu popüler şarkılar, metronomla hızlanma ve akor geçiş oyunları.',
    status: 'active',
    missionsCount: 8,
  },
  {
    number: 4,
    title: 'Bölüm 4: Parmak Stili & Arpejler',
    subtitle: 'Pena olmadan tellerle sıcak ve duygusal melodiler örmek.',
    status: 'active',
    missionsCount: 7,
  },
  {
    number: 5,
    title: 'Bölüm 5: Bare & Rock Dünyası',
    subtitle: 'Fa ve Sim bare akorları, Elektro Gitara geçiş ve güçlü riffler.',
    status: 'active',
    missionsCount: 8,
  },
  {
    number: 6,
    title: 'Bölüm 6: Notaları Klavyede Özgürce Bul',
    subtitle: 'Tüm klavyede Do-Re-Mi haritası ve kulak geliştirme oyunları.',
    status: 'active',
    missionsCount: 7,
  },
  {
    number: 7,
    title: 'Bölüm 7: İlk Soloların & İfade',
    subtitle: '5 notalı kolay solo kalıbı, kaydırma (slide) ve titreşim (vibrato).',
    status: 'active',
    missionsCount: 8,
  },
  {
    number: 8,
    title: 'Bölüm 8: Kendi Müziğini Yap & Bas Gitar',
    subtitle: 'Kendi akor yürüyüşlerini kur, doğaçlama yap ve Bas gitara geç.',
    status: 'active',
    missionsCount: 8,
  },
];

export const CHAPTER_1_MISSIONS: JourneyMission[] = [
  {
    id: 'm1-parts',
    number: 1,
    kind: 'part-hunt',
    xp: 20,
    title: 'Gitarı Kucağına Al & Tanı',
    subtitle: '4 ana bölgeyi 3D gitarda bul',
    instruction:
      'Gitarı ilk kez eline alıyormuş gibi düşün! Önce 4 ana parçayı tek tek tıklayarak tanıyalım.',
    friendlyTip:
      'Gitarı sol ya da sağ bacağına rahatça yasla, omuzlarını gevşet ve sapı hafifçe yukarı kaldır.',
    parts: [
      { id: 'body', name: 'Gövde', role: 'Sesin büyüyüp yankılandığı boş ahşap kutu.' },
      { id: 'neck', name: 'Sap', role: 'Sol elinin tuttuğu uzun tahta kısım.' },
      { id: 'frets', name: 'Perde Çubukları', role: 'Notayı adım adım incelten metal çizgiler.' },
      { id: 'headstock', name: 'Kafa & Burgular', role: 'Telleri sıkıp gevşeterek sesi ayarlayan uç kısım.' },
    ],
  },
  {
    id: 'm2-strings',
    number: 2,
    kind: 'string-tour',
    xp: 20,
    title: '6 Teli Tek Tek Tanı',
    subtitle: 'En kalından en inceye tıkla',
    instruction:
      'En üstteki kalın tel en PES sesi, en alttaki ince tel en TİZ sesi verir. Sırayla 6 tele tıkla ve farkı duy!',
    friendlyTip:
      'Akılda tutmak için: Mi – La – Re – Sol – Si – Mi (kalından inceye).',
    notes: [
      { stringIndex: 0, fret: 0, solfege: 'Mi', letter: 'E' },
      { stringIndex: 1, fret: 0, solfege: 'La', letter: 'A' },
      { stringIndex: 2, fret: 0, solfege: 'Re', letter: 'D' },
      { stringIndex: 3, fret: 0, solfege: 'Sol', letter: 'G' },
      { stringIndex: 4, fret: 0, solfege: 'Si', letter: 'B' },
      { stringIndex: 5, fret: 0, solfege: 'Mi', letter: 'E' },
    ],
  },
  {
    id: 'm3-pitch',
    number: 3,
    kind: 'pitch-climb',
    xp: 25,
    title: 'Boşluklara Basınca Ne Olur?',
    subtitle: 'Sesin nasıl inceldiğini hisset',
    instruction:
      'Aynı telde gövdeye doğru ilerledikçe tel kısalır ve ses adım adım incelir. Parlayan ışıklara sırayla tıkla!',
    friendlyTip:
      'Her bir boşluk (perde) sesi tam bir minik adım yukarı taşır.',
    notes: [
      { stringIndex: 5, fret: 0, solfege: 'Mi', letter: 'E' },
      { stringIndex: 5, fret: 1, solfege: 'Fa', letter: 'F' },
      { stringIndex: 5, fret: 3, solfege: 'Sol', letter: 'G' },
      { stringIndex: 5, fret: 5, solfege: 'La', letter: 'A' },
    ],
  },
  {
    id: 'm4-clean-press',
    number: 4,
    kind: 'clean-press',
    xp: 25,
    title: 'İlk Doğru Basış (Cızırtısız!)',
    subtitle: 'Parmak numaralarını öğren',
    instruction:
      'Sol el parmaklarını 1-2-3-4 diye sayarız (1 = İşaret, 2 = Orta, 3 = Yüzük, 4 = Serçe). Parlayan 3 noktayı temizce çal!',
    friendlyTip:
      'Gerçek gitarda cızırtı olmaması için parmağını boşluğun tam ortasına değil, sağdaki metal çubuğun hemen yanına dik bas.',
    notes: [
      { stringIndex: 4, fret: 1, solfege: 'Do', letter: 'C', finger: 1 },
      { stringIndex: 4, fret: 3, solfege: 'Re', letter: 'D', finger: 3 },
      { stringIndex: 5, fret: 0, solfege: 'Mi', letter: 'E' },
    ],
  },
  {
    id: 'm5-tune',
    number: 5,
    kind: 'mini-tune',
    xp: 30,
    title: 'Gitarı Kendin Akort Et!',
    subtitle: '3 bozuk teli yeşil ışığa getir',
    instruction:
      'Sesi biraz kaymış 3 tel var. Önce "Sesi Duy"a bas, sonra Gevşet / Sık tuşlarıyla tam yeşile getir!',
    friendlyTip:
      'Gerçek gitarda da önce gevşetip sonra yavaşça sıkarak doğru sese gelirsen akort daha uzun dayanır.',
  },
  {
    id: 'm6-doremi',
    number: 6,
    kind: 'melody',
    xp: 30,
    title: 'İlk Notan: Do – Re – Mi!',
    subtitle: 'Işıkları takip edip çal',
    instruction:
      'Şimdi ilk gerçek nota dizini çalıyorsun! 3D gitarda yanan ışıkları tek tek takip et.',
    friendlyTip:
      'Acele etme — her notanın sesini biraz dinle ki kulağın Do–Re–Mi’ye alışsın.',
    notes: [
      { stringIndex: 4, fret: 1, solfege: 'Do', letter: 'C', finger: 1 },
      { stringIndex: 4, fret: 3, solfege: 'Re', letter: 'D', finger: 3 },
      { stringIndex: 5, fret: 0, solfege: 'Mi', letter: 'E' },
      { stringIndex: 4, fret: 3, solfege: 'Re', letter: 'D', finger: 3 },
      { stringIndex: 4, fret: 1, solfege: 'Do', letter: 'C', finger: 1 },
    ],
  },
  {
    id: 'm7-melody',
    number: 7,
    kind: 'melody',
    xp: 40,
    title: 'İlk Melodin: Neşeli Şarkı!',
    subtitle: '8 notalık gerçek bir melodi',
    instruction:
      'Tebrikler! Artık herkesin bildiği o neşeli melodiyi çalmaya hazırsın. Sadece parlayan ışıkları sırayla takip et!',
    friendlyTip:
      'Bütün notalar en alttaki ince telde (Mi) ve yanındaki Si telinde — elin neredeyse hiç yorulmayacak!',
    notes: [
      { stringIndex: 5, fret: 0, solfege: 'Mi', letter: 'E' },
      { stringIndex: 5, fret: 0, solfege: 'Mi', letter: 'E' },
      { stringIndex: 5, fret: 1, solfege: 'Fa', letter: 'F', finger: 1 },
      { stringIndex: 5, fret: 3, solfege: 'Sol', letter: 'G', finger: 3 },
      { stringIndex: 5, fret: 3, solfege: 'Sol', letter: 'G', finger: 3 },
      { stringIndex: 5, fret: 1, solfege: 'Fa', letter: 'F', finger: 1 },
      { stringIndex: 5, fret: 0, solfege: 'Mi', letter: 'E' },
      { stringIndex: 4, fret: 3, solfege: 'Re', letter: 'D', finger: 3 },
    ],
  },
  {
    id: 'm8-chord-em',
    number: 8,
    kind: 'chord-build',
    xp: 35,
    title: 'İlk Akorun: Mim (Em)',
    subtitle: 'Sadece 2 parmakla gerçek akor!',
    instruction:
      'Akor = birden fazla telin aynı anda güzelce tınlaması. Önce 2 parlayan noktaya tıkla, sonra tüm telleri tara!',
    friendlyTip:
      'Mim (Em) gitar dünyasının en kolay ve en havalı başlangıç akorudur — diğer 4 tel tamamen boştur!',
    chordId: 'Em',
    chordLabel: 'Mim (Em)',
    notes: [
      { stringIndex: 1, fret: 2, solfege: 'Si', letter: 'B', finger: 2 },
      { stringIndex: 2, fret: 2, solfege: 'Mi', letter: 'E', finger: 3 },
    ],
  },
  {
    id: 'm9-chord-am',
    number: 9,
    kind: 'chord-build',
    xp: 35,
    title: 'İkinci Akorun: Lam (Am)',
    subtitle: 'Bir parmak daha ekle!',
    instruction:
      'Mim şeklini bir alt tele indirip işaret parmağını (1) ekliyoruz. 3 parlayan noktayı bul ve tüm telleri tara!',
    friendlyTip:
      'Dikkat et: İki parmağın zaten birlikte hareket ediyor — bu çok işine yarayacak.',
    chordId: 'Am',
    chordLabel: 'Lam (Am)',
    notes: [
      { stringIndex: 2, fret: 2, solfege: 'Mi', letter: 'E', finger: 2 },
      { stringIndex: 3, fret: 2, solfege: 'La', letter: 'A', finger: 3 },
      { stringIndex: 4, fret: 1, solfege: 'Do', letter: 'C', finger: 1 },
    ],
  },
  {
    id: 'm10-first-song',
    number: 10,
    kind: 'first-song',
    xp: 60,
    title: 'İlk Mini Şarkın: Mim → Lam!',
    subtitle: 'Ritimle çal & Bölüm 1’i bitir',
    instruction:
      'Artık gerçek bir şarkı çalıyorsun! "Şarkıyı Başlat"a bas ve yanan 1–2–3–4 vuruşlarıyla Mim ve Lam arasında geçiş yap.',
    friendlyTip:
      'Bitirdiğinde Bölüm 1 Yıldızlarını ve gitar yolculuğunun ilk rozetini kazanacaksın!',
    chordId: 'Em',
    chordLabel: 'Mim → Lam → Mim → Lam',
    songSequence: [
      { id: 'Em', solfege: 'Mim', letter: 'Em' },
      { id: 'Am', solfege: 'Lam', letter: 'Am' },
      { id: 'Em', solfege: 'Mim', letter: 'Em' },
      { id: 'Am', solfege: 'Lam', letter: 'Am' },
    ],
  },
];

export const CHAPTER_2_MISSIONS: JourneyMission[] = [
  {
    id: 'c2-m1-do',
    number: 1,
    kind: 'chord-build',
    xp: 35,
    title: 'Do Majör (C)',
    subtitle: 'Üçüncü temel akorun!',
    instruction:
      'Do akoru neredeyse tüm pop şarkılarının kalbidir. Parlayan 3 noktayı 3D gitarda sırayla bul ve tüm telleri tara!',
    friendlyTip:
      'Lam (Am) akorunu zaten biliyorsun: sadece yüzük parmağını (3) bir üst telin 3. boşluğuna taşıdın!',
    chordId: 'C',
    chordLabel: 'Do (C)',
    notes: [
      { stringIndex: 4, fret: 1, solfege: 'Do', letter: 'C', finger: 1 },
      { stringIndex: 2, fret: 2, solfege: 'Mi', letter: 'E', finger: 2 },
      { stringIndex: 1, fret: 3, solfege: 'Do', letter: 'C', finger: 3 },
    ],
  },
  {
    id: 'c2-m2-sol',
    number: 2,
    kind: 'chord-build',
    xp: 35,
    title: 'Sol Majör (G)',
    subtitle: 'En güçlü ve parlak açık akor',
    instruction:
      'Sol akoru 6 telin tamamıyla çok geniş ve mutlu tınlar. Parlayan 3 noktaya tıkla ve ardından tara!',
    friendlyTip:
      'Parmaklarını hafifçe kıvırırsan ortadaki boş teller cızırdamadan ışıldar.',
    chordId: 'G',
    chordLabel: 'Sol (G)',
    notes: [
      { stringIndex: 1, fret: 2, solfege: 'Si', letter: 'B', finger: 1 },
      { stringIndex: 0, fret: 3, solfege: 'Sol', letter: 'G', finger: 2 },
      { stringIndex: 5, fret: 3, solfege: 'Sol', letter: 'G', finger: 3 },
    ],
  },
  {
    id: 'c2-m3-re',
    number: 3,
    kind: 'chord-build',
    xp: 35,
    title: 'Re Majör (D)',
    subtitle: 'İnce 4 telde minik üçgen',
    instruction:
      'Re akoru sadece en alttaki 4 telde çalınır ve minik bir üçgen oluşturur. 3 parlayan noktayı bul ve tara!',
    friendlyTip:
      'Üstteki en kalın 2 tele vurmadan sadece ince 4 teli taramak Re akorunu tertemiz duyurur.',
    chordId: 'D',
    chordLabel: 'Re (D)',
    notes: [
      { stringIndex: 3, fret: 2, solfege: 'La', letter: 'A', finger: 1 },
      { stringIndex: 5, fret: 2, solfege: 'Fa#', letter: 'F#', finger: 2 },
      { stringIndex: 4, fret: 3, solfege: 'Re', letter: 'D', finger: 3 },
    ],
  },
  {
    id: 'c2-m4-switch',
    number: 4,
    kind: 'chord-switch',
    xp: 40,
    title: 'Geçiş Oyunu: Do ↔ Sol',
    subtitle: 'İki akor arasında hızlan!',
    instruction:
      'Sırayla Do (C) ve Sol (G) butonlarına basarak 3D gitarda şekil değişimini gör ve 6 kez geçiş yap.',
    friendlyTip:
      'Önce yavaş ve temiz geç — birkaç gün içinde ellerin kendiliğinden yerini bulur.',
    switchPair: [
      { id: 'C', solfege: 'Do', letter: 'C' },
      { id: 'G', solfege: 'Sol', letter: 'G' },
    ],
  },
  {
    id: 'c2-m5-rhythm-down',
    number: 5,
    kind: 'rhythm-strum',
    xp: 35,
    title: 'Ritim 1: Dört Eşit Aşağı Vuruş',
    subtitle: '1 – 2 – 3 – 4 nabzını yakala',
    instruction:
      'Sağ elini bir saat sarkacı gibi hep aynı hızda aşağı indir: ↓  ↓  ↓  ↓. Başlat’a basıp yanan okları takip et!',
    friendlyTip:
      'İçinden "bir – iki – üç – dört" diye saymak ritmi anında oturtur.',
    chordId: 'G',
    strumArrows: ['↓', '↓', '↓', '↓'],
    songSequence: [
      { id: 'G', solfege: 'Sol', letter: 'G' },
      { id: 'G', solfege: 'Sol', letter: 'G' },
      { id: 'C', solfege: 'Do', letter: 'C' },
      { id: 'C', solfege: 'Do', letter: 'C' },
    ],
  },
  {
    id: 'c2-m6-rhythm-up',
    number: 6,
    kind: 'rhythm-strum',
    xp: 40,
    title: 'Ritim 2: İlk Yukarı Vuruşun!',
    subtitle: '↓  ↓  ↑  ↓  ↑ ile canlan!',
    instruction:
      'Yukarı vuruş şarkıya enerji ve hareket katar! Bileğini hiç kasmadan okları takip edip ritmi başlat.',
    friendlyTip:
      'Yukarı çıkarken bütün tellere değil, sadece en alttaki 2–3 ince tele hafifçe değmen yeterli.',
    chordId: 'C',
    strumArrows: ['↓', '↓', '↑', '↓', '↑'],
    songSequence: [
      { id: 'C', solfege: 'Do', letter: 'C' },
      { id: 'G', solfege: 'Sol', letter: 'G' },
      { id: 'Em', solfege: 'Mim', letter: 'Em' },
      { id: 'D', solfege: 'Re', letter: 'D' },
    ],
  },
  {
    id: 'c2-m7-big-song',
    number: 7,
    kind: 'first-song',
    xp: 55,
    title: '4 Akorlu Büyük Şarkı!',
    subtitle: 'Sol → Re → Mim → Do',
    instruction:
      'Dünyanın en çok sevilen 4 akor yürüyüşünü çalıyorsun! "Şarkıyı Başlat"a bas ve canlı vuruş ışıklarıyla eşlik et.',
    friendlyTip:
      'Bu 4 akorla onlarca popüler şarkıyı tek başına çalabilirsin — harika gidiyorsun!',
    chordId: 'G',
    chordLabel: 'Sol → Re → Mim → Do',
    songSequence: [
      { id: 'G', solfege: 'Sol', letter: 'G' },
      { id: 'D', solfege: 'Re', letter: 'D' },
      { id: 'Em', solfege: 'Mim', letter: 'Em' },
      { id: 'C', solfege: 'Do', letter: 'C' },
    ],
  },
  {
    id: 'c2-m8-quiz',
    number: 8,
    kind: 'chord-quiz',
    xp: 60,
    title: 'Bölüm 2 Finali: Akoru Tanı!',
    subtitle: 'Öğrendiğin 5 akoru test et',
    instruction:
      '3D gitarda parlayan akoru (veya sesini) incele ve doğru ismi seç. 3 soruyu bilince Bölüm 2 yıldızlarını kazanırsın!',
    friendlyTip:
      'Emin değilsen "Sesi Tekrar Çal"a bas — kulağın neşeli (majör) mi duygusal (minör) mı olduğunu hemen hisseder!',
    quizChords: [
      { id: 'C', solfege: 'Do', letter: 'C' },
      { id: 'G', solfege: 'Sol', letter: 'G' },
      { id: 'D', solfege: 'Re', letter: 'D' },
      { id: 'Em', solfege: 'Mim', letter: 'Em' },
      { id: 'Am', solfege: 'Lam', letter: 'Am' },
    ],
  },
];

export const CHAPTER_3_MISSIONS: JourneyMission[] = [
  {
    id: 'c3-m1-la',
    number: 1,
    kind: 'chord-build',
    xp: 35,
    title: 'La Majör (A)',
    subtitle: 'Üç parmak yan yana!',
    instruction:
      'La akorunda üç parmak da 2. boşlukta yan yana oturur. Parlayan 3 noktayı 3D gitarda bul ve tüm telleri tara!',
    friendlyTip:
      'En üstteki kalın Mi teline vurmadan 5 tel tararsan La sesi çok temiz ve dolgun çıkar.',
    chordId: 'A',
    chordLabel: 'La (A)',
    notes: [
      { stringIndex: 2, fret: 2, solfege: 'Mi', letter: 'E', finger: 1 },
      { stringIndex: 3, fret: 2, solfege: 'La', letter: 'A', finger: 2 },
      { stringIndex: 4, fret: 2, solfege: 'Do#', letter: 'C#', finger: 3 },
    ],
  },
  {
    id: 'c3-m2-mi',
    number: 2,
    kind: 'chord-build',
    xp: 35,
    title: 'Mi Majör (E)',
    subtitle: 'Mim akoruna 1 parmak ekle!',
    instruction:
      'Zaten bildiğin Mim (Em) akoruna sadece işaret parmağını (1) ekleyince güçlü ve parlak Mi (E) akorunu elde edersin!',
    friendlyTip:
      '6 telin tamamı tınlar — bileğini rahat bırakıp güvenle tara!',
    chordId: 'E',
    chordLabel: 'Mi (E)',
    notes: [
      { stringIndex: 3, fret: 1, solfege: 'Sol#', letter: 'G#', finger: 1 },
      { stringIndex: 1, fret: 2, solfege: 'Si', letter: 'B', finger: 2 },
      { stringIndex: 2, fret: 2, solfege: 'Mi', letter: 'E', finger: 3 },
    ],
  },
  {
    id: 'c3-m3-rem',
    number: 3,
    kind: 'chord-build',
    xp: 35,
    title: 'Re Minör (Dm)',
    subtitle: 'Sıcak ve duygusal üçgen',
    instruction:
      'Re minör en alttaki 4 telde kurulur ve şarkılara çok güzel bir duygusal derinlik katar. 3 parlayan noktayı bul ve tara!',
    friendlyTip:
      'Üstteki kalın 2 teli atla — sadece ince 4 teli taraman yeterli.',
    chordId: 'Dm',
    chordLabel: 'Rem (Dm)',
    notes: [
      { stringIndex: 5, fret: 1, solfege: 'Fa', letter: 'F', finger: 1 },
      { stringIndex: 3, fret: 2, solfege: 'La', letter: 'A', finger: 2 },
      { stringIndex: 4, fret: 3, solfege: 'Re', letter: 'D', finger: 3 },
    ],
  },
  {
    id: 'c3-m4-switch-da',
    number: 4,
    kind: 'chord-switch',
    xp: 40,
    title: 'Geçiş Oyunu: Re ↔ La',
    subtitle: 'Aynı el hareketiyle hızlan!',
    instruction:
      'Re (D) ve La (A) arasında 6 temiz geçiş yap. Her dokunuşta 3D gitardaki şekil değişimini gözünle takip et!',
    friendlyTip:
      'İki akorda da işaret parmağın 2. boşlukta kalıyor — bu senin gizli kısayolun.',
    switchPair: [
      { id: 'D', solfege: 'Re', letter: 'D' },
      { id: 'A', solfege: 'La', letter: 'A' },
    ],
  },
  {
    id: 'c3-m5-emotional-song',
    number: 5,
    kind: 'rhythm-strum',
    xp: 45,
    title: 'Duygusal Şarkı Eşliği',
    subtitle: 'Lam → Re → Sol → Do',
    instruction:
      'Yavaş ve sıcak bir şarkı yürüyüşü! Başlat’a basıp aşağı–yukarı vuruş oklarıyla eşlik et.',
    friendlyTip:
      'Her akorun ilk vuruşunu (1) biraz daha güçlü çalarsan şarkı anında canlılaşır.',
    chordId: 'Am',
    strumArrows: ['↓', '↓', '↑', '↓', '↑'],
    songSequence: [
      { id: 'Am', solfege: 'Lam', letter: 'Am' },
      { id: 'D', solfege: 'Re', letter: 'D' },
      { id: 'G', solfege: 'Sol', letter: 'G' },
      { id: 'C', solfege: 'Do', letter: 'C' },
    ],
  },
  {
    id: 'c3-m6-campfire-strum',
    number: 6,
    kind: 'rhythm-strum',
    xp: 50,
    title: 'Kamp Ateşi Ritmi!',
    subtitle: '↓ ↓ ↑ ↑ ↓ ↑ kalıbı',
    instruction:
      'Gitaristlerin en çok kullandığı efsane ritim! Başlat’a bas ve 6 vuruşluk dalga hareketini dinleyip takip et.',
    friendlyTip:
      'Yukarı vuruşlarda bileğini gevşek tut ve sadece en alttaki ince tellere hafifçe dokun.',
    chordId: 'G',
    strumArrows: ['↓', '↓', '↑', '↑', '↓', '↑'],
    songSequence: [
      { id: 'G', solfege: 'Sol', letter: 'G' },
      { id: 'Em', solfege: 'Mim', letter: 'Em' },
      { id: 'C', solfege: 'Do', letter: 'C' },
      { id: 'D', solfege: 'Re', letter: 'D' },
    ],
  },
  {
    id: 'c3-m7-pop-marathon',
    number: 7,
    kind: 'first-song',
    xp: 55,
    title: 'Pop Maratonu: Do → Sol → Lam → Mim',
    subtitle: '4 akoru kesintisiz çal!',
    instruction:
      'Artık gerçek bir gitarist gibi 4 akorlu şarkı çalıyorsun! Vuruş ışıklarını takip edip sonuna kadar git.',
    friendlyTip:
      'Geçişlerde bir anlık duraklaman çok normal — sağ elin ritmi tutmaya devam etsin.',
    chordId: 'C',
    chordLabel: 'Do → Sol → Lam → Mim',
    songSequence: [
      { id: 'C', solfege: 'Do', letter: 'C' },
      { id: 'G', solfege: 'Sol', letter: 'G' },
      { id: 'Am', solfege: 'Lam', letter: 'Am' },
      { id: 'Em', solfege: 'Mim', letter: 'Em' },
    ],
  },
  {
    id: 'c3-m8-quiz',
    number: 8,
    kind: 'chord-quiz',
    xp: 65,
    title: 'Bölüm 3 Finali: Şarkı Akorlarını Tanı!',
    subtitle: 'Yeni öğrendiğin akorları test et',
    instruction:
      'Çalınan ve 3D gitarda görünen akoru doğru tahmin et. Bölüm 3’ü tamamla ve bir sonraki bölüme hazırlan!',
    friendlyTip:
      'Majör akorlar parlak ve mutlu, minör akorlar (Mim, Lam, Rem) daha sıcak ve duygusal duyulur.',
    quizChords: [
      { id: 'A', solfege: 'La', letter: 'A' },
      { id: 'E', solfege: 'Mi', letter: 'E' },
      { id: 'Dm', solfege: 'Rem', letter: 'Dm' },
      { id: 'C', solfege: 'Do', letter: 'C' },
      { id: 'G', solfege: 'Sol', letter: 'G' },
      { id: 'Am', solfege: 'Lam', letter: 'Am' },
    ],
  },
];

export const CHAPTER_4_MISSIONS: JourneyMission[] = [
  {
    id: 'c4-m1-fingers',
    number: 1,
    kind: 'string-tour',
    xp: 30,
    title: 'Sağ El Parmaklarını Tanı',
    subtitle: 'Başparmak + 3 parmak görevi',
    instruction:
      'Pena olmadan çalarken başparmağın üstteki kalın telleri, diğer 3 parmağın (işaret, orta, yüzük) alttaki ince 3 teli yönetir. Parlayan 4 tele dokun!',
    friendlyTip:
      'Her parmağın kendi teli olduğunu düşünürsen elin hiç karışmadan akıcı çalar.',
    notes: [
      { stringIndex: 0, fret: 0, solfege: 'Mi', letter: 'E' },
      { stringIndex: 3, fret: 0, solfege: 'Sol', letter: 'G' },
      { stringIndex: 4, fret: 0, solfege: 'Si', letter: 'B' },
      { stringIndex: 5, fret: 0, solfege: 'Mi', letter: 'E' },
    ],
  },
  {
    id: 'c4-m2-em-arp',
    number: 2,
    kind: 'melody',
    xp: 35,
    title: 'İlk Arpej Dalgası (Mim)',
    subtitle: 'Tellerle yumuşak bir dalga',
    instruction:
      'Arpej = telleri aynı anda değil, sırayla çekerek müzik örmek. Parlayan ışıkları takip edip ilk dalganı oluştur!',
    friendlyTip:
      'Önce "Melodiyi Önce Dinle" tuşuna basıp akışı kulağına alabilirsin.',
    notes: [
      { stringIndex: 0, fret: 0, solfege: 'Mi', letter: 'E' },
      { stringIndex: 3, fret: 0, solfege: 'Sol', letter: 'G' },
      { stringIndex: 4, fret: 0, solfege: 'Si', letter: 'B' },
      { stringIndex: 5, fret: 0, solfege: 'Mi', letter: 'E' },
      { stringIndex: 4, fret: 0, solfege: 'Si', letter: 'B' },
      { stringIndex: 3, fret: 0, solfege: 'Sol', letter: 'G' },
    ],
  },
  {
    id: 'c4-m3-am-arp',
    number: 3,
    kind: 'melody',
    xp: 40,
    title: 'Sıcak Lam (Am) Arpeji',
    subtitle: 'Duygusal ve akıcı parmak yürüyüşü',
    instruction:
      'Bu kez kalın La telinden başlayıp ince tellere kadar çıkıp geri iniyoruz. Işıkları tek tek takip et!',
    friendlyTip:
      'Tüm notaların ses seviyelerini birbirine yakın tutmaya çalış — ne çok sert ne çok kısık.',
    notes: [
      { stringIndex: 1, fret: 0, solfege: 'La', letter: 'A' },
      { stringIndex: 2, fret: 2, solfege: 'Mi', letter: 'E' },
      { stringIndex: 3, fret: 2, solfege: 'La', letter: 'A' },
      { stringIndex: 4, fret: 1, solfege: 'Do', letter: 'C' },
      { stringIndex: 3, fret: 2, solfege: 'La', letter: 'A' },
      { stringIndex: 2, fret: 2, solfege: 'Mi', letter: 'E' },
    ],
  },
  {
    id: 'c4-m4-c-arp',
    number: 4,
    kind: 'melody',
    xp: 40,
    title: 'Do (C) İçten Dışa Arpej',
    subtitle: 'Pop baladların klasik sesi',
    instruction:
      'Başparmağın A telinin 3. boşluğundaki Do notasıyla başlar ve diğer parmaklarla parlak bir döngü kurar.',
    friendlyTip:
      'Acele etme; düzenli bir saat gibi sakin ve yumuşak ilerle.',
    notes: [
      { stringIndex: 1, fret: 3, solfege: 'Do', letter: 'C' },
      { stringIndex: 2, fret: 2, solfege: 'Mi', letter: 'E' },
      { stringIndex: 3, fret: 0, solfege: 'Sol', letter: 'G' },
      { stringIndex: 4, fret: 1, solfege: 'Do', letter: 'C' },
      { stringIndex: 5, fret: 0, solfege: 'Mi', letter: 'E' },
      { stringIndex: 4, fret: 1, solfege: 'Do', letter: 'C' },
    ],
  },
  {
    id: 'c4-m5-d-arp',
    number: 5,
    kind: 'melody',
    xp: 40,
    title: 'Re (D) Kristal 4 Tel Arpeji',
    subtitle: 'Parlak ve temiz yüksek sesler',
    instruction:
      'Sadece en alttaki 4 telde çalan bu arpej şarkı girişlerinde harika duyulur. Parlayan 6 notayı çal!',
    friendlyTip:
      'Klasik gitarda naylon tellerin sıcaklığı bu arpejde özellikle çok güzel ortaya çıkar.',
    notes: [
      { stringIndex: 2, fret: 0, solfege: 'Re', letter: 'D' },
      { stringIndex: 3, fret: 2, solfege: 'La', letter: 'A' },
      { stringIndex: 4, fret: 3, solfege: 'Re', letter: 'D' },
      { stringIndex: 5, fret: 2, solfege: 'Fa#', letter: 'F#' },
      { stringIndex: 4, fret: 3, solfege: 'Re', letter: 'D' },
      { stringIndex: 3, fret: 2, solfege: 'La', letter: 'A' },
    ],
  },
  {
    id: 'c4-m6-ballad',
    number: 6,
    kind: 'first-song',
    xp: 55,
    title: 'Duygusal Balad: Mim → Do → Sol → Re',
    subtitle: 'Canlı akışla eşlik et!',
    instruction:
      'Bu 4 akor sırasıyla çalındığında hemen sinematik ve duygusal bir hava yaratır. Şarkıyı başlat ve takip et!',
    friendlyTip:
      'Bu bölümün sonunda istersen Elektro Gitara geçip aynı şarkının farklı ruhunu da duyabilirsin.',
    chordId: 'Em',
    chordLabel: 'Mim → Do → Sol → Re',
    songSequence: [
      { id: 'Em', solfege: 'Mim', letter: 'Em' },
      { id: 'C', solfege: 'Do', letter: 'C' },
      { id: 'G', solfege: 'Sol', letter: 'G' },
      { id: 'D', solfege: 'Re', letter: 'D' },
    ],
  },
  {
    id: 'c4-m7-quiz',
    number: 7,
    kind: 'chord-quiz',
    xp: 60,
    title: 'Bölüm 4 Finali: Sesinden Tanı!',
    subtitle: 'Kulağını güçlendir',
    instruction:
      'Çalınan akoru sadece dinleyerek ve 3D şekline bakarak doğru tahmin et!',
    friendlyTip:
      'Arpej ve baladlar kulağını çok hızlandırır — güvenerek seç.',
    quizChords: [
      { id: 'Em', solfege: 'Mim', letter: 'Em' },
      { id: 'Am', solfege: 'Lam', letter: 'Am' },
      { id: 'C', solfege: 'Do', letter: 'C' },
      { id: 'D', solfege: 'Re', letter: 'D' },
      { id: 'G', solfege: 'Sol', letter: 'G' },
    ],
  },
];

export const CHAPTER_5_MISSIONS: JourneyMission[] = [
  {
    id: 'c5-m1-e5',
    number: 1,
    kind: 'chord-build',
    xp: 35,
    title: 'İlk Rock Akorun: Mi5 (E5)',
    subtitle: 'Sadece 2 tel ile dev gibi ses!',
    instruction:
      'Rock müziğin en güçlü sırrı! Sadece en üstteki kalın tellerden 2 noktaya bas ve elektro gitarda güçlü "power chord" sesini duy!',
    friendlyTip:
      'İnce telleri çalmana gerek yok; sadece üstteki 3 telin gürlemesi yeterli.',
    chordId: 'E5',
    chordLabel: 'Mi5 (E5)',
    notes: [
      { stringIndex: 1, fret: 2, solfege: 'Si', letter: 'B', finger: 1 },
      { stringIndex: 2, fret: 2, solfege: 'Mi', letter: 'E', finger: 2 },
    ],
  },
  {
    id: 'c5-m2-a5',
    number: 2,
    kind: 'chord-build',
    xp: 35,
    title: 'La5 (A5) Power Chord',
    subtitle: 'Aynı şekil, bir tel aşağı!',
    instruction:
      'Mi5 şeklini sadece bir tel aşağı indirerek La5 elde edersin. Parlayan 2 noktayı bul ve tara!',
    friendlyTip:
      'Power chord şekli sabit bir blok gibidir; nereye taşırsan aynı rock gücünü verir.',
    chordId: 'A5',
    chordLabel: 'La5 (A5)',
    notes: [
      { stringIndex: 2, fret: 2, solfege: 'Mi', letter: 'E', finger: 1 },
      { stringIndex: 3, fret: 2, solfege: 'La', letter: 'A', finger: 2 },
    ],
  },
  {
    id: 'c5-m3-g5',
    number: 3,
    kind: 'chord-build',
    xp: 40,
    title: 'Hareketli Rock Şekli: Sol5 (G5)',
    subtitle: 'Aynı şekli 3. boşluğa kaydır!',
    instruction:
      'İşaret parmağını 3. boşluğa (kalın telde Sol), diğer iki parmağını 5. boşluğa koy. Tüm rock riffleri böyle doğar!',
    friendlyTip:
      'Artık aynı şekli 1., 3., 5., 7. boşluklara taşıyıp kendi rock riffini bile yapabilirsin.',
    chordId: 'G5',
    chordLabel: 'Sol5 (G5)',
    notes: [
      { stringIndex: 0, fret: 3, solfege: 'Sol', letter: 'G', finger: 1 },
      { stringIndex: 1, fret: 5, solfege: 'Re', letter: 'D', finger: 3 },
      { stringIndex: 2, fret: 5, solfege: 'Sol', letter: 'G', finger: 4 },
    ],
  },
  {
    id: 'c5-m4-switch-e5-g5',
    number: 4,
    kind: 'chord-switch',
    xp: 40,
    title: 'Rock Geçişi: Mi5 ↔ Sol5',
    subtitle: 'Güçlü riffler için hızlan!',
    instruction:
      'Mi5 ve Sol5 arasında 6 kez ritmik geçiş yap ve elektro gitarın enerjisini hisset.',
    friendlyTip:
      'Sert basmak yerine rahat ve kararlı vur — net ses gevşek bilekten gelir.',
    switchPair: [
      { id: 'E5', solfege: 'Mi5', letter: 'E5' },
      { id: 'G5', solfege: 'Sol5', letter: 'G5' },
    ],
  },
  {
    id: 'c5-m5-fa-barre',
    number: 5,
    kind: 'chord-build',
    xp: 45,
    title: 'İlk Bare Akorun: Fa (F)',
    subtitle: 'İşaret parmağınla tüm 1. boşluk',
    instruction:
      'Fa akoru yeni başlayanların en büyük başarısıdır! İşaret parmağını 1. boşluğa hafifçe yan yatır ve parlayan noktaları tek tek bul.',
    friendlyTip:
      'Zorlanırsan ilk başta parmağınla sapı aşırı sıkma; kolunun ağırlığı sana yardım eder.',
    chordId: 'F',
    chordLabel: 'Fa (F)',
    notes: [
      { stringIndex: 0, fret: 1, solfege: 'Fa', letter: 'F', finger: 1 },
      { stringIndex: 3, fret: 2, solfege: 'La', letter: 'A', finger: 2 },
      { stringIndex: 1, fret: 3, solfege: 'Do', letter: 'C', finger: 3 },
      { stringIndex: 2, fret: 3, solfege: 'Fa', letter: 'F', finger: 4 },
    ],
  },
  {
    id: 'c5-m6-sim-barre',
    number: 6,
    kind: 'chord-build',
    xp: 45,
    title: 'İkinci Bare Akor: Sim (Bm)',
    subtitle: 'Duygusal ve güçlü rock tınısı',
    instruction:
      'Lam şeklinin 2 boşluk ileri kaydırılmış hali! Parlayan noktaları 3D gitarda tek tek bulup tara.',
    friendlyTip:
      'Bu bare şeklini öğrendiğinde artık neredeyse tüm şarkılar sana açılıyor!',
    chordId: 'Bm',
    chordLabel: 'Sim (Bm)',
    notes: [
      { stringIndex: 1, fret: 2, solfege: 'Si', letter: 'B', finger: 1 },
      { stringIndex: 4, fret: 3, solfege: 'Re', letter: 'D', finger: 2 },
      { stringIndex: 2, fret: 4, solfege: 'Fa#', letter: 'F#', finger: 3 },
      { stringIndex: 3, fret: 4, solfege: 'Si', letter: 'B', finger: 4 },
    ],
  },
  {
    id: 'c5-m7-rock-song',
    number: 7,
    kind: 'rhythm-strum',
    xp: 60,
    title: 'Rock Riffi: Mi5 → Sol5 → La5 → Mi5',
    subtitle: 'Canlı rock ritmiyle çal!',
    instruction:
      'Artık gerçek bir rock yürüyüşü çalıyorsun! Başlat’a basıp aşağı vuruşlarla ritmi takip et.',
    friendlyTip:
      'Üst menüden Elektro Gitarı seçili tutarsan tonun çok daha enerjik duyulur.',
    chordId: 'E5',
    strumArrows: ['↓', '↓', '↓', '↓'],
    songSequence: [
      { id: 'E5', solfege: 'Mi5', letter: 'E5' },
      { id: 'G5', solfege: 'Sol5', letter: 'G5' },
      { id: 'A5', solfege: 'La5', letter: 'A5' },
      { id: 'E5', solfege: 'Mi5', letter: 'E5' },
    ],
  },
  {
    id: 'c5-m8-quiz',
    number: 8,
    kind: 'chord-quiz',
    xp: 65,
    title: 'Bölüm 5 Finali: Rock & Bare Testi!',
    subtitle: 'Yeni güçlü akorlarını tanı',
    instruction:
      '3D gitarda gösterilen ve çalınan rock/bare akorunu tahmin et ve Bölüm 5’i tamamla!',
    friendlyTip:
      'Power chord’lar daha sert ve sade, bare majör/minör akorlar daha dolgun duyulur.',
    quizChords: [
      { id: 'E5', solfege: 'Mi5', letter: 'E5' },
      { id: 'A5', solfege: 'La5', letter: 'A5' },
      { id: 'G5', solfege: 'Sol5', letter: 'G5' },
      { id: 'F', solfege: 'Fa', letter: 'F' },
      { id: 'Bm', solfege: 'Sim', letter: 'Bm' },
    ],
  },
];

export const CHAPTER_6_MISSIONS: JourneyMission[] = [
  {
    id: 'c6-m1-low-e',
    number: 1,
    kind: 'pitch-climb',
    xp: 35,
    title: 'Kalın Mi Telinde Notalar',
    subtitle: 'Mi → Fa → Sol → La → Si',
    instruction:
      'En üstteki kalın telde beyaz notaları bulmayı öğren! Noktalı boşlukları (3, 5, 7) rehber olarak kullan.',
    friendlyTip:
      'Gitar üzerindeki beyaz noktalar (3, 5, 7, 9) gözün için yol tabelaları gibidir!',
    notes: [
      { stringIndex: 0, fret: 0, solfege: 'Mi', letter: 'E' },
      { stringIndex: 0, fret: 1, solfege: 'Fa', letter: 'F', finger: 1 },
      { stringIndex: 0, fret: 3, solfege: 'Sol', letter: 'G', finger: 3 },
      { stringIndex: 0, fret: 5, solfege: 'La', letter: 'A', finger: 1 },
      { stringIndex: 0, fret: 7, solfege: 'Si', letter: 'B', finger: 3 },
    ],
  },
  {
    id: 'c6-m2-a-string',
    number: 2,
    kind: 'pitch-climb',
    xp: 35,
    title: 'La Telinde Notalar',
    subtitle: 'La → Si → Do → Re → Mi',
    instruction:
      '2. telde de aynı mantık çalışır! Parlayan 5 doğal notaya sırayla dokunup yerlerini ezberle.',
    friendlyTip:
      'Si (2. boşluk) ve Do (3. boşluk) yan yanadır — aralarında boşluk yoktur!',
    notes: [
      { stringIndex: 1, fret: 0, solfege: 'La', letter: 'A' },
      { stringIndex: 1, fret: 2, solfege: 'Si', letter: 'B', finger: 2 },
      { stringIndex: 1, fret: 3, solfege: 'Do', letter: 'C', finger: 3 },
      { stringIndex: 1, fret: 5, solfege: 'Re', letter: 'D', finger: 1 },
      { stringIndex: 1, fret: 7, solfege: 'Mi', letter: 'E', finger: 3 },
    ],
  },
  {
    id: 'c6-m3-half-steps',
    number: 3,
    kind: 'melody',
    xp: 40,
    title: 'Sihirli Çiftler: Mi–Fa & Si–Do',
    subtitle: 'Aralarında boşluk olmayan ikililer',
    instruction:
      'Gitar klavyesinin en büyük sırrı: Mi→Fa ve Si→Do daima yan yanadır (1 boşluk). Diğer tüm doğal notaların arasında 1 boşluk atlanır!',
    friendlyTip:
      'Bunu bildiğinde klavyedeki her notayı tek başına hesaplayıp bulabilirsin.',
    notes: [
      { stringIndex: 0, fret: 0, solfege: 'Mi', letter: 'E' },
      { stringIndex: 0, fret: 1, solfege: 'Fa', letter: 'F' },
      { stringIndex: 1, fret: 2, solfege: 'Si', letter: 'B' },
      { stringIndex: 1, fret: 3, solfege: 'Do', letter: 'C' },
    ],
  },
  {
    id: 'c6-m4-octave-trick',
    number: 4,
    kind: 'melody',
    xp: 45,
    title: 'Oktav Kısayolu!',
    subtitle: '2 tel aşağı, 2 boşluk sağa',
    instruction:
      'Kalın Mi telinde bir nota bulduğunda, 2 tel aşağı ve 2 boşluk sağa gidersen AYNI notanın daha ince ikizini bulursun!',
    friendlyTip:
      'Önce Sol–Sol, sonra La–La, sonra Si–Si çiftlerine dokun ve seslerin nasıl ikiz olduğunu duy.',
    notes: [
      { stringIndex: 0, fret: 3, solfege: 'Sol', letter: 'G' },
      { stringIndex: 2, fret: 5, solfege: 'Sol', letter: 'G' },
      { stringIndex: 0, fret: 5, solfege: 'La', letter: 'A' },
      { stringIndex: 2, fret: 7, solfege: 'La', letter: 'A' },
      { stringIndex: 0, fret: 7, solfege: 'Si', letter: 'B' },
      { stringIndex: 2, fret: 9, solfege: 'Si', letter: 'B' },
    ],
  },
  {
    id: 'c6-m5-fret12',
    number: 5,
    kind: 'string-tour',
    xp: 40,
    title: '12. Perde = Her Telin İkizi!',
    subtitle: 'Çift noktalı yerde tüm notalar başa döner',
    instruction:
      'Klavyede çift nokta olan 12. boşluk her telin tam ince ikizidir (Mi, La, Re, Sol, Si, Mi). Hepsine sırayla dokun!',
    friendlyTip:
      '12. boşluktan sonrası aslında ilk 12 boşluğun birebir tekrarıdır!',
    notes: [
      { stringIndex: 0, fret: 12, solfege: 'Mi', letter: 'E' },
      { stringIndex: 1, fret: 12, solfege: 'La', letter: 'A' },
      { stringIndex: 2, fret: 12, solfege: 'Re', letter: 'D' },
      { stringIndex: 3, fret: 12, solfege: 'Sol', letter: 'G' },
      { stringIndex: 4, fret: 12, solfege: 'Si', letter: 'B' },
      { stringIndex: 5, fret: 12, solfege: 'Mi', letter: 'E' },
    ],
  },
  {
    id: 'c6-m6-full-doremi',
    number: 6,
    kind: 'melody',
    xp: 50,
    title: 'Büyük Do–Re–Mi Merdiveni',
    subtitle: '8 notalık tam dizi!',
    instruction:
      'Do’dan ince Do’ya kadar tüm beyaz notaları 3D gitarda ışıkları takip ederek çal!',
    friendlyTip:
      'Önce "Melodiyi Önce Dinle"ye bas, sonra kendi ritminle çal.',
    notes: [
      { stringIndex: 1, fret: 3, solfege: 'Do', letter: 'C' },
      { stringIndex: 2, fret: 0, solfege: 'Re', letter: 'D' },
      { stringIndex: 2, fret: 2, solfege: 'Mi', letter: 'E' },
      { stringIndex: 2, fret: 3, solfege: 'Fa', letter: 'F' },
      { stringIndex: 3, fret: 0, solfege: 'Sol', letter: 'G' },
      { stringIndex: 3, fret: 2, solfege: 'La', letter: 'A' },
      { stringIndex: 4, fret: 0, solfege: 'Si', letter: 'B' },
      { stringIndex: 4, fret: 1, solfege: 'Do', letter: 'C' },
    ],
  },
  {
    id: 'c6-m7-quiz',
    number: 7,
    kind: 'chord-quiz',
    xp: 60,
    title: 'Bölüm 6 Finali: Kulak & Akor Kontrolü',
    subtitle: 'Kulağını bir seviye yukarı taşı',
    instruction:
      'Öğrendiğin temel akorları sesinden ve 3D şeklinden doğru tahmin et ve Bölüm 6’yı bitir!',
    friendlyTip:
      'Artık klavyenin haritasını biliyorsun — sololara sadece bir adım kaldı!',
    quizChords: [
      { id: 'C', solfege: 'Do', letter: 'C' },
      { id: 'D', solfege: 'Re', letter: 'D' },
      { id: 'E', solfege: 'Mi', letter: 'E' },
      { id: 'G', solfege: 'Sol', letter: 'G' },
      { id: 'Am', solfege: 'Lam', letter: 'Am' },
      { id: 'Em', solfege: 'Mim', letter: 'Em' },
    ],
  },
];

export const CHAPTER_7_MISSIONS: JourneyMission[] = [
  {
    id: 'c7-m1-pent-up',
    number: 1,
    kind: 'melody',
    xp: 40,
    title: 'İlk Solo Kutun (Yükseliş)',
    subtitle: '5 notayla her şarkıda güzel duyulan kalıp!',
    instruction:
      'Gitaristlerin en sevdiği 5 notalı solo kutusu! 5. boşlukta başlayan ışıkları takip edip yukarı çık.',
    friendlyTip:
      'Bu 5 nota neredeyse hiç "yanlış" ses vermez — rahatça tadını çıkar!',
    notes: [
      { stringIndex: 0, fret: 5, solfege: 'La', letter: 'A', finger: 1 },
      { stringIndex: 0, fret: 8, solfege: 'Do', letter: 'C', finger: 4 },
      { stringIndex: 1, fret: 5, solfege: 'Re', letter: 'D', finger: 1 },
      { stringIndex: 1, fret: 7, solfege: 'Mi', letter: 'E', finger: 3 },
      { stringIndex: 2, fret: 5, solfege: 'Sol', letter: 'G', finger: 1 },
      { stringIndex: 2, fret: 7, solfege: 'La', letter: 'A', finger: 3 },
    ],
  },
  {
    id: 'c7-m2-pent-down',
    number: 2,
    kind: 'melody',
    xp: 40,
    title: 'Solo Kutusundan Aşağı İniş',
    subtitle: 'Aynı yoldan yumuşakça eve dön',
    instruction:
      'Çıktığın notalardan geri inip en baştaki La (A) notasında dur! Müzik tam bir "evine dönme" hissidir.',
    friendlyTip:
      'Son notayı (La) biraz daha uzun dinle — nasıl rahatlatıcı kapandığını fark et.',
    notes: [
      { stringIndex: 2, fret: 7, solfege: 'La', letter: 'A', finger: 3 },
      { stringIndex: 2, fret: 5, solfege: 'Sol', letter: 'G', finger: 1 },
      { stringIndex: 1, fret: 7, solfege: 'Mi', letter: 'E', finger: 3 },
      { stringIndex: 1, fret: 5, solfege: 'Re', letter: 'D', finger: 1 },
      { stringIndex: 0, fret: 8, solfege: 'Do', letter: 'C', finger: 4 },
      { stringIndex: 0, fret: 5, solfege: 'La', letter: 'A', finger: 1 },
    ],
  },
  {
    id: 'c7-m3-blues-note',
    number: 3,
    kind: 'melody',
    xp: 45,
    title: 'İlk Blues Cümlen!',
    subtitle: 'Sihirli "renk" notasını ekle',
    instruction:
      'Re (5) ile Mi (7) arasındaki 6. boşluğa (Re#) uğradığında bir anda gerçek blues havası doğar! Önce dinle, sonra çal.',
    friendlyTip:
      'O sihirli notada çok bekleme, sadece güzel bir geçiş gibi üzerinden kay!',
    notes: [
      { stringIndex: 1, fret: 5, solfege: 'Re', letter: 'D' },
      { stringIndex: 1, fret: 6, solfege: 'Re#', letter: 'D#' },
      { stringIndex: 1, fret: 7, solfege: 'Mi', letter: 'E' },
      { stringIndex: 2, fret: 5, solfege: 'Sol', letter: 'G' },
      { stringIndex: 2, fret: 7, solfege: 'La', letter: 'A' },
    ],
  },
  {
    id: 'c7-m4-slide',
    number: 4,
    kind: 'melody',
    xp: 40,
    title: 'Kaydırma (Slide) Hissi',
    subtitle: 'Notalar arasında akıcı geçiş',
    instruction:
      'Gerçek gitarda parmağını telden kaldırmadan yan boşluğa kaydırarak çok duygusal bir ses çıkarırsın. Çiftleri sırayla çal!',
    friendlyTip:
      'Sol→La ve Do→Re kaydırmaları en sevilen rock/pop giriş süsleridir.',
    notes: [
      { stringIndex: 2, fret: 5, solfege: 'Sol', letter: 'G' },
      { stringIndex: 2, fret: 7, solfege: 'La', letter: 'A' },
      { stringIndex: 3, fret: 5, solfege: 'Do', letter: 'C' },
      { stringIndex: 3, fret: 7, solfege: 'Re', letter: 'D' },
    ],
  },
  {
    id: 'c7-m5-call-response',
    number: 5,
    kind: 'melody',
    xp: 45,
    title: 'Soru – Cevap Solo Cümlesi',
    subtitle: 'İki küçük cümleyle hikaye anlat',
    instruction:
      'İyi solo "çok hızlı çalmak" değil, konuşmak gibidir! İlk 3 nota soruyu sorar, son 3 nota cevap verir.',
    friendlyTip:
      '3. notadan sonra nefes alır gibi bir an dur, sonra cevaba geç.',
    notes: [
      { stringIndex: 3, fret: 5, solfege: 'Do', letter: 'C' },
      { stringIndex: 3, fret: 7, solfege: 'Re', letter: 'D' },
      { stringIndex: 4, fret: 5, solfege: 'Mi', letter: 'E' },
      { stringIndex: 3, fret: 7, solfege: 'Re', letter: 'D' },
      { stringIndex: 3, fret: 5, solfege: 'Do', letter: 'C' },
      { stringIndex: 2, fret: 7, solfege: 'La', letter: 'A' },
    ],
  },
  {
    id: 'c7-m6-rock-solo',
    number: 6,
    kind: 'melody',
    xp: 55,
    title: 'İlk Mini Rock Solon!',
    subtitle: '8 notalık enerjik cümle',
    instruction:
      'Üst menüden Elektro Gitarı seçersen tadından yenmez! "Melodiyi Önce Dinle"ye basıp sonra ışıkları takip et.',
    friendlyTip:
      'Son nota olan ince La’ya ulaştığında gerçek bir sahne solosu gibi tınlayacak!',
    notes: [
      { stringIndex: 2, fret: 7, solfege: 'La', letter: 'A' },
      { stringIndex: 3, fret: 5, solfege: 'Do', letter: 'C' },
      { stringIndex: 3, fret: 7, solfege: 'Re', letter: 'D' },
      { stringIndex: 4, fret: 5, solfege: 'Mi', letter: 'E' },
      { stringIndex: 4, fret: 8, solfege: 'Sol', letter: 'G' },
      { stringIndex: 5, fret: 5, solfege: 'La', letter: 'A' },
      { stringIndex: 4, fret: 8, solfege: 'Sol', letter: 'G' },
      { stringIndex: 5, fret: 5, solfege: 'La', letter: 'A' },
    ],
  },
  {
    id: 'c7-m7-slow-solo',
    number: 7,
    kind: 'melody',
    xp: 50,
    title: 'Az Nota, Çok Duygu!',
    subtitle: 'Yavaş & anlamlı melodi',
    instruction:
      'Bazen en güzel solo sadece 4–5 yavaş notadan oluşur. Her notaya dokun ve sesinin sönmesini dinle!',
    friendlyTip:
      'Klasik ya da Akustik gitarda bu yavaş cümle çok sıcak duyulur.',
    notes: [
      { stringIndex: 4, fret: 5, solfege: 'Mi', letter: 'E' },
      { stringIndex: 3, fret: 7, solfege: 'Re', letter: 'D' },
      { stringIndex: 3, fret: 5, solfege: 'Do', letter: 'C' },
      { stringIndex: 2, fret: 7, solfege: 'La', letter: 'A' },
    ],
  },
  {
    id: 'c7-m8-quiz',
    number: 8,
    kind: 'chord-quiz',
    xp: 65,
    title: 'Bölüm 7 Finali: Akor Hissi Testi!',
    subtitle: 'Solo öncesi kulağını sına',
    instruction:
      'Çalınan akoru dinleyip doğru ismi seç ve son bölüme (Bölüm 8) hazırlan!',
    friendlyTip:
      'Mutlu/parlak mı, yoksa sıcak/duygusal mı olduğunu dinlemek her zaman ipucu verir.',
    quizChords: [
      { id: 'Am', solfege: 'Lam', letter: 'Am' },
      { id: 'Em', solfege: 'Mim', letter: 'Em' },
      { id: 'C', solfege: 'Do', letter: 'C' },
      { id: 'G', solfege: 'Sol', letter: 'G' },
      { id: 'F', solfege: 'Fa', letter: 'F' },
      { id: 'E5', solfege: 'Mi5', letter: 'E5' },
    ],
  },
];

export const CHAPTER_8_MISSIONS: JourneyMission[] = [
  {
    id: 'c8-m1-bass-strings',
    number: 1,
    kind: 'string-tour',
    xp: 35,
    title: 'Bas Gitara Merhaba!',
    subtitle: '4 kalın tel, derin ve güçlü ses',
    instruction:
      'Bas gitarın sadece 4 kalın teli vardır: Mi – La – Re – Sol. Hepsine sırayla dokun ve şarkıların temel ritim sesini duy!',
    friendlyTip:
      'Üst menüden Bas Gitarı seçili tutarsan 3D model de 4 telli bas gitara dönüşür.',
    notes: [
      { stringIndex: 0, fret: 0, solfege: 'Mi', letter: 'E' },
      { stringIndex: 1, fret: 0, solfege: 'La', letter: 'A' },
      { stringIndex: 2, fret: 0, solfege: 'Re', letter: 'D' },
      { stringIndex: 3, fret: 0, solfege: 'Sol', letter: 'G' },
    ],
  },
  {
    id: 'c8-m2-bass-groove',
    number: 2,
    kind: 'melody',
    xp: 45,
    title: 'İlk Bas Yürüyüşün!',
    subtitle: 'Mi → Sol → La → Si groove',
    instruction:
      'Şarkıların dans ettiren kalp atışı! Parlayan 4 bas notayı sırayla çal ve ritmik yürüyüşü hisset.',
    friendlyTip:
      'Kendi şarkında her akorun sadece ilk (kök) notasını bas gitarda çalmak harika bir temel verir.',
    notes: [
      { stringIndex: 0, fret: 0, solfege: 'Mi', letter: 'E' },
      { stringIndex: 0, fret: 3, solfege: 'Sol', letter: 'G' },
      { stringIndex: 0, fret: 5, solfege: 'La', letter: 'A' },
      { stringIndex: 0, fret: 7, solfege: 'Si', letter: 'B' },
    ],
  },
  {
    id: 'c8-m3-own-pop',
    number: 3,
    kind: 'first-song',
    xp: 50,
    title: 'Kendi Pop Şarkı Kalıbın',
    subtitle: 'Do → Sol → Lam → Fa',
    instruction:
      'Dünyada en çok hit çıkaran 4 akor yürüyüşü! Başlat’a bas, ritmi takip et ve kendi sözlerini mırıldanmayı dene.',
    friendlyTip:
      'Bu 4 akorun sırasını değiştirerek bile bambaşka şarkılar yazabilirsin.',
    chordId: 'C',
    chordLabel: 'Do → Sol → Lam → Fa',
    songSequence: [
      { id: 'C', solfege: 'Do', letter: 'C' },
      { id: 'G', solfege: 'Sol', letter: 'G' },
      { id: 'Am', solfege: 'Lam', letter: 'Am' },
      { id: 'F', solfege: 'Fa', letter: 'F' },
    ],
  },
  {
    id: 'c8-m4-cmaj7',
    number: 4,
    kind: 'chord-build',
    xp: 45,
    title: 'Rüya Gibi Akor: Domaj7 (Cmaj7)',
    subtitle: 'Tek parmak kaldır, sihir başlasın!',
    instruction:
      'Do (C) akorundan sadece işaret parmağını kaldırınca ortaya sıcak, sinematik Domaj7 çıkar. Parlayan 2 noktayı bul ve tara!',
    friendlyTip:
      'Diğer teller tamamen boş — sesinin nasıl yayıldığını dinle!',
    chordId: 'Cmaj7',
    chordLabel: 'Domaj7 (Cmaj7)',
    notes: [
      { stringIndex: 2, fret: 2, solfege: 'Mi', letter: 'E', finger: 2 },
      { stringIndex: 1, fret: 3, solfege: 'Do', letter: 'C', finger: 3 },
    ],
  },
  {
    id: 'c8-m5-chill-switch',
    number: 5,
    kind: 'chord-switch',
    xp: 45,
    title: 'Modern & Yumuşak Geçiş: Lam7 ↔ Rem7',
    subtitle: 'Chill / lo-fi şarkı dokusu',
    instruction:
      'Bu iki kolay akor arasında 6 kez geçiş yap ve şarkılarına modern, yumuşak bir hava kat.',
    friendlyTip:
      'Lo-fi ve akustik akşam şarkılarında bu ikili tek başına bile büyüleyici duyulur.',
    switchPair: [
      { id: 'Am7', solfege: 'Lam7', letter: 'Am7' },
      { id: 'Dm7', solfege: 'Rem7', letter: 'Dm7' },
    ],
  },
  {
    id: 'c8-m6-jazz-cadence',
    number: 6,
    kind: 'rhythm-strum',
    xp: 55,
    title: 'Caz Dokunuşu: Rem7 → Sol7 → Domaj7',
    subtitle: 'Efsanevi 3 akorlu final çözümü',
    instruction:
      'Gerilimden huzura en zarif akış! Başlat’a bas ve Rem7 → Sol7 → Domaj7 çözümünün nasıl "eve döndüğünü" duy.',
    friendlyTip:
      'Bu 3 akoru bilen herkes caz ve modern pop armonisinin kapısını açmış demektir.',
    chordId: 'Dm7',
    strumArrows: ['↓', '↓', '↑', '↓'],
    songSequence: [
      { id: 'Dm7', solfege: 'Rem7', letter: 'Dm7' },
      { id: 'G7', solfege: 'Sol7', letter: 'G7' },
      { id: 'Cmaj7', solfege: 'Domaj7', letter: 'Cmaj7' },
      { id: 'Cmaj7', solfege: 'Domaj7', letter: 'Cmaj7' },
    ],
  },
  {
    id: 'c8-m7-improv',
    number: 7,
    kind: 'melody',
    xp: 55,
    title: 'Son Melodin: Özgür Doğaçlama Cümlesi',
    subtitle: 'Kendi solonu çal ve geliştir!',
    instruction:
      '5 notalı kolay solo kutusunu bu kez özgürce bir melodi gibi çal. Bitirdikten sonra istediğin notalara basıp kendi cümleni kurabilirsin!',
    friendlyTip:
      'İyi müzik yapmak için yüzlerce nota gerekmez — temiz duyulan 5 nota bile yeter!',
    notes: [
      { stringIndex: 3, fret: 5, solfege: 'Do', letter: 'C' },
      { stringIndex: 3, fret: 7, solfege: 'Re', letter: 'D' },
      { stringIndex: 4, fret: 5, solfege: 'Mi', letter: 'E' },
      { stringIndex: 4, fret: 8, solfege: 'Sol', letter: 'G' },
      { stringIndex: 5, fret: 5, solfege: 'La', letter: 'A' },
    ],
  },
  {
    id: 'c8-m8-grand-quiz',
    number: 8,
    kind: 'chord-quiz',
    xp: 100,
    title: 'Büyük Final: Gitar Ustası Sınavı!',
    subtitle: '8 bölümün özet testi',
    instruction:
      'Son meydan okuma! Öğrendiğin açık, bare, rock ve modern akorları sesinden tahmin edip tüm yolculuğu taçlandır!',
    friendlyTip:
      'Sıfırdan başladın ve artık gitarı tanıyor, akort ediyor, akor/arpej/solo ve şarkı çalabiliyorsun — tebrikler!',
    quizChords: [
      { id: 'Cmaj7', solfege: 'Domaj7', letter: 'Cmaj7' },
      { id: 'Am7', solfege: 'Lam7', letter: 'Am7' },
      { id: 'G7', solfege: 'Sol7', letter: 'G7' },
      { id: 'F', solfege: 'Fa', letter: 'F' },
      { id: 'E5', solfege: 'Mi5', letter: 'E5' },
      { id: 'Em', solfege: 'Mim', letter: 'Em' },
    ],
  },
];

export function getChapterMissions(chapterNumber: number): JourneyMission[] {
  if (chapterNumber === 2) return CHAPTER_2_MISSIONS;
  if (chapterNumber === 3) return CHAPTER_3_MISSIONS;
  if (chapterNumber === 4) return CHAPTER_4_MISSIONS;
  if (chapterNumber === 5) return CHAPTER_5_MISSIONS;
  if (chapterNumber === 6) return CHAPTER_6_MISSIONS;
  if (chapterNumber === 7) return CHAPTER_7_MISSIONS;
  if (chapterNumber === 8) return CHAPTER_8_MISSIONS;
  return CHAPTER_1_MISSIONS;
}

