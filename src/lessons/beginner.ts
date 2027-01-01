import type { LessonDefinition } from './types';

export const BEGINNER_LESSONS: LessonDefinition[] = [
  {
    id: 'anatomy-basics',
    number: 1,
    level: 'beginner',
    title: { tr: 'Gitarın Anatomisi & Doğru Tutuş', en: 'Guitar Anatomy & Posture' },
    summary: {
      tr: 'Sesi üreten her parçayı 3D olarak tanıyın; doğru oturuş, bilek açısı ve cızırtısız basış tekniğini öğrenin.',
      en: 'Explore every sound-making part in 3D while learning proper posture, wrist angle, and buzz-free fretting.',
    },
    durationMinutes: 8,
    steps: [
      {
        id: 'anat-1',
        title: { tr: '3 Ana Bölge ve Patlatılmış Görünüm', en: '3 Core Zones & Exploded View' },
        body: {
          tr: 'Tüm gitarlar üç temel sistemden oluşur: (1) Sesi şekillendiren Gövde, (2) Perdeler ve notaların bulunduğu Sap/Klavye, (3) Tel gerginliğini ayarlayan Kafa/Burgular. Sağ eliniz gövdede titreşimi başlatır, sol eliniz klavyede telin titreşen boyunu kısaltarak notayı değiştirir.',
          en: 'Every guitar has three systems: (1) Body shaping resonance, (2) Neck/Fretboard for selecting pitches, and (3) Headstock/Tuners controlling tension. Right hand initiates vibration; left hand shortens the vibrating length to change pitch.',
        },
        goal: {
          tr: '3D modeli 360° döndürüp gövde, sap ve kafa arasındaki bağlantıyı inceleyin.',
          en: 'Orbit the 3D guitar 360° and trace how body, neck, and headstock connect.',
        },
        instrumentNotes: {
          acoustic: {
            tr: 'Akustik gitarda ses deliği gövde içi havayı dışarı iter; kolunuzu üst kapağa fazla bastırmadan sağ omzunuzu kasanın üstüne yaslayın.',
            en: 'On acoustic guitar, keep your forearm light on the top so the soundboard vibrates freely.',
          },
          classical: {
            tr: 'Klasik gitarda gitarı sol bacağınıza koyup sapı yaklaşık 45° yukarı eğmek sol el bileğini çok rahatlatır.',
            en: 'Rest the classical guitar on your left leg with the neck angled ~45° upward for ergonomic reach.',
          },
          electric: {
            tr: 'Elektro gitarda ince gövde ve manyetikler sayesinde ses amplifikatörle şekillenir; gitarı vücudunuza yakın tutun.',
            en: 'Solid-body electric guitars rely on magnetic pickups—keep the body tucked comfortably against your torso.',
          },
          bass: {
            tr: 'Bas gitarın sapı daha uzun ve ağırdır; dengeli askı kullanmak sol elin sapı taşımaya değil çalmaya odaklanmasını sağlar.',
            en: 'Use a balanced strap on bass so your fretting hand never has to support the long neck weight.',
          },
        },
        explodeAmount: 0.72,
      },
      {
        id: 'anat-2',
        title: { tr: 'Köprü ve Eşik Görevi', en: 'Bridge & Saddle Transfer' },
        body: {
          tr: 'Köprü (Bridge) tellerin alt ucunu sabitler ve titreşimi doğrudan gövdeye aktarır. Akustik/klasik gitarda sesin yüksekliği büyük ölçüde bu bağlantının kalitesine bağlıdır.',
          en: 'The bridge anchors the lower string ends and transfers vibration energy into the body. On acoustic and classical models, projection depends heavily on this junction.',
        },
        challenge: {
          type: 'part',
          prompt: { tr: 'Sıra Sende: 3D modelde Köprü (Bridge) parçasına tıklayın.', en: 'Your Turn: Click the Bridge on the 3D guitar.' },
          hint: { tr: 'Gövdenin alt-sol tarafında tellerin bağlandığı yatay parça.', en: 'Look at the horizontal block where strings anchor on the body.' },
          targetPartId: 'bridge',
        },
        mistakes: [
          {
            problem: { tr: 'Sağ eli köprüye fazla yaslayıp telleri istemeden boğmak', en: 'Accidentally muting strings near the bridge' },
            fix: { tr: 'Kasıtlı palm-mute yapmıyorsanız sağ elinizi ses deliği veya orta manyetik hizasında tutun.', en: 'Keep your picking hand above the soundhole or middle pickup unless intentionally palm-muting.' },
          },
        ],
        focusPartId: 'bridge',
        explodeAmount: 0.25,
      },
      {
        id: 'anat-3',
        title: { tr: 'Perdeler ve Yarım Ses Mantığı', en: 'Frets & Semitone Physics' },
        body: {
          tr: 'Klavyedeki her metal çubuk (perde), sesi tam bir yarım ses (semitone) inceltir. Örneğin boş en kalın Mi (E) teline 1. perdede basarsanız Fa (F), 2. perdede Fa# (F#), 3. perdede Sol (G) elde edersiniz. 12. perde tam bir oktavdır.',
          en: 'Each fret wire raises pitch by exactly one semitone. On the lowest E string: open = E, fret 1 = F, fret 2 = F#, fret 3 = G. Fret 12 is one full octave.',
        },
        theory: {
          formula: 'f(n) = f₀ × 2^(n/12)',
          explanation: {
            tr: '12 perde yukarı çıktığınızda telin titreşen boyu yarıya iner ve frekans tam iki katına çıkar (1 oktav).',
            en: 'Moving up 12 frets halves the vibrating length and doubles frequency (1 octave).',
          },
        },
        mistakes: [
          {
            problem: { tr: 'Tel cızırtısı (buzzing)', en: 'String buzzing' },
            fix: { tr: 'Parmağınızı perdenin gerisine değil, sağdaki metal perde çubuğunun hemen yanına (üstüne değil!) dik bir açıyla basın.', en: 'Move your fingertip right behind the fret wire (not on top of it) and curl your knuckle.' },
          },
          {
            problem: { tr: 'Başparmağın sapın üstünden fazla sarkması', en: 'Thumb choking the neck' },
            fix: { tr: 'Başparmağınızı sapın arkasında orta çizgiye yaslayarak parmak uçlarınızın yuvarlak kalmasını sağlayın.', en: 'Keep your thumb flat behind the center of the neck so fingers arch cleanly.' },
          },
        ],
        challenge: {
          type: 'note',
          prompt: { tr: 'Sıra Sende: En kalın telde (T1) 3. perdeye (Sol / G) tıklayın.', en: 'Your Turn: Click fret 3 (G) on the lowest string (String 1).' },
          hint: { tr: 'En üstteki kalın telde soldan/baştan 3. perde boşluğu.', en: 'Top thickest string, third fret space from the nut.' },
          targetStringIndex: 0,
          targetFret: 3,
        },
        focusPartId: 'frets',
        explodeAmount: 0.12,
      },
      {
        id: 'anat-4',
        title: { tr: 'Akort Burguları ve Tel Gerginliği', en: 'Tuning Pegs & Tension' },
        body: {
          tr: 'Burgular tellerin gerginliğini ince ayarlar. Standart akort kalından inceye E–A–D–G–B–E (Mi–La–Re–Sol–Si–Mi) şeklindedir. Bas gitarda aynı isimlerle bir oktav pes E–A–D–G kullanılır.',
          en: 'Tuning pegs adjust string tension. Standard tuning from low to high is E–A–D–G–B–E. Bass uses E–A–D–G one octave lower.',
        },
        tip: {
          tr: 'Akort yaparken notaya daima alttan (gevşekten) yukarı doğru sıkarak gelin; böylece burgu boşluğu kalmaz ve akort daha uzun dayanır.',
          en: 'Always tune up into pitch from slightly flat so gears stay locked and hold tuning longer.',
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
        question: { tr: 'Temiz ve cızırtısız ses için parmağınızı nereye koymalısınız?', en: 'Where should you place your finger for a clean buzz-free note?' },
        options: [
          { tr: 'Perde boşluğunun en sol (üst eşiğe yakın) tarafına', en: 'Near the far left edge of the fret' },
          { tr: 'Metal perde çubuğunun hemen gerisine (yanına)', en: 'Just behind the metal fret wire' },
          { tr: 'Metal perde çubuğunun tam üstüne', en: 'Directly on top of the fret wire' },
        ],
        correctIndex: 1,
        explanation: {
          tr: 'Metal perde çubuğunun hemen gerisine basmak en az güçle en temiz sesi verir.',
          en: 'Pressing right behind the fret wire takes minimal pressure and stops buzzing.',
        },
      },
      {
        question: { tr: '12. perdeye basıldığında boş tele göre ne değişir?', en: 'What happens at fret 12 compared to the open string?' },
        options: [
          { tr: 'Aynı nota bir oktav tiz çalar', en: 'The same note sounds one octave higher' },
          { tr: 'Akor beşli aralıkta değişir', en: 'It shifts up a fifth' },
          { tr: 'Tel sesi yarıya iner', en: 'Volume drops in half' },
        ],
        correctIndex: 0,
        explanation: {
          tr: '12. perde tel uzunluğunu tam yarıya indirir, bu da frekansı iki katına (1 oktav) çıkarır.',
          en: 'Fret 12 halves the string length, doubling frequency to produce the octave.',
        },
      },
    ],
  },
  {
    id: 'open-chords',
    number: 2,
    level: 'beginner',
    title: { tr: 'İlk Açık Akorlar (Em, Am, C, G, D)', en: 'First Open Chords (Em, Am, C, G, D)' },
    summary: {
      tr: '2D şema, 3D parmak vurguları ve hata çözüm rehberiyle ilk 5 temel açık akorunuzu ustalıkla basın.',
      en: 'Master your first 5 open chords using 2D diagrams, 3D finger markers, and troubleshooting tips.',
    },
    durationMinutes: 10,
    steps: [
      {
        id: 'chord-em',
        title: { tr: 'Em — Mi Minör (2 Parmakla Başlangıç)', en: 'Em — E Minor (2-Finger Start)' },
        body: {
          tr: 'Orta parmağınızı (2) A telinin 2. perdesine, yüzük parmağınızı (3) D telinin 2. perdesine dik olarak koyun. Diğer 4 tel boş (O) bırakılır. Her teli tek tek çekerek cızırtısız tınladığını kontrol edin.',
          en: 'Place finger 2 on A-string fret 2 and finger 3 on D-string fret 2. The other 4 strings ring open (O). Pluck each string individually to verify clarity.',
        },
        theory: {
          formula: '1 – b3 – 5  (E – G – B)',
          explanation: {
            tr: 'Minör akorlar kök (E), küçük üçlü (G) ve tam beşli (B) notalarından oluşur. Küçük üçlü hüzünlü ve sıcak rengi verir.',
            en: 'Minor triads combine root (E), minor 3rd (G), and perfect 5th (B). The b3 creates the mellow color.',
          },
        },
        mistakes: [
          {
            problem: { tr: 'Sol tel (G) susturuluyor', en: 'Open G string gets muted' },
            fix: { tr: 'Yüzük parmağınızın alt kısmını G telinden uzak tutmak için parmak eklemlerinizi daha dik kıvırın.', en: 'Curl your ring finger knuckle higher so its pad clears the open G string.' },
          },
        ],
        drill: {
          label: { tr: 'Em akorunu bas → kaldır → tekrar bas (4 tekrar)', en: 'Form Em → release → re-form (4 reps)' },
          targetReps: 4,
          bpm: 60,
        },
        challenge: {
          type: 'note',
          prompt: { tr: 'Sıra Sende: A telinde (2. tel) 2. perdeye (B / Si) tıklayın.', en: 'Your Turn: Click fret 2 (B) on the A string (String 2).' },
          targetStringIndex: 1,
          targetFret: 2,
        },
        chordId: 'Em',
      },
      {
        id: 'chord-am',
        title: { tr: 'Am — La Minör', en: 'Am — A Minor' },
        body: {
          tr: 'Em şeklini birer tel aşağı indirin (D ve G tellerinin 2. perdesi) ve işaret parmağınızı (1) B telinin 1. perdesine ekleyin. En kalın E teli (×) çalınmaz; taramayı A telinden başlatın.',
          en: 'Move the Em shape down one string set (D & G fret 2) and add finger 1 on B fret 1. Mute the low E string (×) and strum from A.',
        },
        theory: {
          formula: '1 – b3 – 5  (A – C – E)',
          explanation: {
            tr: 'En alt ses olan A (La) kök notası duyulursa akor çok daha dengeli tınlar.',
            en: 'Starting the strum on the open A string anchors the root note cleanly.',
          },
        },
        chordId: 'Am',
        challenge: {
          type: 'note',
          prompt: { tr: 'Sıra Sende: B telinde (5. tel) 1. perdeye (C / Do) tıklayın.', en: 'Your Turn: Click fret 1 (C) on the B string (String 5).' },
          targetStringIndex: 4,
          targetFret: 1,
        },
      },
      {
        id: 'chord-c',
        title: { tr: 'C — Do Majör', en: 'C — C Major' },
        body: {
          tr: 'Am akorunu tutarken 1. ve 2. parmağı hiç kaldırmayın! Sadece yüzük parmağınızı (3) A telinin 3. perdesine taşıyın. En kalın E telini (×) susturup 5 tel tarayın.',
          en: 'Hold Am and keep fingers 1 & 2 anchored! Only move finger 3 to A-string fret 3. Skip the low E string (×).',
        },
        theory: {
          formula: '1 – 3 – 5  (C – E – G)',
          explanation: {
            tr: 'Majör üçlü (E), akora parlak ve neşeli karakterini verir.',
            en: 'The major 3rd (E) gives the chord its bright, resolved quality.',
          },
        },
        mistakes: [
          {
            problem: { tr: 'İnce E teli cızırdayıp kapanıyor', en: 'High E string is muted' },
            fix: { tr: 'Bileğinizi biraz öne doğru getirip işaret parmağınızın dik açısını artırın.', en: 'Drop your wrist slightly forward so finger 1 arches cleanly above high E.' },
          },
        ],
        chordId: 'C',
      },
      {
        id: 'chord-g',
        title: { tr: 'G — Sol Majör', en: 'G — G Major' },
        body: {
          tr: 'Orta parmak (2) kalın E teli 3. perde, işaret parmağı (1) A teli 2. perde, yüzük parmağı (3) ince E teli 3. perde. Tüm 6 tel açıkça tınlar.',
          en: 'Finger 2 on low E fret 3, finger 1 on A fret 2, finger 3 on high E fret 3. Strum all 6 strings.',
        },
        theory: {
          formula: '1 – 3 – 5  (G – B – D)',
          explanation: {
            tr: 'Kalın ve ince E tellerindeki G notaları iki oktavlık dolgun bir rezonans oluşturur.',
            en: 'Low and high G notes on the outer strings give G major its wide resonance.',
          },
        },
        chordId: 'G',
      },
      {
        id: 'chord-d',
        title: { tr: 'D — Re Majör', en: 'D — D Major' },
        body: {
          tr: 'G teli 2. perde (1), ince E teli 2. perde (2), B teli 3. perde (3). En kalın 2 tel (×) susturulur; sadece ince 4 teli tarayın.',
          en: 'G fret 2 (1), high E fret 2 (2), B fret 3 (3). Mute the two thickest strings (×) and strum only the top 4.',
        },
        theory: {
          formula: '1 – 3 – 5  (D – F# – A)',
          explanation: {
            tr: 'F# notası D majörün parlak üçlüsüdür; ince E telinde temiz duyulması çok önemlidir.',
            en: 'F# on the high E string defines the major quality—check it rings brightly.',
          },
        },
        chordId: 'D',
      },
    ],
    quiz: [
      {
        question: { tr: 'Am akorundan C akoruna en hızlı nasıl geçilir?', en: 'What is the fastest way to switch from Am to C?' },
        options: [
          { tr: 'Tüm parmakları kaldırıp baştan kurarak', en: 'Lift all fingers and rebuild from scratch' },
          { tr: '1. ve 2. parmağı sabit tutup sadece 3. parmağı taşıyarak', en: 'Keep fingers 1 & 2 anchored and move only finger 3' },
          { tr: 'Sadece işaret parmağını kaydırarak', en: 'Slide only the index finger' },
        ],
        correctIndex: 1,
        explanation: {
          tr: 'Ortak parmakları (1 ve 2) klavyede tutmak geçiş hızını iki katına çıkarır.',
          en: 'Keeping anchor fingers (1 & 2) down doubles chord switching speed.',
        },
      },
      {
        question: { tr: 'D majör akorunda hangi teller susturulur?', en: 'Which strings are muted on an open D major chord?' },
        options: [
          { tr: 'En kalın iki tel (E ve A)', en: 'The lowest two strings (E and A)' },
          { tr: 'En ince iki tel (B ve E)', en: 'The highest two strings (B and E)' },
          { tr: 'Hiçbiri, 6 tel de çalınır', en: 'None, strum all 6 strings' },
        ],
        correctIndex: 0,
        explanation: {
          tr: 'D majörde kök nota açık D (4. tel) olduğu için E ve A telleri çalınmaz.',
          en: 'D is the root on the 4th string, so E and A are skipped.',
        },
      },
    ],
  },
  {
    id: 'chord-transitions',
    number: 3,
    level: 'beginner',
    title: { tr: 'Akor Geçiş Pratiği & Tempo', en: 'Chord Transitions & Timing' },
    summary: {
      tr: 'Ortak parmak stratejisi, 1 dakikalık değişim drill’i ve klasik 4 akor yürüyüşleriyle akıcı çalım.',
      en: 'Build smooth chord switching with anchor fingers, timed drills, and classic 4-chord loops.',
    },
    durationMinutes: 8,
    steps: [
      {
        id: 'tr-1',
        title: { tr: 'Ortak Parmak (Anchor Finger) Tekniği', en: 'Anchor Finger Technique' },
        body: {
          tr: 'Gitaristlerin akorları hızlı değiştirmesinin sırrı "gereksiz parmak hareketini sıfırlamaktır". Örneğin Am ↔ C geçişinde 1. ve 2. parmak hiç kalkmaz. Önce yavaşça 10 kez sadece o iki parmağı sabit tutup geçiş yapın.',
          en: 'Fast chord changes come from eliminating unnecessary motion. During Am ↔ C, fingers 1 and 2 stay planted. Practice switching slowly 10 times before adding speed.',
        },
        drill: {
          label: { tr: 'Am ↔ C geçişini kesintisiz tekrarlayın', en: 'Repeat Am ↔ C seamlessly' },
          targetReps: 6,
          bpm: 64,
        },
        chordId: 'Am',
        demoProgression: ['Am', 'C', 'Am', 'C'],
        defaultBpm: 64,
      },
      {
        id: 'tr-2',
        title: { tr: 'Yürüyüş: Em → G → D → C', en: 'Progression: Em → G → D → C' },
        body: {
          tr: 'Her akor değişiminden hemen önceki son vuruşta boş telleri çalmak ("open transition") size sol elinizi hazırlamak için ekstra yarım vuruş kazandırır.',
          en: 'Strumming lightly on the transition beat buys your fretting hand extra time to land the next shape cleanly on beat 1.',
        },
        strumPattern: [
          { label: '1', direction: 'down', accent: true },
          { label: '2', direction: 'down' },
          { label: '3', direction: 'down', accent: true },
          { label: '4', direction: 'up' },
        ],
        tabColumns: [
          { frets: [0, 2, 2, 0, 0, 0], label: 'Em' },
          { frets: [3, 2, 0, 0, 0, 3], label: 'G' },
          { frets: [null, null, 0, 2, 3, 2], label: 'D' },
          { frets: [null, 3, 2, 0, 1, 0], label: 'C' },
        ],
        chordId: 'Em',
        demoProgression: ['Em', 'G', 'D', 'C'],
        defaultBpm: 72,
      },
      {
        id: 'tr-3',
        title: { tr: 'Pop Döngüsü: C → G → Am → F', en: 'Pop Loop: C → G → Am → F' },
        body: {
          tr: 'Dünyadaki yüzlerce hit şarkının kullandığı I–V–vi–IV yürüyüşüdür. F akorunda zorlanıyorsanız ilk aşamada sadece en ince 4 teli basan mini-F versiyonunu deneyebilirsiniz.',
          en: 'The iconic I–V–vi–IV loop powering countless hits. Try the 4-string mini F first if the full barre feels tough.',
        },
        theory: {
          formula: 'I – V – vi – IV  (C – G – Am – F)',
          explanation: {
            tr: 'Do majör gamındaki 1., 5., 6. ve 4. derecelerin ürettiği güçlü ve duygusal döngü.',
            en: 'Built on the 1st, 5th, 6th, and 4th scale degrees of C major.',
          },
        },
        chordId: 'C',
        demoProgression: ['C', 'G', 'Am', 'F'],
        defaultBpm: 68,
      },
    ],
    quiz: [
      {
        question: { tr: 'C – G – Am – F yürüyüşü hangi Roma rakamı formülüne karşılık gelir?', en: 'Which Roman numeral formula matches C – G – Am – F?' },
        options: [
          { tr: 'I – V – vi – IV', en: 'I – V – vi – IV' },
          { tr: 'ii – V – I', en: 'ii – V – I' },
          { tr: 'I – IV – V', en: 'I – IV – V' },
        ],
        correctIndex: 0,
        explanation: {
          tr: 'Do majör tonalitesinde C=I, G=V, Am=vi ve F=IV dereceleridir.',
          en: 'In C major: C=I, G=V, Am=vi, F=IV.',
        },
      },
    ],
  },
  {
    id: 'basic-rhythm',
    number: 4,
    level: 'beginner',
    title: { tr: 'Temel Ritim & Vuruş Kalıpları', en: 'Basic Rhythm & Strumming Patterns' },
    summary: {
      tr: 'Aşağı/yukarı vuruş okları (↓ ↑), sesli metronom ve 4/4 pop vuruş kalıbıyla sağ elinizi özgürleştirin.',
      en: 'Internalize steady 4/4 timing with strumming arrows (↓ ↑), metronome clicks, and groove drills.',
    },
    durationMinutes: 8,
    steps: [
      {
        id: 'rhy-1',
        title: { tr: 'Altın Kural: Sağ El Hiç Durmaz', en: 'Golden Rule: Keep the Hand Moving' },
        body: {
          tr: 'Metronomun her tıkında bileğiniz bir sarkaç gibi aşağı-yukarı hareket eder. Vuruş olmayan yerde tellere dokunmadan havadan geçin ("ghost strum").',
          en: 'Keep your wrist swinging like a pendulum on every beat. When there is a rest, miss the strings in mid-air ("ghost strum").',
        },
        strumPattern: [
          { label: '1', direction: 'down', accent: true },
          { label: '&', direction: 'rest' },
          { label: '2', direction: 'down' },
          { label: '&', direction: 'up' },
          { label: '3', direction: 'down', accent: true },
          { label: '&', direction: 'up' },
          { label: '4', direction: 'down' },
          { label: '&', direction: 'up' },
        ],
        drill: {
          label: { tr: 'Metronomla 4 ölçü kesintisiz vuruş yapın', en: 'Strum 4 straight bars with the metronome' },
          targetReps: 4,
          bpm: 72,
        },
        chordId: 'G',
        demoProgression: ['G', 'G', 'Em', 'Em'],
        defaultBpm: 72,
      },
      {
        id: 'rhy-2',
        title: { tr: 'Klasik Kamp Ateşi Kalıbı (↓ ↓ ↑ ↑ ↓ ↑)', en: 'Classic Pop Strum (↓ ↓ ↑ ↑ ↓ ↑)' },
        body: {
          tr: 'Dünyanın en ünlü akustik gitar ritmidir. 3. vuruşun aşağısında telleri atlayıp yukarı çıkışta ("&") tekrar vurmak şarkıya doğal bir sekme (syncopation) kazandırır.',
          en: 'The most famous acoustic strumming pattern. Skipping the downstroke on beat 3 creates an effortless forward bounce.',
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
        chordId: 'G',
        demoProgression: ['G', 'D', 'Em', 'C'],
        defaultBpm: 78,
      },
    ],
    quiz: [
      {
        question: { tr: 'Sağ eliniz vuruş olmayan bir vuruşta ne yapmalıdır?', en: 'What should your strumming hand do on a rest?' },
        options: [
          { tr: 'Tamlama yapıp gitarın üstünde durmalı', en: 'Stop completely against the body' },
          { tr: 'Ritmi korumak için tellere değmeden havadan hareket etmeli', en: 'Keep moving through the air without hitting strings' },
          { tr: 'Hızlıca iki kez yukarı vurmalı', en: 'Double-strum upward' },
        ],
        correctIndex: 1,
        explanation: {
          tr: 'Boş vuruşta elin sürekli hareket etmesi ritmin hızlanmasını veya yavaşlamasını önler.',
          en: 'Continuous pendulum motion locks your internal clock in time.',
        },
      },
    ],
  },
];
