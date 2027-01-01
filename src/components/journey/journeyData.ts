export type JourneyMissionKind =
  | 'part-hunt'       // Click glowing/target 3D parts
  | 'string-tour'     // Click each of the 6 strings in order
  | 'pitch-climb'     // Click open -> fret 1 -> 2 -> 3 -> 5 on same string
  | 'clean-press'     // Learn left-hand finger numbers & hit clean target frets
  | 'mini-tune'       // Tune 3 slightly out-of-tune strings with big +/- buttons
  | 'melody'          // Follow glowing 3D lights to play a real melody
  | 'chord-build'     // Build a chord finger-by-finger on 3D, then strum
  | 'chord-switch'    // Switch cleanly between Mim and Lam 4 times
  | 'first-song';     // Live beat lights + play Mim -> Lam -> Mim -> Lam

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
    status: 'coming-soon',
    missionsCount: 8,
  },
  {
    number: 3,
    title: 'Bölüm 3: Gerçek Şarkılara Eşlik',
    subtitle: '4 akorlu popüler şarkılar, metronomla hızlanma ve akor geçiş oyunları.',
    status: 'coming-soon',
    missionsCount: 8,
  },
  {
    number: 4,
    title: 'Bölüm 4: Parmak Stili & Arpejler',
    subtitle: 'Pena olmadan tellerle sıcak ve duygusal melodiler örmek.',
    status: 'coming-soon',
    missionsCount: 7,
  },
  {
    number: 5,
    title: 'Bölüm 5: Bare & Rock Dünyası',
    subtitle: 'Fa ve Sim bare akorları, Elektro Gitara geçiş ve güçlü riffler.',
    status: 'coming-soon',
    missionsCount: 8,
  },
  {
    number: 6,
    title: 'Bölüm 6: Notaları Klavyede Özgürce Bul',
    subtitle: 'Tüm klavyede Do-Re-Mi haritası ve kulak geliştirme oyunları.',
    status: 'coming-soon',
    missionsCount: 7,
  },
  {
    number: 7,
    title: 'Bölüm 7: İlk Soloların & İfade',
    subtitle: '5 notalı kolay solo kalıbı, kaydırma (slide) ve titreşim (vibrato).',
    status: 'coming-soon',
    missionsCount: 8,
  },
  {
    number: 8,
    title: 'Bölüm 8: Kendi Müziğini Yap & Bas Gitar',
    subtitle: 'Kendi akor yürüyüşlerini kur, doğaçlama yap ve Bas gitara geç.',
    status: 'coming-soon',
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
  },
];
