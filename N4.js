// Sakuga Swipe Card Deck: flicking a card sends the REAL outgoing card whipping off-axis with rounded leading corners,
// while Nakamura-style razor-tapered dry-brush smear wisps & curling two-tone wind ribbons trail cleanly behind it (+ ヒュン!).
(() => {
function component(fx) {
const { Spring, clamp, later, at, esc, dryBrushFangs, windRibbon, lines, ticks, wob, puff, sfx } = fx;

 const CARDS = [
  { num: '挨拶',       tag: 'aisatsu',      note: 'あいさつ',       arti: 'salam' },
  { num: '間',         tag: 'aida',         note: 'あいだ',         arti: 'antara; sela' },
  { num: '合う',       tag: 'au',           note: 'あう',           arti: 'cocok; pas; bertemu' },
  { num: '赤ちゃん',   tag: 'akachan',      note: 'あかちゃん',     arti: 'bayi' },
  { num: '上がる',     tag: 'agaru',        note: 'あがる',         arti: 'naik; meningkat' },
  { num: '赤ん坊',     tag: 'akanbou',      note: 'あかんぼう',     arti: 'bayi' },
  { num: '浅い',       tag: 'asai',         note: 'あさい',         arti: 'dangkal' },
  { num: '味',         tag: 'aji',          note: 'あじ',           arti: 'rasa' },
  { num: '遊び',       tag: 'asobi',        note: 'あそび',         arti: 'permainan; bermain' },
  { num: '集まる',     tag: 'atsumaru',     note: 'あつまる',       arti: 'berkumpul' },
  { num: '集める',     tag: 'atsumeru',     note: 'あつめる',       arti: 'mengumpulkan' },
  { num: '謝る',       tag: 'ayamaru',      note: 'あやまる',       arti: 'meminta maaf' },
  { num: '安心',       tag: 'anshin',       note: 'あんしん',       arti: 'lega; tenang; aman' },
  { num: '安全',       tag: 'anzen',        note: 'あんぜん',       arti: 'keamanan; aman' },
  { num: '案内',       tag: 'annai',        note: 'あんない',       arti: 'panduan; informasi; mengantar' },
  { num: '以下',       tag: 'ika',          note: 'いか',           arti: 'di bawah; kurang dari' },
  { num: '以外',       tag: 'igai',         note: 'いがい',         arti: 'selain; di luar' },
  { num: '医学',       tag: 'igaku',        note: 'いがく',         arti: 'ilmu kedokteran' },
  { num: '生きる',     tag: 'ikiru',        note: 'いきる',         arti: 'hidup' },
  { num: '意見',       tag: 'iken',         note: 'いけん',         arti: 'pendapat; opini' },
  { num: '石',         tag: 'ishi',         note: 'いし',           arti: 'batu' },
  { num: '以上',       tag: 'ijou',         note: 'いじょう',       arti: 'lebih dari; di atas; itu saja; sekian' },
  { num: '急ぐ',       tag: 'isogu',        note: 'いそぐ',         arti: 'terburu-buru; bergegas' },
  { num: '一度',       tag: 'ichido',       note: 'いちど',         arti: 'satu kali' },
  { num: '一生懸命',   tag: 'isshoukenmei', note: 'いっしょうけんめい', arti: 'sekuat tenaga; bersungguh-sungguh' },
  { num: '糸',         tag: 'ito',          note: 'いと',           arti: 'benang' },
  { num: '以内',       tag: 'inai',         note: 'いない',         arti: 'dalam batas; tidak lebih dari' },
  { num: '田舎',       tag: 'inaka',        note: 'いなか',         arti: 'kampung halaman; pedesaan' },
  { num: '祈る',       tag: 'inoru',        note: 'いのる',         arti: 'berdoa; memohon' },
  { num: '祝う',       tag: 'iwau',         note: 'いわう',         arti: 'merayakan' },
  { num: '植える',     tag: 'ueru',         note: 'うえる',         arti: 'menanam' },
  { num: '受付',       tag: 'uketsuke',     note: 'うけつけ',       arti: 'resepsionis; loket pendaftaran; penerimaan tamu' },
  { num: '受ける',     tag: 'ukeru',        note: 'うける',         arti: 'menerima; mengikuti (ujian)' },
  { num: '動く',       tag: 'ugoku',        note: 'うごく',         arti: 'bergerak' },
  { num: '打つ',       tag: 'utsu',         note: 'うつ',           arti: 'memukul; mengetik; mengirim' },
  { num: '美しい',     tag: 'utsukushii',   note: 'うつくしい',     arti: 'indah; cantik' },
  { num: '写す',       tag: 'utsusu',       note: 'うつす',         arti: 'menyalin; memotret' },
  { num: '移る',       tag: 'utsuru',       note: 'うつる',         arti: 'pindah (tempat/tinggal)' },
  { num: '腕',         tag: 'ude',          note: 'うで',           arti: 'lengan' },
  { num: '裏',         tag: 'ura',          note: 'うら',           arti: 'bagian belakang; balik' },
  { num: '売り場',     tag: 'uriba',        note: 'うりば',         arti: 'bagian/konter penjualan' },
  { num: '歌う',       tag: 'utau',         note: 'うたう',         arti: 'bernyanyi' },
  { num: '生まれる',   tag: 'umareru',      note: 'うまれる',       arti: 'lahir' },
  { num: '売る',       tag: 'uru',          note: 'うる',           arti: 'menjual' },
  { num: '薄い',       tag: 'usui',         note: 'うすい',         arti: 'tipis; encer/tawar (rasa/warna)' },
  { num: '置く',       tag: 'oku',          note: 'おく',           arti: 'meletakkan; menaruh' },
  { num: '覚える',     tag: 'oboeru',       note: 'おぼえる',       arti: 'mengingat; menghafal' },
  { num: '泳ぐ',       tag: 'oyogu',        note: 'およぐ',         arti: 'berenang' },
  { num: '降りる',     tag: 'oriru',        note: 'おりる',         arti: 'turun (kendaraan/tangga)' },
  { num: '終わる',     tag: 'owaru',        note: 'おわる',         arti: 'selesai; berakhir' },
  { num: '返す',       tag: 'kaesu',        note: 'かえす',         arti: 'mengembalikan' },
  { num: '変わる',     tag: 'kawaru',       note: 'かわる',         arti: 'berubah' },
  { num: '変える',     tag: 'kaeru',        note: 'かえる',         arti: 'mengubah; mengganti' },
  { num: '決まる',     tag: 'kimaru',       note: 'きまる',         arti: 'ditetapkan; diputuskan' },
  { num: '決める',     tag: 'kimeru',       note: 'きめる',         arti: 'memutuskan; menentukan' },
  { num: '壊れる',     tag: 'kowareru',     note: 'こわれる',       arti: 'rusak; pecah' },
  { num: '壊す',       tag: 'kowasu',       note: 'こわす',         arti: 'merusak; menghancurkan' },
  { num: '経験',       tag: 'keiken',       note: 'けいけん',       arti: 'pengalaman' },
  { num: '理由',       tag: 'riyuu',        note: 'りゆう',         arti: 'alasan' },
  { num: '社会',       tag: 'shakai',       note: 'しゃかい',       arti: 'masyarakat; sosial' },
  { num: '文化',       tag: 'bunka',        note: 'ぶんか',         arti: 'budaya' },
  { num: '習慣',       tag: 'shuukan',      note: 'しゅうかん',     arti: 'kebiasaan' },
  { num: '必要',       tag: 'hitsuyou',     note: 'ひつよう',       arti: 'perlu; kebutuhan' },
  { num: '運転',       tag: 'unten',        note: 'うんてん',       arti: 'menyetir; mengemudi' },
  { num: '運動',       tag: 'undou',        note: 'うんどう',       arti: 'olahraga; gerakan' },
  { num: '運動場',     tag: 'undoujou',     note: 'うんどうじょう', arti: 'lapangan olahraga' },
  { num: '映画館',     tag: 'eigakan',      note: 'えいがかん',     arti: 'bioskop' },
  { num: '英語',       tag: 'eigo',         note: 'えいご',         arti: 'bahasa Inggris' },
  { num: '枝',         tag: 'eda',          note: 'えだ',           arti: 'ranting; cabang pohon' },
  { num: '選ぶ',       tag: 'erabu',        note: 'えらぶ',         arti: 'memilih' },
  { num: '遠慮',       tag: 'enryo',        note: 'えんりょ',       arti: 'sungkan; menahan diri' },
  { num: 'お祝い',     tag: 'oiwai',        note: 'おいわい',       arti: 'perayaan; ucapan selamat' },
  { num: 'お菓子',     tag: 'okashi',       note: 'おかし',         arti: 'kue; camilan manis' },
  { num: '起きる',     tag: 'okiru',        note: 'おきる',         arti: 'bangun; terjadi' },
  { num: '送る',       tag: 'okuru',        note: 'おくる',         arti: 'mengirim; mengantar' },
  { num: '遅れる',     tag: 'okureru',      note: 'おくれる',       arti: 'terlambat' },
  { num: '起こす',     tag: 'okosu',        note: 'おこす',         arti: 'membangunkan; menyebabkan' },
  { num: '怒る',       tag: 'okoru',        note: 'おこる',         arti: 'marah' },
  { num: '押し入れ',   tag: 'oshiire',      note: 'おしいれ',       arti: 'lemari dinding ala Jepang' },
  { num: '押す',       tag: 'osu',          note: 'おす',           arti: 'menekan; mendorong' },
  { num: '教える',     tag: 'oshieru',      note: 'おしえる',       arti: 'mengajar; memberi tahu' },
  { num: 'おしゃれ',   tag: 'oshare',       note: 'おしゃれ',       arti: 'modis; bergaya' },
  { num: '音',         tag: 'oto',          note: 'おと',           arti: 'suara; bunyi' },
  { num: '落とす',     tag: 'otosu',        note: 'おとす',         arti: 'menjatuhkan; menghilangkan' },
  { num: '落ちる',     tag: 'ochiru',       note: 'おちる',         arti: 'jatuh; gagal' },
  { num: 'お釣り',     tag: 'otsuri',       note: 'おつり',         arti: 'uang kembalian' },
  { num: '踊り',       tag: 'odori',        note: 'おどり',         arti: 'tarian' },
  { num: '踊る',       tag: 'odoru',        note: 'おどる',         arti: 'menari' },
  { num: '驚く',       tag: 'odoroku',      note: 'おどろく',       arti: 'terkejut; heran' },
  { num: '同じ',       tag: 'onaji',        note: 'おなじ',         arti: 'sama' },
  { num: 'お祭り',     tag: 'omatsuri',     note: 'おまつり',       arti: 'festival; perayaan' },
  { num: 'お土産',     tag: 'omiyage',      note: 'おみやげ',       arti: 'oleh-oleh; buah tangan' },
  { num: '思い出す',   tag: 'omoidasu',     note: 'おもいだす',     arti: 'teringat kembali' },
  { num: '思う',       tag: 'omou',         note: 'おもう',         arti: 'berpikir; merasa' },
  { num: 'おもちゃ',   tag: 'omocha',       note: 'おもちゃ',       arti: 'mainan' },
  { num: '表',         tag: 'omote',        note: 'おもて',         arti: 'bagian depan; permukaan luar' },
  { num: 'お礼',       tag: 'orei',         note: 'おれい',         arti: 'ucapan terima kasih; balasan jasa/budi' },
  { num: '折れる',     tag: 'oreru',        note: 'おれる',         arti: 'patah; terlipat' },
  { num: '折る',       tag: 'oru',          note: 'おる',           arti: 'mematahkan; melipat' },
  { num: '音楽',       tag: 'ongaku',       note: 'おんがく',       arti: 'musik' },
  { num: '温泉',       tag: 'onsen',        note: 'おんせん',       arti: 'pemandian air panas' },
  { num: '火事',       tag: 'kaji',         note: 'かじ',           arti: 'kebakaran' },
  { num: 'ガス',       tag: 'gasu',         note: 'ガス',           arti: 'gas' },
  { num: '堅い',       tag: 'katai',        note: 'かたい',         arti: 'teguh; kaku; keras (prinsip/tulisan)' },
  { num: '硬い',       tag: 'katai',        note: 'かたい',         arti: 'keras (benda padat)' },
  { num: '形',         tag: 'katachi',      note: 'かたち',         arti: 'bentuk' },
  { num: '片付ける',   tag: 'katadzukeru',  note: 'かたづける',     arti: 'merapikan; membereskan' },
  { num: '課長',       tag: 'kachou',       note: 'かちょう',       arti: 'kepala seksi / manajer bagian' },
  { num: '勝つ',       tag: 'katsu',        note: 'かつ',           arti: 'menang; memenangkan' },
  { num: '家事',       tag: 'kaji',         note: 'かじ',           arti: 'pekerjaan rumah tangga' },
  { num: '風',         tag: 'kaze',         note: 'かぜ',           arti: 'angin' },
  { num: '家族',       tag: 'kazoku',       note: 'かぞく',         arti: 'keluarga' },
  { num: '片道',       tag: 'katamichi',    note: 'かたみち',       arti: 'sekali jalan' },
  { num: '借りる',     tag: 'kariru',       note: 'かりる',         arti: 'meminjam; menyewa' },
  { num: '軽い',       tag: 'karui',        note: 'かるい',         arti: 'ringan' },
  { num: '川',         tag: 'kawa',         note: 'かわ',           arti: 'sungai' },
  { num: '海岸',       tag: 'kaigan',       note: 'かいがん',       arti: 'pantai; pesisir' },
  { num: '会議',       tag: 'kaigi',        note: 'かいぎ',         arti: 'rapat; pertemuan' },
  { num: '会場',       tag: 'kaijou',       note: 'かいじょう',     arti: 'tempat acara; aula' },
  { num: '会社',       tag: 'kaisha',       note: 'かいしゃ',       arti: 'perusahaan; kantor' },
  { num: '階段',       tag: 'kaidan',       note: 'かいだん',       arti: 'tangga' },
  { num: '買い物',     tag: 'kaimono',      note: 'かいもの',       arti: 'belanja' },
  { num: '帰り',       tag: 'kaeri',        note: 'かえり',         arti: 'kepulangan; perjalanan pulang' },
  { num: '帰る',       tag: 'kaeru',        note: 'かえる',         arti: 'pulang' },
  { num: '顔',         tag: 'kao',          note: 'かお',           arti: 'wajah; muka' },
  { num: 'かかる',     tag: 'kakaru',       note: 'かかる',         arti: 'memakan (waktu/biaya); menggantung' },
  { num: '鍵',         tag: 'kagi',         note: 'かぎ',           arti: 'kunci' },
  { num: '書く',       tag: 'kaku',         note: 'かく',           arti: 'menulis' },
  { num: '学生',       tag: 'gakusei',      note: 'がくせい',       arti: 'siswa; mahasiswa' },
  { num: '掛ける',     tag: 'kakeru',       note: 'かける',         arti: 'menggantung; menelepon; memakai (kacamata)' },
  { num: '傘',         tag: 'kasa',         note: 'かさ',           arti: 'payung' },
  { num: '貸す',       tag: 'kasu',         note: 'かす',           arti: 'meminjamkan; menyewakan' },
  { num: '風邪',       tag: 'kaze',         note: 'かぜ',           arti: 'masuk angin; pilek' },
  { num: '方',         tag: 'kata',         note: 'かた',           arti: 'orang (sopan); cara' },
  { num: '学校',       tag: 'gakkou',       note: 'がっこう',       arti: 'sekolah' },
  { num: 'カップ',     tag: 'kappu',        note: 'カップ',         arti: 'cangkir; gelas' },
  { num: '家庭',       tag: 'katei',        note: 'かてい',         arti: 'rumah tangga; keluarga' },
  { num: '角',         tag: 'kado',         note: 'かど',           arti: 'sudut; tikungan' },
  { num: '神奈川',     tag: 'kanagawa',     note: 'かながわ',       arti: 'Kanagawa (nama prefektur)' },
  { num: '家内',       tag: 'kanai',        note: 'かない',         arti: 'istri (sendiri)' },
  { num: '悲しい',     tag: 'kanashii',     note: 'かなしい',       arti: 'sedih' },
  { num: '必ず',       tag: 'kanarazu',     note: 'かならず',       arti: 'pasti; selalu' },
  { num: '彼',         tag: 'kare',         note: 'かれ',           arti: 'dia (laki-laki); pacar pria' },
  { num: '彼女',       tag: 'kanojo',       note: 'かのじょ',       arti: 'dia (perempuan); pacar wanita' },
  { num: '壁',         tag: 'kabe',         note: 'かべ',           arti: 'dinding; tembok' },
  { num: '構う',       tag: 'kamau',        note: 'かまう',         arti: 'peduli; keberatan' },
  { num: '髪',         tag: 'kami',         note: 'かみ',           arti: 'rambut' },
  { num: '噛む',       tag: 'kamu',         note: 'かむ',           arti: 'menggigit; mengunyah' },
  { num: '通う',       tag: 'kayou',        note: 'かよう',         arti: 'pulang-pergi ke tempat rutin (sekolah/kerja)' },
  { num: 'ガラス',     tag: 'garasu',       note: 'ガラス',         arti: 'kaca' },
  { num: '彼ら',       tag: 'karera',       note: 'かれら',         arti: 'mereka' },
  { num: '乾く',       tag: 'kawaku',       note: 'かわく',         arti: 'mengering; haus' },
  { num: '代わり',     tag: 'kawari',       note: 'かわり',         arti: 'pengganti; sebagai ganti' },
  { num: '考える',     tag: 'kangaeru',     note: 'かんがえる',     arti: 'berpikir; mempertimbangkan' },
  { num: '関係',       tag: 'kankei',       note: 'かんけい',       arti: 'hubungan; kaitan' },
  { num: '看護婦',     tag: 'kangofu',      note: 'かんごふ',       arti: 'perawat' },
  { num: '簡単',       tag: 'kantan',       note: 'かんたん',       arti: 'sederhana; mudah' },
  { num: '気',         tag: 'ki',           note: 'き',             arti: 'perasaan; semangat; perhatian' },
  { num: '機会',       tag: 'kikai',        note: 'きかい',         arti: 'kesempatan; peluang' },
  { num: '危険',       tag: 'kiken',        note: 'きけん',         arti: 'bahaya; berbahaya' },
  { num: '聞こえる',   tag: 'kikoeru',      note: 'きこえる',       arti: 'terdengar' },
  { num: '汽車',       tag: 'kisha',        note: 'きしゃ',         arti: 'kereta api' },
  { num: '技術',       tag: 'gijutsu',      note: 'ぎじゅつ',       arti: 'teknik; teknologi; keterampilan teknis' },
  { num: '季節',       tag: 'kisetsu',      note: 'きせつ',         arti: 'musim' },
  { num: '規則',       tag: 'kisoku',       note: 'きそく',         arti: 'aturan; peraturan; tata tertib' },
  { num: 'きっと',     tag: 'kitto',        note: 'きっと',         arti: 'pasti; tentu saja' },
  { num: '絹',         tag: 'kinu',         note: 'きぬ',           arti: 'sutra; kain sutra' },
  { num: '厳しい',     tag: 'kibishii',     note: 'きびしい',       arti: 'ketat; keras; berat; tegas' },
  { num: '気分',       tag: 'kibun',        note: 'きぶん',         arti: 'suasana hati; kondisi perasaan' },
  { num: '着物',       tag: 'kimono',       note: 'きもの',         arti: 'kimono; pakaian tradisional Jepang' },
  { num: '客',         tag: 'kyaku',        note: 'きゃく',         arti: 'tamu; pelanggan' },
  { num: '急',         tag: 'kyuu',         note: 'きゅう',         arti: 'mendadak; darurat; terjal; segera' },
  { num: '急行',       tag: 'kyuukou',      note: 'きゅうこう',     arti: 'kereta ekspres' },
  { num: '教育',       tag: 'kyouiku',      note: 'きょういく',     arti: 'pendidikan; edukasi; pengajaran' },
  { num: '教会',       tag: 'kyoukai',      note: 'きょうかい',     arti: 'gereja' },
  { num: '興味',       tag: 'kyoumi',       note: 'きょうみ',       arti: 'minat; ketertarikan' },
  { num: '近く',       tag: 'chikaku',      note: 'ちかく',         arti: 'dekat; sekitar' },
  { num: '近所',       tag: 'kinjo',        note: 'きんじょ',       arti: 'tetangga; sekitar rumah; lingkungan sekitar' },
  { num: '具合',       tag: 'guai',         note: 'ぐあい',         arti: 'kondisi; keadaan' },
  { num: '空気',       tag: 'kuuki',        note: 'くうき',         arti: 'udara; suasana' },
  { num: '空港',       tag: 'kuukou',       note: 'くうこう',       arti: 'bandara' },
  { num: '草',         tag: 'kusa',         note: 'くさ',           arti: 'rumput' },
  { num: '薬',         tag: 'kusuri',       note: 'くすり',         arti: 'obat' },
  { num: '下さい',     tag: 'kudasai',      note: 'ください',       arti: 'tolong; silakan beri' },
  { num: '果物',       tag: 'kudamono',     note: 'くだもの',       arti: 'buah-buahan' },
  { num: '口',         tag: 'kuchi',        note: 'くち',           arti: 'mulut' },
  { num: '靴',         tag: 'kutsu',        note: 'くつ',           arti: 'sepatu' },
  { num: '靴下',       tag: 'kutsushita',   note: 'くつした',       arti: 'kaus kaki' },
  { num: '国',         tag: 'kuni',         note: 'くに',           arti: 'negara; daerah asal' },
  { num: '曇り',       tag: 'kumori',       note: 'くもり',         arti: 'mendung; berawan' },
  { num: '曇る',       tag: 'kumoru',       note: 'くもる',         arti: 'menjadi mendung/berembun/berkabut' },
  { num: '暗い',       tag: 'kurai',        note: 'くらい',         arti: 'gelap' },
  { num: '暮らす',     tag: 'kurasu',       note: 'くらす',         arti: 'hidup; menjalani hari' },
  { num: 'クラス',     tag: 'kurasu',       note: 'クラス',         arti: 'kelas' },
  { num: 'グラム',     tag: 'guramu',       note: 'グラム',         arti: 'gram' },
  { num: 'くれる',     tag: 'kureru',       note: 'くれる',         arti: 'memberi (untuk saya/pihak dekat)' },
  { num: '君',         tag: 'kimi',         note: 'きみ',           arti: 'kamu (akrab/informal)' },
  { num: '計画',       tag: 'keikaku',      note: 'けいかく',       arti: 'rencana; perencanaan' },
  { num: '下',         tag: 'shita',        note: 'した',           arti: 'bawah; di bawah' },
  { num: '毛',         tag: 'ke',           note: 'け',             arti: 'bulu; rambut (badan/hewan)' },
  { num: '経済',       tag: 'keizai',       note: 'けいざい',       arti: 'ekonomi; perekonomian' },
  { num: '警察',       tag: 'keisatsu',     note: 'けいさつ',       arti: 'polisi; kepolisian' },
  { num: '景色',       tag: 'keshiki',      note: 'けしき',         arti: 'pemandangan; panorama' },
  { num: '消す',       tag: 'kesu',         note: 'けす',           arti: 'mematikan; menghapus' },
  { num: '結婚',       tag: 'kekkon',       note: 'けっこん',       arti: 'menikah; pernikahan' },
  { num: '結構',       tag: 'kekkou',       note: 'けっこう',       arti: 'cukup; lumayan; tidak perlu' },
  { num: '消える',     tag: 'kieru',        note: 'きえる',         arti: 'padam; menghilang' },
  { num: '今朝',       tag: 'kesa',         note: 'けさ',           arti: 'tadi pagi' },
  { num: '研究',       tag: 'kenkyuu',      note: 'けんきゅう',     arti: 'penelitian; riset' },
  { num: '見物',       tag: 'kenbutsu',     note: 'けんぶつ',       arti: 'melihat-lihat; tamasya' },
  { num: '込む',       tag: 'komu',         note: 'こむ',           arti: 'penuh sesak; ramai; padat' },
  { num: '子',         tag: 'ko',           note: 'こ',             arti: 'anak' },
  { num: '声',         tag: 'koe',          note: 'こえ',           arti: 'suara (manusia/hewan)' },
  { num: 'コート',     tag: 'kooto',        note: 'コート',         arti: 'mantel; lapangan' },
  { num: 'コーヒー',   tag: 'koohii',       note: 'コーヒー',       arti: 'kopi' },
  { num: 'ここ',       tag: 'koko',         note: 'ここ',           arti: 'di sini' },
  { num: '午後',       tag: 'gogo',         note: 'ごご',           arti: 'siang / sore (PM)' },
  { num: '九日',       tag: 'kokonoka',     note: 'ここのか',       arti: 'tanggal 9; 9 hari' },
  { num: '九つ',       tag: 'kokonotsu',    note: 'ここのつ',       arti: 'sembilan (buah)' },
  { num: 'ご主人',     tag: 'goshujin',     note: 'ごしゅじん',     arti: 'suami (orang lain)' },
  { num: '故障',       tag: 'koshou',       note: 'こしょう',       arti: 'kerusakan (mesin/alat); malfungsi' },
  { num: '午前',       tag: 'gozen',        note: 'ごぜん',         arti: 'pagi (AM)' },
  { num: '答える',     tag: 'kotaeru',      note: 'こたえる',       arti: 'menjawab' },
  { num: 'ご存知',     tag: 'gozonji',      note: 'ごぞんじ',       arti: 'mengetahui (hormat)' },
  { num: 'こっち',     tag: 'kotchi',       note: 'こっち',         arti: 'arah sini; sebelah sini' },
  { num: 'コップ',     tag: 'koppu',        note: 'コップ',         arti: 'gelas' },
  { num: '今年',       tag: 'kotoshi',      note: 'ことし',         arti: 'tahun ini' },
  { num: '言葉',       tag: 'kotoba',       note: 'ことば',         arti: 'kata; bahasa; ungkapan' },
  { num: '子供',       tag: 'kodomo',       note: 'こども',         arti: 'anak-anak' },
  { num: 'この',       tag: 'kono',         note: 'この',           arti: 'ini (diikuti kata benda)' },
  { num: 'ご飯',       tag: 'gohan',        note: 'ごはん',         arti: 'nasi; makanan' },
  { num: 'コピー',     tag: 'kopii',        note: 'コピー',         arti: 'salinan; fotokopi' },
  { num: '細かい',     tag: 'komakai',      note: 'こまかい',       arti: 'kecil; rinci; teliti' },
  { num: '困る',       tag: 'komaru',       note: 'こまる',         arti: 'kesulitan; bingung; kerepotan' },
  { num: '今月',       tag: 'kongetsu',     note: 'こんげつ',       arti: 'bulan ini' },
  { num: '今週',       tag: 'konshuu',      note: 'こんしゅう',     arti: 'minggu ini' },
  { num: 'こんな',     tag: 'konna',        note: 'こんな',         arti: 'seperti ini' },
  { num: '今晩',       tag: 'konban',       note: 'こんばん',       arti: 'malam ini' },
  { num: '財布',       tag: 'saifu',        note: 'さいふ',         arti: 'dompet' },
  { num: '魚',         tag: 'sakana',       note: 'さかな',         arti: 'ikan' },
  { num: '先',         tag: 'saki',         note: 'さき',           arti: 'depan; terdahulu; ujung' },
  { num: '咲く',       tag: 'saku',         note: 'さく',           arti: 'mekar / bermekaran (bunga)' },
  { num: '作文',       tag: 'sakubun',      note: 'さくぶん',       arti: 'karangan; esai pendek; tulisan komposisi' },
  { num: '刺す',       tag: 'sasu',         note: 'さす',           arti: 'menusuk; menyengat; menusukkan' },
  { num: '差す',       tag: 'sasu',         note: 'さす',           arti: 'membuka (payung); menyinari' },
  { num: '雑誌',       tag: 'zasshi',       note: 'ざっし',         arti: 'majalah' },
  { num: '砂糖',       tag: 'satou',        note: 'さとう',         arti: 'gula' },
  { num: '寒い',       tag: 'samui',        note: 'さむい',         arti: 'dingin (cuaca/udara)' },
  { num: 'さっき',     tag: 'sakki',        note: 'さっき',         arti: 'tadi; barusan' },
  { num: '散歩',       tag: 'sanpo',        note: 'さんぽ',         arti: 'jalan-jalan santai' },
  { num: '残念',       tag: 'zannen',       note: 'ざんねん',       arti: 'sayang sekali; mengecewakan' },
  { num: '試合',       tag: 'shiai',        note: 'しあい',         arti: 'pertandingan' },
  { num: '仕方',       tag: 'shikata',      note: 'しかた',         arti: 'cara; jalan keluar' },
  { num: '試験',       tag: 'shiken',       note: 'しけん',         arti: 'ujian; tes' },
  { num: '事故',       tag: 'jiko',         note: 'じこ',           arti: 'kecelakaan' },
  { num: '辞書',       tag: 'jisho',        note: 'じしょ',         arti: 'kamus' },
  { num: '静か',       tag: 'shizuka',      note: 'しずか',         arti: 'tenang; sunyi' },
  { num: '知らせる',   tag: 'shiraseru',    note: 'しらせる',       arti: 'memberi tahu; menginformasikan' },
  { num: '調べる',     tag: 'shiraberu',    note: 'しらべる',       arti: 'memeriksa; menyelidiki; mencari tahu' },
  { num: '人口',       tag: 'jinkou',       note: 'じんこう',       arti: 'populasi; jumlah penduduk' },
  { num: '心配',       tag: 'shinpai',      note: 'しんぱい',       arti: 'khawatir; cemas' },
  { num: '親切',       tag: 'shinsetsu',    note: 'しんせつ',       arti: 'ramah; baik hati' },
  { num: '水泳',       tag: 'suiei',        note: 'すいえい',       arti: 'renang' },
  { num: '水道',       tag: 'suidou',       note: 'すいどう',       arti: 'air ledeng; saluran air' },
  { num: '数学',       tag: 'suugaku',      note: 'すうがく',       arti: 'matematika' },
  { num: '過ぎる',     tag: 'sugiru',       note: 'すぎる',         arti: 'lewat; melampaui; terlalu' },
  { num: '過ごす',     tag: 'sugosu',       note: 'すごす',         arti: 'menghabiskan (waktu)' },
  { num: '進む',       tag: 'susumu',       note: 'すすむ',         arti: 'maju; berkembang' },
  { num: 'すっかり',   tag: 'sukkari',      note: 'すっかり',       arti: 'sepenuhnya; seluruhnya' },
  { num: 'ずっと',     tag: 'zutto',        note: 'ずっと',         arti: 'terus-menerus; jauh lebih' },
  { num: '捨てる',     tag: 'suteru',       note: 'すてる',         arti: 'membuang' },
  { num: '砂',         tag: 'suna',         note: 'すな',           arti: 'pasir' },
  { num: '滑る',       tag: 'suberu',       note: 'すべる',         arti: 'tergelincir; meluncur' },
  { num: '隅',         tag: 'sumi',         note: 'すみ',           arti: 'pojok; sudut dalam' },
  { num: '済む',       tag: 'sumu',         note: 'すむ',           arti: 'selesai; beres' },
  { num: '生活',       tag: 'seikatsu',     note: 'せいかつ',       arti: 'kehidupan sehari-hari' },
  { num: '生産',       tag: 'seisan',       note: 'せいさん',       arti: 'produksi' },
  { num: '政治',       tag: 'seiji',        note: 'せいじ',         arti: 'politik' },
  { num: '西洋',       tag: 'seiyou',       note: 'せいよう',       arti: 'negara Barat; gaya Barat' },
  { num: '世界',       tag: 'sekai',        note: 'せかい',         arti: 'dunia' },
  { num: '席',         tag: 'seki',         note: 'せき',           arti: 'kursi; tempat duduk' },
  { num: '説明',       tag: 'setsumei',     note: 'せつめい',       arti: 'penjelasan' },
  { num: '背中',       tag: 'senaka',       note: 'せなか',         arti: 'punggung' },
  { num: '線',         tag: 'sen',          note: 'せん',           arti: 'garis; jalur' },
  { num: '全然',       tag: 'zenzen',       note: 'ぜんぜん',       arti: 'sama sekali (dengan bentuk negatif)' },
  { num: '相談',       tag: 'soudan',       note: 'そうだん',       arti: 'konsultasi; berdiskusi' },
  { num: '掃除',       tag: 'souji',        note: 'そうじ',         arti: 'bersih-bersih' },
  { num: '育てる',     tag: 'sodateru',     note: 'そだてる',       arti: 'membesarkan; mengasuh' },
  { num: '卒業',       tag: 'sotsugyou',    note: 'そつぎょう',     arti: 'kelulusan; lulus' },
  { num: '祖父',       tag: 'sofu',         note: 'そふ',           arti: 'kakek (saya)' },
  { num: '祖母',       tag: 'sobo',         note: 'そぼ',           arti: 'nenek (saya)' },
  { num: 'それで',     tag: 'sorede',       note: 'それで',         arti: 'karena itu; lalu' },
  { num: 'それに',     tag: 'soreni',       note: 'それに',         arti: 'selain itu; lagipula' },
  { num: 'それとも',   tag: 'soretomo',     note: 'それとも',       arti: 'atau (pilihan)' },
  { num: 'たいてい',   tag: 'taitei',       note: 'たいてい',       arti: 'biasanya; umumnya' },
  { num: '倒れる',     tag: 'taoreru',      note: 'たおれる',       arti: 'roboh; tumbang; pingsan' },
  { num: '確か',       tag: 'tashika',      note: 'たしか',         arti: 'kalau tidak salah; pasti' },
  { num: '足す',       tag: 'tasu',         note: 'たす',           arti: 'menambah; menjumlahkan' },
  { num: '尋ねる',     tag: 'tazuneru',     note: 'たずねる',       arti: 'bertanya; menanyakan' },
  { num: '訪ねる',     tag: 'tazuneru',     note: 'たずねる',       arti: 'mengunjungi' },
  { num: '正しい',     tag: 'tadashii',     note: 'ただしい',       arti: 'benar; tepat' },
  { num: '畳',         tag: 'tatami',       note: 'たたみ',         arti: 'tikar jerami tradisional Jepang' },
  { num: '立てる',     tag: 'tateru',       note: 'たてる',         arti: 'mendirikan; menyusun (rencana)' },
  { num: '建てる',     tag: 'tateru',       note: 'たてる',         arti: 'membangun (gedung/rumah)' },
  { num: '谷',         tag: 'tani',         note: 'たに',           arti: 'lembah' },
  { num: '楽しい',     tag: 'tanoshii',     note: 'たのしい',       arti: 'menyenangkan; seru' },
  { num: '頼む',       tag: 'tanomu',       note: 'たのむ',         arti: 'meminta tolong; memesan' },
  { num: '玉子',       tag: 'tamago',       note: 'たまご',         arti: 'telur (olahan/masakan)' },
  { num: '卵',         tag: 'tamago',       note: 'たまご',         arti: 'telur' },
  { num: '足りる',     tag: 'tariru',       note: 'たりる',         arti: 'cukup; mencukupi' },
  { num: '男性',       tag: 'dansei',       note: 'だんせい',       arti: 'pria; laki-laki' },
  { num: '暖房',       tag: 'danbou',       note: 'だんぼう',       arti: 'pemanas ruangan' },
  { num: '血',         tag: 'chi',          note: 'ち',             arti: 'darah' },
  { num: '力',         tag: 'chikara',      note: 'ちから',         arti: 'tenaga; kekuatan' },
  { num: 'ちっとも',   tag: 'chittomo',     note: 'ちっとも',       arti: 'sedikit pun tidak' },
  { num: '茶色',       tag: 'chairo',       note: 'ちゃいろ',       arti: 'warna cokelat' },
  { num: '注意',       tag: 'chuui',        note: 'ちゅうい',       arti: 'perhatian; peringatan; hati-hati' },
  { num: '中学校',     tag: 'chuugakkou',   note: 'ちゅうがっこう',   arti: 'SMP (sekolah menengah pertama)' },
  { num: '地理',       tag: 'chiri',        note: 'ちり',           arti: 'geografi' },
  { num: '追う',       tag: 'ou',           note: 'おう',           arti: 'mengejar' },
  { num: '月',         tag: 'tsuki',        note: 'つき',           arti: 'bulan' },
  { num: '着く',       tag: 'tsuku',        note: 'つく',           arti: 'tiba; sampai' },
  { num: '作る',       tag: 'tsukuru',      note: 'つくる',         arti: 'membuat' },
  { num: '付ける',     tag: 'tsukeru',      note: 'つける',         arti: 'memasang; menyalakan; menempelkan' },
  { num: '都合',       tag: 'tsugou',       note: 'つごう',         arti: 'keadaan; jadwal/kesempatan' },
  { num: '伝える',     tag: 'tsutaeru',     note: 'つたえる',       arti: 'menyampaikan; meneruskan pesan' },
  { num: '続く',       tag: 'tsuzuku',      note: 'つづく',         arti: 'berlanjut; bersambung' },
  { num: '続ける',     tag: 'tsuzukeru',    note: 'つづける',       arti: 'melanjutkan; meneruskan' },
  { num: '包む',       tag: 'tsutsumu',     note: 'つつむ',         arti: 'membungkus' },
  { num: '妻',         tag: 'tsuma',        note: 'つま',           arti: 'istri (sendiri)' },
  { num: 'つもり',     tag: 'tsumori',      note: 'つもり',         arti: 'niat; maksud; rencana' },
  { num: '釣る',       tag: 'tsuru',        note: 'つる',           arti: 'memancing' },
  { num: '丁寧',       tag: 'teinei',       note: 'ていねい',       arti: 'sopan; teliti' },
  { num: '適当',       tag: 'tekitou',      note: 'てきとう',       arti: 'sesuai; seperlunya; asal-asalan' },
  { num: '手伝う',     tag: 'tetsudau',     note: 'てつだう',       arti: 'membantu' },
  { num: '展覧会',     tag: 'tenrankai',    note: 'てんらんかい',   arti: 'pameran' },
  { num: '都',         tag: 'to',           note: 'と',             arti: 'ibu kota / kota besar (seperti Tokyo)' },
  { num: '遠い',       tag: 'tooi',         note: 'とおい',         arti: 'jauh' },
  { num: '通る',       tag: 'tooru',        note: 'とおる',         arti: 'melewati; lulus (seleksi)' },
  { num: '時',         tag: 'toki',         note: 'とき',           arti: 'waktu; saat' },
  { num: '特別',       tag: 'tokubetsu',    note: 'とくべつ',       arti: 'istimewa; khusus' },
  { num: '届く',       tag: 'todoku',       note: 'とどく',         arti: 'sampai; terkirim' },
  { num: '泊まる',     tag: 'tomaru',       note: 'とまる',         arti: 'menginap' },
  { num: '止める',     tag: 'tomeru',       note: 'とめる',         arti: 'menghentikan; memarkir' },
  { num: '取り替える', tag: 'torikaeru',    note: 'とりかえる',     arti: 'menukar; mengganti' },
  { num: '泥',         tag: 'doro',         note: 'どろ',           arti: 'lumpur' },
  { num: '夏',         tag: 'natsu',        note: 'なつ',           arti: 'musim panas' },
  { num: '夏休み',     tag: 'natsuyasumi',  note: 'なつやすみ',     arti: 'libur musim panas' },
  { num: '七つ',       tag: 'nanatsu',      note: 'ななつ',         arti: 'tujuh (buah)' },
  { num: '何',         tag: 'nani',         note: 'なに',           arti: 'apa' },
  { num: '並べる',     tag: 'naraberu',     note: 'ならべる',       arti: 'menjajarkan; menata berderet' },
  { num: '並ぶ',       tag: 'narabu',       note: 'ならぶ',         arti: 'berbaris; berderet' },
  { num: '習う',       tag: 'narau',        note: 'ならう',         arti: 'belajar (dari guru/pelajaran)' },
  { num: 'なる',       tag: 'naru',         note: 'なる',           arti: 'menjadi' },
  { num: '慣れる',     tag: 'nareru',       note: 'なれる',         arti: 'terbiasa' },
  { num: '似る',       tag: 'niru',         note: 'にる',           arti: 'mirip; menyerupai' },
  { num: '逃げる',     tag: 'nigeru',       note: 'にげる',         arti: 'melarikan diri; kabur' },
  { num: '日記',       tag: 'nikki',        note: 'にっき',         arti: 'buku harian; jurnal' },
  { num: '荷物',       tag: 'nimotsu',      note: 'にもつ',         arti: 'barang bawaan; paket' },
  { num: 'ニュース',   tag: 'nyuusu',       note: 'ニュース',       arti: 'berita' },
  { num: '庭',         tag: 'niwa',         note: 'にわ',           arti: 'halaman; pekarangan' },
  { num: 'ぬぐ',       tag: 'nugu',         note: 'ぬぐ',           arti: 'melepas (pakaian/sepatu)' },
  { num: '濡れる',     tag: 'nureru',       note: 'ぬれる',         arti: 'basah' },
  { num: '眠い',       tag: 'nemui',        note: 'ねむい',         arti: 'mengantuk' },
  { num: '眠る',       tag: 'nemuru',       note: 'ねむる',         arti: 'tidur; terlelap' },
  { num: '残る',       tag: 'nokoru',       note: 'のこる',         arti: 'tersisa; tinggal' },
  { num: '乗り換える', tag: 'norikaeru',    note: 'のりかえる',     arti: 'pindah/ganti kendaraan (transfer)' },
  { num: '乗る',       tag: 'noru',         note: 'のる',           arti: 'naik (kendaraan)' },
  { num: '歯',         tag: 'ha',           note: 'は',             arti: 'gigi' },
  { num: '場合',       tag: 'baai',         note: 'ばあい',         arti: 'keadaan; situasi; kalau' },
  { num: '倍',         tag: 'bai',          note: 'ばい',           arti: 'kali lipat; ganda' },
  { num: '拝見',       tag: 'haiken',       note: 'はいけん',       arti: 'melihat/membaca (sopan/kerendahan hati)' },
  { num: '歯医者',     tag: 'haisha',       note: 'はいしゃ',       arti: 'dokter gigi' },
  { num: '入る',       tag: 'hairu',        note: 'はいる',         arti: 'masuk' },
  { num: '葉書',       tag: 'hagaki',       note: 'はがき',         arti: 'kartu pos' },
  { num: '箱',         tag: 'hako',         note: 'はこ',           arti: 'kotak; peti' },
  { num: '運ぶ',       tag: 'hakobu',       note: 'はこぶ',         arti: 'membawa; mengangkut' },
  { num: '始める',     tag: 'hajimeru',     note: 'はじめる',       arti: 'memulai' },
  { num: '始まる',     tag: 'hajimaru',     note: 'はじまる',       arti: 'dimulai' },
  { num: '場所',       tag: 'basho',        note: 'ばしょ',         arti: 'tempat; lokasi' },
  { num: '走る',       tag: 'hashiru',      note: 'はしる',         arti: 'berlari' },
  { num: 'バス',       tag: 'basu',         note: 'バス',           arti: 'bus' },
  { num: 'はず',       tag: 'hazu',         note: 'はず',           arti: 'seharusnya; mestinya' },
  { num: '恥ずかしい', tag: 'hazukashii',   note: 'はずかしい',     arti: 'malu' },
  { num: '発音',       tag: 'hatsuon',      note: 'はつおん',       arti: 'pelafalan; pengucapan' },
  { num: 'はっきり',   tag: 'hakkiri',      note: 'はっきり',       arti: 'jelas; tegas' },
  { num: '花',         tag: 'hana',         note: 'はな',           arti: 'bunga' },
  { num: '鼻',         tag: 'hana',         note: 'はな',           arti: 'hidung' },
  { num: '話',         tag: 'hanashi',      note: 'はなし',         arti: 'cerita; pembicaraan' },
  { num: '話す',       tag: 'hanasu',       note: 'はなす',         arti: 'berbicara; bercerita' },
  { num: '母',         tag: 'haha',         note: 'はは',           arti: 'ibu (saya)' },
  { num: '早い',       tag: 'hayai',        note: 'はやい',         arti: 'lebih awal / cepat (waktu)' },
  { num: '速い',       tag: 'hayai',        note: 'はやい',         arti: 'cepat (kecepatan)' },
  { num: '春',         tag: 'haru',         note: 'はる',           arti: 'musim semi' },
  { num: '貼る',       tag: 'haru',         note: 'はる',           arti: 'menempelkan' },
  { num: '晴れ',       tag: 'hare',         note: 'はれ',           arti: 'cerah' },
  { num: '晴れる',     tag: 'hareru',       note: 'はれる',         arti: 'menjadi cerah' },
  { num: '半',         tag: 'han',          note: 'はん',           arti: 'setengah' },
  { num: '晩',         tag: 'ban',          note: 'ばん',           arti: 'malam' },
  { num: '犯人',       tag: 'hannin',       note: 'はんにん',       arti: 'pelaku kejahatan' },
  { num: '日',         tag: 'hi',           note: 'ひ',             arti: 'hari; matahari' },
  { num: '火',         tag: 'hi',           note: 'ひ',             arti: 'api' },
  { num: 'ピアノ',     tag: 'piano',        note: 'ピアノ',         arti: 'piano' },
  { num: '東',         tag: 'higashi',      note: 'ひがし',         arti: 'timur' },
  { num: '光',         tag: 'hikari',       note: 'ひかり',         arti: 'cahaya; sinar' },
  { num: '光る',       tag: 'hikaru',       note: 'ひかる',         arti: 'bersinar; berkilau' },
  { num: '引き出す',   tag: 'hikidasu',     note: 'ひきだす',       arti: 'menarik keluar; mencairkan (uang)' },
  { num: '引く',       tag: 'hiku',         note: 'ひく',           arti: 'menarik' },
  { num: '弾く',       tag: 'hiku',         note: 'ひく',           arti: 'memainkan (alat musik berdawai/piano)' },
  { num: '低い',       tag: 'hikui',        note: 'ひくい',         arti: 'rendah; pendek' },
  { num: '飛行機',     tag: 'hikouki',      note: 'ひこうき',       arti: 'pesawat terbang' },
  { num: '非常に',     tag: 'hijouni',      note: 'ひじょうに',     arti: 'sangat; luar biasa' },
  { num: '美術館',     tag: 'bijutsukan',   note: 'びじゅつかん',   arti: 'museum seni' },
  { num: '人',         tag: 'hito',         note: 'ひと',           arti: 'orang' },
  { num: '一重',       tag: 'hitoe',        note: 'ひとえ',         arti: 'satu lapis; kelopak mata tunggal' },
  { num: '一人',       tag: 'hitori',       note: 'ひとり',         arti: 'satu orang; sendirian' },
  { num: '暇',         tag: 'hima',         note: 'ひま',           arti: 'waktu luang; senggang' },
  { num: '百',         tag: 'hyaku',        note: 'ひゃく',         arti: 'seratus' },
  { num: '病院',       tag: 'byouin',       note: 'びょういん',     arti: 'rumah sakit' },
  { num: '病気',       tag: 'byouki',       note: 'びょうき',       arti: 'penyakit; sakit' },
  { num: '昼',         tag: 'hiru',         note: 'ひる',           arti: 'siang hari' },
  { num: '昼間',       tag: 'hiruma',       note: 'ひるま',         arti: 'waktu siang' },
  { num: '広い',       tag: 'hiroi',        note: 'ひろい',         arti: 'luas; lebar' },
  { num: '拾う',       tag: 'hirou',        note: 'ひろう',         arti: 'memungut' },
  { num: '増える',     tag: 'fueru',        note: 'ふえる',         arti: 'bertambah; meningkat' },
  { num: '深い',       tag: 'fukai',        note: 'ふかい',         arti: 'dalam' },
  { num: '複雑',       tag: 'fukuzatsu',    note: 'ふくざつ',       arti: 'rumit; kompleks' },
  { num: '復習',       tag: 'fukushuu',     note: 'ふくしゅう',     arti: 'mengulang pelajaran; reviu' },
  { num: '部長',       tag: 'buchou',       note: 'ぶちょう',       arti: 'kepala divisi / manajer departemen' },
  { num: '普通',       tag: 'futsuu',       note: 'ふつう',         arti: 'biasa; umum; kereta lokal' },
  { num: '布団',       tag: 'futon',        note: 'ふとん',         arti: 'kasur/selimut futon Jepang' },
  { num: '舟',         tag: 'fune',         note: 'ふね',           arti: 'perahu kecil' },
  { num: '船',         tag: 'fune',         note: 'ふね',           arti: 'kapal; perahu' },
  { num: '不便',       tag: 'fuben',        note: 'ふべん',         arti: 'tidak praktis; merepotkan' },
  { num: '踏む',       tag: 'fumu',         note: 'ふむ',           arti: 'menginjak' },
  { num: '降る',       tag: 'furu',         note: 'ふる',           arti: 'turun (hujan/salju)' },
  { num: '古い',       tag: 'furui',        note: 'ふるい',         arti: 'tua; lama; kuno' },
  { num: 'プレゼント', tag: 'purezento',    note: 'プレゼント',     arti: 'hadiah; kado' },
  { num: '風呂',       tag: 'furo',         note: 'ふろ',           arti: 'bak mandi / pemandian' },
  { num: '文学',       tag: 'bungaku',      note: 'ぶんがく',       arti: 'sastra' },
  { num: '文章',       tag: 'bunshou',      note: 'ぶんしょう',     arti: 'kalimat; teks; tulisan' },
  { num: 'ページ',     tag: 'peeji',        note: 'ページ',         arti: 'halaman' },
  { num: '下手',       tag: 'heta',         note: 'へた',           arti: 'tidak mahir; payah' },
  { num: 'ベッド',     tag: 'beddo',        note: 'ベッド',         arti: 'tempat tidur' },
  { num: '変',         tag: 'hen',          note: 'へん',           arti: 'aneh; ganjil' },
  { num: '返事',       tag: 'henji',        note: 'へんじ',         arti: 'balasan; jawaban' },
  { num: '便利',       tag: 'benri',        note: 'べんり',         arti: 'praktis; memudahkan' },
  { num: '帽子',       tag: 'boushi',       note: 'ぼうし',         arti: 'topi' },
  { num: 'ボール',     tag: 'booru',        note: 'ボール',         arti: 'bola' },
  { num: '他',         tag: 'hoka',         note: 'ほか',           arti: 'yang lain; selain itu' },
  { num: '牧場',       tag: 'bokujou',      note: 'ぼくじょう',     arti: 'peternakan' },
  { num: '星',         tag: 'hoshi',        note: 'ほし',           arti: 'bintang' },
  { num: '欲しい',     tag: 'hoshii',       note: 'ほしい',         arti: 'ingin (memiliki/mendapatkan)' },
  { num: '細い',       tag: 'hosoi',        note: 'ほそい',         arti: 'tipis; ramping; halus' },
  { num: 'ボタン',     tag: 'botan',        note: 'ボタン',         arti: 'kancing; tombol' },
  { num: 'ホテル',     tag: 'hoteru',       note: 'ホテル',         arti: 'hotel' },
  { num: '褒める',     tag: 'homeru',       note: 'ほめる',         arti: 'memuji' },
  { num: '翻訳',       tag: 'honyaku',      note: 'ほんやく',       arti: 'terjemahan' },
  { num: '毎朝',       tag: 'maiasa',       note: 'まいあさ',       arti: 'setiap pagi' },
  { num: '毎月',       tag: 'maitsuki',     note: 'まいつき',       arti: 'setiap bulan' },
  { num: '毎週',       tag: 'maishuu',      note: 'まいしゅう',     arti: 'setiap minggu' },
  { num: '毎日',       tag: 'mainichi',     note: 'まいにち',       arti: 'setiap hari' },
  { num: '毎年',       tag: 'maitoshi',     note: 'まいとし',       arti: 'setiap tahun' },
  { num: '毎晩',       tag: 'maiban',       note: 'まいばん',       arti: 'setiap malam' },
  { num: '前',         tag: 'mae',          note: 'まえ',           arti: 'depan; sebelumnya' },
  { num: '曲る',       tag: 'magaru',       note: 'まがる',         arti: 'berbelok' },
  { num: '間違える',   tag: 'machigaeru',   note: 'まちがえる',     arti: 'salah; keliru' },
  { num: '待つ',       tag: 'matsu',        note: 'まつ',           arti: 'menunggu' },
  { num: '真っ直ぐ',   tag: 'massugu',      note: 'まっすぐ',       arti: 'lurus' },
  { num: 'マッチ',     tag: 'matchi',       note: 'マッチ',         arti: 'korek api' },
  { num: '窓',         tag: 'mado',         note: 'まど',           arti: 'jendela' },
  { num: '丸い',       tag: 'marui',        note: 'まるい',         arti: 'bulat; bundar' },
  { num: '万',         tag: 'man',          note: 'まん',           arti: 'sepuluh ribu (10.000)' },
  { num: '漫画',       tag: 'manga',        note: 'まんが',         arti: 'komik; manga' },
  { num: '間に合う',   tag: 'maniau',       note: 'まにあう',       arti: 'keburu; tepat waktu' },
  { num: '回る',       tag: 'mawaru',       note: 'まわる',         arti: 'berputar; berkeliling' },
  { num: '味方',       tag: 'mikata',       note: 'みかた',         arti: 'kawan; sekutu; pendukung' },
  { num: '短い',       tag: 'mijikai',      note: 'みじかい',       arti: 'pendek' },
  { num: '水',         tag: 'mizu',         note: 'みず',           arti: 'air' },
  { num: '店',         tag: 'mise',         note: 'みせ',           arti: 'toko; kedai' },
  { num: '見せる',     tag: 'miseru',       note: 'みせる',         arti: 'memperlihatkan; menunjukkan' },
  { num: '道',         tag: 'michi',        note: 'みち',           arti: 'jalan' },
  { num: '三日',       tag: 'mikka',        note: 'みっか',         arti: 'tanggal 3; 3 hari' },
  { num: '三つ',       tag: 'mittsu',       note: 'みっつ',         arti: 'tiga (buah)' },
  { num: '緑',         tag: 'midori',       note: 'みどり',         arti: 'hijau' },
  { num: '皆さん',     tag: 'minasan',      note: 'みなさん',       arti: 'semuanya; hadirin sekalian' },
  { num: '南',         tag: 'minami',       note: 'みなみ',         arti: 'selatan' },
  { num: '耳',         tag: 'mimi',         note: 'みみ',           arti: 'telinga' },
  { num: '見る',       tag: 'miru',         note: 'みる',           arti: 'melihat; menonton' },
  { num: 'みんな',     tag: 'minna',        note: 'みんな',         arti: 'semua orang; semua' },
  { num: '向かう',     tag: 'mukau',        note: 'むかう',         arti: 'menuju; menghadap ke arah' },
  { num: '迎える',     tag: 'mukaeru',      note: 'むかえる',       arti: 'menjemput; menyambut' },
  { num: '昔',         tag: 'mukashi',      note: 'むかし',         arti: 'dahulu; zaman dulu' },
  { num: '虫',         tag: 'mushi',        note: 'むし',           arti: 'serangga' },
  { num: '息子',       tag: 'musuko',       note: 'むすこ',         arti: 'anak laki-laki' },
  { num: '娘',         tag: 'musume',       note: 'むすめ',         arti: 'anak perempuan' },
  { num: '難しい',     tag: 'muzukashii',   note: 'むずかしい',     arti: 'sulit; susah' },
  { num: '村',         tag: 'mura',         note: 'むら',           arti: 'desa' },
  { num: '目',         tag: 'me',           note: 'め',             arti: 'mata' },
  { num: '眼鏡',       tag: 'megane',       note: 'めがね',         arti: 'kacamata' },
  { num: '召し上がる', tag: 'meshiagaru',   note: 'めしあがる',     arti: 'makan/minum (keigo hormat)' },
  { num: '珍しい',     tag: 'mezurashii',   note: 'めずらしい',     arti: 'langka; jarang ada; unik' },
  { num: '申し上げる', tag: 'moushiageru',  note: 'もうしあげる',   arti: 'mengatakan/menyampaikan (kenjougo)' },
  { num: '戻る',       tag: 'modoru',       note: 'もどる',         arti: 'kembali' },
  { num: '物',         tag: 'mono',         note: 'もの',           arti: 'barang; benda' },
  { num: 'もらう',     tag: 'morau',        note: 'もらう',         arti: 'menerima; mendapatkan' },
  { num: '問題',       tag: 'mondai',       note: 'もんだい',       arti: 'masalah; soal' },
  { num: '八百屋',     tag: 'yaoya',        note: 'やおや',         arti: 'toko sayur dan buah' },
  { num: '野菜',       tag: 'yasai',        note: 'やさい',         arti: 'sayuran' },
  { num: '優しい',     tag: 'yasashii',     note: 'やさしい',       arti: 'lembut; ramah; penyayang' },
  { num: '安い',       tag: 'yasui',        note: 'やすい',         arti: 'murah' },
  { num: '休み',       tag: 'yasumi',       note: 'やすみ',         arti: 'libur; istirahat' },
  { num: '休む',       tag: 'yasumu',       note: 'やすむ',         arti: 'beristirahat; libur; absen' },
  { num: '八つ',       tag: 'yattsu',       note: 'やっつ',         arti: 'delapan (buah)' },
  { num: '山',         tag: 'yama',         note: 'やま',           arti: 'gunung' },
  { num: 'やる',       tag: 'yaru',         note: 'やる',           arti: 'melakukan; memberi (kasual)' },
  { num: '夕方',       tag: 'yuugata',      note: 'ゆうがた',       arti: 'sore menjelang malam' },
  { num: '夕飯',       tag: 'yuuhan',       note: 'ゆうはん',       arti: 'makan malam' },
  { num: '郵便局',     tag: 'yuubinkyoku',  note: 'ゆうびんきょく',   arti: 'kantor pos' },
  { num: '有名',       tag: 'yuumei',       note: 'ゆうめい',       arti: 'terkenal' },
  { num: '雪',         tag: 'yuki',         note: 'ゆき',           arti: 'salju' },
  { num: 'ゆっくり',   tag: 'yukkuri',      note: 'ゆっくり',       arti: 'pelan-pelan; santai' },
  { num: '予定',       tag: 'yotei',        note: 'よてい',         arti: 'jadwal; rencana' },
  { num: '予約',       tag: 'yoyaku',       note: 'よやく',         arti: 'reservasi; pemesanan' },
  { num: '寄る',       tag: 'yoru',         note: 'よる',           arti: 'mampir' },
  { num: '夜',         tag: 'yoru',         note: 'よる',           arti: 'malam hari' },
  { num: '喜ぶ',       tag: 'yorokobu',     note: 'よろこぶ',       arti: 'bergembira; senang' },
  { num: '用意',       tag: 'youi',         note: 'ようい',         arti: 'persiapan; menyiapkan' },
  { num: '用事',       tag: 'youji',        note: 'ようじ',         arti: 'urusan; keperluan' },
  { num: '汚れる',     tag: 'yogoreru',     note: 'よごれる',       arti: 'menjadi kotor' },
  { num: '四つ',       tag: 'yottsu',       note: 'よっつ',         arti: 'empat (buah)' },
  { num: '呼ぶ',       tag: 'yobu',         note: 'よぶ',           arti: 'memanggil' },
  { num: '読む',       tag: 'yomu',         note: 'よむ',           arti: 'membaca' },
  { num: '来月',       tag: 'raigetsu',     note: 'らいげつ',       arti: 'bulan depan' },
  { num: '来週',       tag: 'raishuu',      note: 'らいしゅう',     arti: 'minggu depan' },
  { num: '来年',       tag: 'rainen',       note: 'らいねん',       arti: 'tahun depan' },
  { num: 'ラジオ',     tag: 'rajio',        note: 'ラジオ',         arti: 'radio' },
  { num: '立派',       tag: 'rippa',        note: 'りっぱ',         arti: 'megah; luar biasa; terhormat' },
  { num: '留学',       tag: 'ryuugaku',     note: 'りゅうがく',     arti: 'kuliah/studi di luar negeri' },
  { num: '両親',       tag: 'ryoushin',     note: 'りょうしん',     arti: 'orang tua' },
  { num: '料理',       tag: 'ryouri',       note: 'りょうり',       arti: 'masakan; memasak' },
  { num: '旅行',       tag: 'ryokou',       note: 'りょこう',       arti: 'perjalanan wisata; berlibur' },
  { num: '零',         tag: 'rei',          note: 'れい',           arti: 'nol (0)' },
  { num: '冷蔵庫',     tag: 'reizouko',     note: 'れいぞうこ',     arti: 'kulkas' },
  { num: '歴史',       tag: 'rekishi',      note: 'れきし',         arti: 'sejarah' },
  { num: '練習',       tag: 'renshuu',      note: 'れんしゅう',     arti: 'latihan' },
  { num: '廊下',       tag: 'rouka',        note: 'ろうか',         arti: 'lorong; koridor' },
  { num: '六日',       tag: 'muika',        note: 'むいか',         arti: 'tanggal 6; 6 hari' },
  { num: '六つ',       tag: 'muttsu',       note: 'むっつ',         arti: 'enam (buah)' },
  { num: '若い',       tag: 'wakai',        note: 'わかい',         arti: 'muda' },
  { num: '分かる',     tag: 'wakaru',       note: 'わかる',         arti: 'mengerti; paham' },
  { num: '別れる',     tag: 'wakareru',     note: 'わかれる',       arti: 'berpisah; putus' },
  { num: '忘れる',     tag: 'wasureru',     note: 'わすれる',       arti: 'melupakan' },
  { num: '私',         tag: 'watashi',      note: 'わたし',         arti: 'saya; aku' },
  { num: '渡す',       tag: 'watasu',       note: 'わたす',         arti: 'menyerahkan; memberikan' },
  { num: '渡る',       tag: 'wataru',       note: 'わたる',         arti: 'menyeberang' },
  { num: '悪い',       tag: 'warui',        note: 'わるい',         arti: 'buruk; jelek; bersalah' },
  { num: 'エスカレーター', tag: 'esukareetaa', note: 'エスカレーター', arti: 'eskalator' },
];
   

const UNIQUE_CARDS = Array.from(
  new Map(CARDS.map((item) => [`${item.num}|${item.note}`, item])).values()
);

function findCardIndexByQuery(cards, rawQuery) {
  const query = String(rawQuery ?? '').trim().toLowerCase();
  if (!query || !Array.isArray(cards)) return -1;

  const fields = ['tag', 'arti'];

  const exactIdx = cards.findIndex((card) => {
    const tag = String(card.tag ?? '').trim().toLowerCase();
    if (tag === query) return true;

    const meanings = String(card.arti ?? '')
      .toLowerCase()
      .split(';')
      .map((s) => s.trim());
    return meanings.includes(query);
  });
  if (exactIdx !== -1) return exactIdx;

  return cards.findIndex((card) =>
    fields.some((k) => String(card[k] ?? '').toLowerCase().includes(query))
  );
}

class SakugaSwipeDeck extends fx.Base {
  static css = `
  :host {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
  }
  .wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 14px;
    user-select: none;
    -webkit-user-select: none;
  }
  .tts-bar {
    display: flex;
    align-items: center;
    gap: 6px;
    z-index: 10;
  }
  .tts-bar button {
    padding: 6px 12px;
    border: 2px solid var(--sk-ink);
    border-radius: 999px;
    background: var(--sk-card);
    color: var(--sk-ink);
    font: 700 12px/1 -apple-system, "Segoe UI", system-ui, sans-serif;
    cursor: pointer;
    transition: background 0.15s, color 0.15s;
  }
  .tts-bar button.active {
    background: var(--sk-ink);
    color: #ffffff;
  }
  .search-bar {
    display: flex;
    align-items: center;
    gap: 6px;
    width: 60vw;
    max-width: 380px;
    z-index: 10;
  }
  .search-bar input {
    flex: 1;
    min-width: 0;
    padding: 7px 12px;
    border: 2px solid var(--sk-ink);
    border-radius: 999px;
    background: var(--sk-card);
    color: var(--sk-ink);
    font: 600 12px/1.2 -apple-system, "Segoe UI", system-ui, sans-serif;
  }
  .search-bar button {
    padding: 7px 13px;
    border: 2px solid var(--sk-ink);
    border-radius: 999px;
    background: var(--sk-soft);
    color: var(--sk-ink);
    font: 800 12px/1 -apple-system, "Segoe UI", system-ui, sans-serif;
    cursor: pointer;
  }
  .search-bar button:hover {
    background: #efeeff;
  }
  .counter {
    font: 700 11px/1 -apple-system, "Segoe UI", system-ui, sans-serif;
    color: var(--sk-dim);
  }
  .deck {
    position: relative;
    width: 60vw;
    max-width: 380px;
    height: 56vh;
    height: 56dvh;
    max-height: 440px;
  }
  .card {
    box-sizing: border-box;
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 24px;
    border: var(--sk-bw) solid var(--sk-ink);
    border-radius: 24px;
    background: var(--sk-card);
    color: var(--sk-ink);
    box-shadow: 5px 6px 0 var(--sk-soft);
    will-change: transform;
  }
  .card.back2 { transform: translate(0, 14px) scale(.92); z-index: 1; opacity: .95; }
  .card.back1 { transform: translate(0, 7px) scale(.96); z-index: 2; }
  .card.top { z-index: 3; cursor: grab; touch-action: none; }
  .card.top:active { cursor: grabbing; }
  .card.fly { z-index: 5; pointer-events: none; display: none; }
  .speak-btn {
    position: absolute;
    top: 14px;
    right: 14px;
    width: 36px;
    height: 36px;
    border: 2px solid var(--sk-ink);
    border-radius: 50%;
    background: var(--sk-soft);
    color: var(--sk-ink);
    font-size: 16px;
    display: grid;
    place-items: center;
    cursor: pointer;
  }
  .speak-btn:hover { background: #efeeff; }
  .num { font: 900 42px/1.1 -apple-system, "Segoe UI", system-ui, sans-serif; color: var(--sk-ink); text-align: center; }
  .tag { padding: 4px 12px; border: 2px solid var(--sk-ink); border-radius: 999px; background: var(--sk-soft); font: 800 15px/1.1 -apple-system, "Segoe UI", system-ui, sans-serif; color: var(--sk-ink); }
  .note { margin-top: 4px; font: 600 13px/1.2 -apple-system, "Segoe UI", system-ui, sans-serif; color: var(--sk-dim); text-align: center; }
  .btns { display: flex; gap: 10px; z-index: 10; }
  .btns button { padding: 8px 16px; border: 2.2px solid var(--sk-ink); border-radius: 10px; background: var(--sk-card); color: var(--sk-ink); font: 800 13px/1 -apple-system, "Segoe UI", system-ui, sans-serif; cursor: pointer; }
  .btns button:hover { background: #efeeff; }
`;

  render() {
    return `<div class="wrap">
      <div class="tts-bar" role="group" aria-label="Pilih Suara TTS">
        <button type="button" data-voice="female" class="active">♀ Perempuan</button>
        <button type="button" data-voice="male">♂ Laki-laki</button>
        <button type="button" data-voice="off"><!-- motion: https://cdn.jsdelivr.net/npm/@withicons/motion@latest/dist/motion.css + icons/microphone-off.css (data-wm plays Microphone Off’s own moves, part by part) -->
<span class="wm wm-hover wm-3d" data-wm="microphone-off">
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><defs><linearGradient id="wg-glass-microphone-off-0" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="var(--with-glass-back, #7484FF)"/><stop offset="1" stop-color="var(--with-glass-shadow, #6A45D6)"/></linearGradient><linearGradient id="wg-glass-microphone-off-1" x1="2" y1="2" x2="21" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="var(--with-glass-frost, #FFFFFF)" stop-opacity="0.5"/><stop offset="0.45" stop-color="var(--with-glass-pane, #E4E8FF)" stop-opacity="0.3"/><stop offset="1" stop-color="var(--with-glass-pane, #E4E8FF)" stop-opacity="0.16"/></linearGradient><radialGradient id="wg-glass-microphone-off-2" cx="15" cy="12" r="8" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="var(--with-glass-accent, #F2679E)" stop-opacity="0.6"/><stop offset="0.5" stop-color="var(--with-glass-accent, #F2679E)" stop-opacity="0.22"/><stop offset="1" stop-color="var(--with-glass-accent, #F2679E)" stop-opacity="0"/></radialGradient></defs><path d="M14.65 18.26L14.23 18.36L14.54 18.67ZM15.39 13.05L15.4 13.03L15.42 13.05ZM16.85 11.18L16.6 12.43L15.9 13.7L15.53 14.1L14.31 14.2L8.43 8.32L8.25 6.5L8.39 5.42L8.89 4.25L9.71 3.27L11.12 2.45L12 2.23L12.91 2.22L14.49 2.66L15.78 3.66L16.47 4.73L16.82 5.95ZM17.75 22.2L17.55 21.39L17.2 20.95L16.73 20.64L16.05 20.5L13.93 20.66L14.09 20.04L13.87 20.09L14.22 19.48L13.98 19.24L14.42 19.14L14.09 20.04L15.03 19.81L15.46 18.47L13.81 16.85L11.8 16.74L11.07 16.57L9.73 15.88L9.16 15.39L8.27 14.18L7.81 12.75L7.66 11.45L7.2 10.75L6.73 10.44L5.91 10.31L5.37 10.44L4.71 10.96L4.37 11.72L4.45 13.29L4.75 14.53L5.24 15.72L5.92 16.82L6.75 17.8L7.73 18.63L8.83 19.31L10.02 19.8L11.01 20.04L10.86 19.43L11.23 20.09L11.01 20.04L11.17 20.66L8.89 20.51L8.37 20.64L7.9 20.95L7.55 21.39L7.35 22.2L7.55 23.01L7.9 23.45L8.37 23.76L8.89 23.89L16.21 23.89L16.98 23.62L17.39 23.24L17.66 22.75ZM20.74 12.1L20.65 13.29L20.35 14.53L19.86 15.72L19.19 16.81L17.77 17.59L16.16 16.02L16.42 14.84L17.12 13.48L17.55 11.19L17.9 10.75L18.37 10.44L18.91 10.31L19.47 10.35L19.98 10.58L20.39 10.96L20.66 11.45Z" fill="var(--with-glass-shadow, #6A45D6)" fill-opacity="0.06" fill-rule="evenodd" class="wm-shadow"/><path d="M14.7 19.07L14.55 19.11L14.67 19.23ZM14.76 18.75L14.64 18.78L14.74 18.88ZM16.35 11.16L16.18 12.11L15.79 12.99L15.18 13.74L14.66 13.84L8.82 8L8.75 6.34L8.92 5.39L9.4 4.37L10.16 3.54L10.7 3.18L11.44 2.87L12.23 2.71L13.03 2.73L13.82 2.92L14.4 3.18L15.06 3.65L15.51 4.11L16.01 4.93L16.32 6.02ZM17.25 22.2L17.18 21.81L17 21.46L16.71 21.2L16.34 21.04L13.63 21.06L13.75 19.37L13.77 19.6L14.91 19.33L15.1 18.81L13.55 17.28L11.72 17.23L10.91 17.04L10.14 16.72L9.43 16.29L8.8 15.75L8.26 15.12L7.83 14.41L7.51 13.64L7.32 12.83L7.23 11.79L7 11.26L6.53 10.9L6.15 10.8L5.57 10.9L5.1 11.26L4.92 11.61L4.85 11.99L4.95 13.21L5.23 14.38L5.69 15.5L6.32 16.53L7.11 17.44L8.02 18.23L9.05 18.86L10.17 19.32L11.33 19.6L11.35 19.37L11.47 21.06L9.05 21L8.39 21.2L7.99 21.63L7.85 22.2L7.99 22.77L8.24 23.08L8.57 23.3L9.05 23.4L16.16 23.4L16.71 23.2L17 22.94L17.18 22.59ZM20.24 12.08L20.16 13.21L19.87 14.38L19.41 15.5L18.78 16.52L17.98 17.14L16.57 15.75L17.59 13.64L17.99 11.43L18.24 11.12L18.57 10.9L18.95 10.8L19.34 10.84L19.71 11L20 11.26L20.18 11.61Z" fill="var(--with-glass-shadow, #6A45D6)" fill-opacity="0.08" fill-rule="evenodd" class="wm-shadow"/><path d="M14.74 18.43L14.64 18.33L14.3 18.41L14.55 18.66L14.7 18.62ZM15.75 10.69L15.68 11.22L15.52 11.74L15.27 12.23L14.87 12.76L15.07 12.96L14.76 12.86L14.87 12.76L9.28 7.17L9.38 5.64L9.58 4.86L9.83 4.37L10.06 4.04L10.44 3.65L10.76 3.4L11.23 3.13L11.88 2.92L12.55 2.85L13.09 2.9L13.62 3.03L14.23 3.33L14.76 3.74L15.2 4.26L15.57 4.98L15.74 5.78ZM16.65 21.75L16.62 21.56L16.52 21.38L16.38 21.25L16.2 21.17L13.27 21.09L13.15 18.84L13.65 18.57L14.3 18.41L13.24 17.34L12.55 17.45L11.63 17.38L10.73 17.16L9.87 16.81L9.08 16.32L8.38 15.72L7.78 15.02L7.29 14.23L6.94 13.37L6.72 12.47L6.64 11.46L6.52 11.18L6.29 11L6.1 10.95L5.9 10.97L5.64 11.11L5.48 11.36L5.45 11.6L5.54 12.66L5.8 13.74L6.22 14.77L6.81 15.72L7.53 16.57L8.38 17.29L9.33 17.88L10.36 18.3L11.45 18.57L11.95 18.84L11.83 21.09L9.01 21.15L8.81 21.2L8.58 21.38L8.46 21.65L8.48 21.94L8.64 22.19L8.81 22.3L9.05 22.35L16.09 22.35L16.29 22.3L16.46 22.19L16.58 22.04ZM19.64 11.61L19.56 12.66L19.3 13.74L18.88 14.77L18.29 15.73L18.22 16.14L17.08 14.98L17.33 15.01L17.81 14.23L18.16 13.37L18.38 12.47L18.46 11.46L18.58 11.18L18.72 11.05L18.9 10.97L19.1 10.95L19.29 11L19.46 11.11L19.58 11.26Z" fill="url(#wg-glass-microphone-off-0)" fill-rule="evenodd" class="wm-k"/><path d="M14.74 18.43L14.64 18.33L14.3 18.41L14.55 18.66L14.7 18.62ZM15.75 10.69L15.68 11.22L15.52 11.74L15.27 12.23L14.87 12.76L15.07 12.96L14.76 12.86L14.87 12.76L9.28 7.17L9.38 5.64L9.58 4.86L9.83 4.37L10.06 4.04L10.44 3.65L10.76 3.4L11.23 3.13L11.88 2.92L12.55 2.85L13.09 2.9L13.62 3.03L14.23 3.33L14.76 3.74L15.2 4.26L15.57 4.98L15.74 5.78ZM16.65 21.75L16.62 21.56L16.52 21.38L16.38 21.25L16.2 21.17L13.27 21.09L13.15 18.84L13.65 18.57L14.3 18.41L13.24 17.34L12.55 17.45L11.63 17.38L10.73 17.16L9.87 16.81L9.08 16.32L8.38 15.72L7.78 15.02L7.29 14.23L6.94 13.37L6.72 12.47L6.64 11.46L6.52 11.18L6.29 11L6.1 10.95L5.9 10.97L5.64 11.11L5.48 11.36L5.45 11.6L5.54 12.66L5.8 13.74L6.22 14.77L6.81 15.72L7.53 16.57L8.38 17.29L9.33 17.88L10.36 18.3L11.45 18.57L11.95 18.84L11.83 21.09L9.01 21.15L8.81 21.2L8.58 21.38L8.46 21.65L8.48 21.94L8.64 22.19L8.81 22.3L9.05 22.35L16.09 22.35L16.29 22.3L16.46 22.19L16.58 22.04ZM19.64 11.61L19.56 12.66L19.3 13.74L18.88 14.77L18.29 15.73L18.22 16.14L17.08 14.98L17.33 15.01L17.81 14.23L18.16 13.37L18.38 12.47L18.46 11.46L18.58 11.18L18.72 11.05L18.9 10.97L19.1 10.95L19.29 11L19.46 11.11L19.58 11.26Z" fill="url(#wg-glass-microphone-off-2)" fill-rule="evenodd" class="wm-k"/><path d="M15.5 10L15.47 5.06L15.35 4.48L15.19 4.06L14.72 3.3L14.31 2.87L13.71 2.44L13.17 2.2L12.44 2.03L11.7 2.01L11.12 2.11L10.42 2.37L9.8 2.78L9.37 3.19L9.1 3.54L8.81 4.06L8.65 4.48L8.51 5.2L8.5 6.81L14.31 12.63L14.81 12.08L15.19 11.44L15.42 10.74ZM16.4 21.2L16.35 20.91L16.21 20.65L15.99 20.45L15.72 20.33L12.9 20.3L12.9 18.33L13.16 18.31L14.33 18.02L12.85 16.53L12 16.6L11.12 16.53L10.27 16.33L9.46 15.99L8.71 15.53L8.04 14.96L7.47 14.29L7.01 13.54L6.67 12.73L6.47 11.88L6.39 10.85L6.21 10.45L5.86 10.18L5.57 10.1L5.28 10.13L4.89 10.34L4.71 10.57L4.61 10.85L4.69 12.16L4.96 13.29L5.41 14.36L6.01 15.35L6.77 16.23L7.65 16.99L8.64 17.59L9.71 18.04L10.84 18.31L11.1 18.33L11.1 20.3L8.5 20.3L8.14 20.38L7.79 20.65L7.61 21.05L7.65 21.49L7.89 21.86L8.14 22.02L8.5 22.1L15.57 22.1L15.86 22.02L16.11 21.86L16.29 21.63ZM19.39 11.07L19.31 12.16L19.04 13.29L18.59 14.36L17.99 15.35L17.55 15.86L16.28 14.59L16.53 14.29L16.99 13.54L17.33 12.73L17.53 11.88L17.65 10.71L17.89 10.34L18.14 10.18L18.43 10.1L18.72 10.13L18.99 10.25L19.21 10.45L19.35 10.71Z" fill="url(#wg-glass-microphone-off-1)" stroke="currentColor" stroke-opacity="0.5" stroke-width="0.55" stroke-linejoin="round" fill-rule="evenodd" class="wm-k"/><path d="M6.27 10.81L6.13 10.51L5.94 10.33L5.7 10.22L5.43 10.2L5.06 10.33L4.87 10.51L4.74 10.74L4.7 11L4.79 12.14L5.06 13.26L5.5 14.31L6.18 15.39L5.8 14.76L5.36 13.71L5.09 12.59L5 11.45L5.1 11.07L5.26 10.86L5.48 10.72L5.87 10.65L6.12 10.72ZM11.46 20.83L8.6 20.87L8.26 21.06L8.1 21.27L8.01 21.52L8.03 21.84L7.8 21.58L7.71 21.33L7.71 21.07L7.87 20.71L8.06 20.53L8.3 20.42L11.16 20.38L11.19 18.67L11.5 18.77ZM14.14 17.97L12.79 16.62L12 16.7L11.11 16.63L10.24 16.42L9.41 16.08L8.65 15.61L7.97 15.03L7.47 14.45L7.69 14.8L8.27 15.48L8.95 16.06L9.71 16.53L10.54 16.87L11.41 17.08L12.3 17.15L13.09 17.07L14.02 18ZM14.26 17.95L14.14 17.97L14.22 18.05L14.26 18.04ZM14.95 3.81L14.55 3.4L14.2 3.13L13.7 2.85L13.16 2.66L12.59 2.56L12.01 2.56L11.44 2.66L10.9 2.85L10.4 3.13L10.05 3.4L9.75 3.7L9.4 4.17L9.09 4.82L8.95 5.38L8.88 7.05L8.58 6.75L8.63 5.07L8.75 4.5L8.9 4.1L9.18 3.6L9.65 3.05L10.1 2.68L10.6 2.4L11.14 2.21L11.71 2.11L12.29 2.11L13 2.25L13.66 2.53L14.14 2.85L14.55 3.25L14.97 3.85ZM16.27 21.01L16.2 20.82L16.04 20.61L15.7 20.42L13.13 20.38L13.14 20.83L15.86 20.85L16.12 20.92ZM19.24 10.78L19 10.67L18.6 10.67L18.26 10.86L18.1 11.07L18.01 11.32L17.93 12.34L17.72 13.21L17.38 14.04L16.91 14.8L16.75 14.92L16.36 14.53L16.61 14.35L17.08 13.59L17.42 12.76L17.63 11.89L17.71 10.87L17.8 10.62L18.06 10.33L18.3 10.22L18.57 10.2L18.82 10.27L19.04 10.41L19.2 10.62L19.27 10.81Z" fill="var(--with-glass-shine, #FFFFFF)" fill-opacity="0.85" fill-rule="evenodd" class="wm-shine"/><path d="M3.6 3.9L20.4 20.7" fill="none" stroke="var(--with-glass-accent, #F2679E)" stroke-width="2" stroke-linecap="round" class="wm-s"/><path d="M4.3 4.6L8 8.3" fill="none" stroke="var(--with-glass-shine, #FFFFFF)" stroke-opacity="0.8" stroke-width="0.45" stroke-linecap="round" class="wm-s"/></svg>
</span> Mute </button>
      </div>
      <form class="search-bar" role="search">
        <input type="search" class="search-input" placeholder="Cari romaji atau arti..." aria-label="Cari kosakata" />
        <button type="submit">Cari</button>
      </form>
      <div class="counter" aria-live="polite">1 / ${UNIQUE_CARDS.length}</div>
      <div class="deck" part="deck">
        <div class="card back2"></div>
        <div class="card back1"></div>
        <div class="card top" tabindex="0" role="button" aria-label="Swipe card"></div>
        <div class="card fly" aria-hidden="true"></div>
      </div>
      <div class="btns">
        <button type="button" data-dir="-1">← Geser Kiri</button>
        <button type="button" data-dir="1">Geser Kanan →</button>
      </div>
    </div>`;
  }

  setup() {
    this.cTop = this.$('.card.top');
    this.cB1 = this.$('.card.back1');
    this.cB2 = this.$('.card.back2');
    this.cFly = this.$('.card.fly');
    this.counterEl = this.$('.counter');
    this.back = this.backLayer();
    this.idx = 0;
    this.voiceGender = 'female';
    this.jpVoices = [];
    this.x = new Spring(0, 340, 18);
    this.sc = new Spring(1, 380, 15);
    this.fly = null;
    this.dragging = false;
    this.lastX = 0;
    this.vx = 0;

    this.initTTS();
    this.paintCards();

    const searchForm = this.$('.search-bar');
    const searchInput = this.$('.search-input');
    searchForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const targetIdx = findCardIndexByQuery(UNIQUE_CARDS, searchInput.value);
      if (targetIdx !== -1) {
        this.idx = targetIdx;
        this.paintCards();
        this.speakCurrent();
        this.x.x = 0; this.x.v = 0; this.x.to = 0;
        this.sc.x = 0.92; this.sc.v = 2.6; this.sc.to = 1;
        this.emit('search', { index: this.idx, card: UNIQUE_CARDS[this.idx] });
      } else {
        this.x.v = 140;
        wob(at(this.cTop).x, at(this.cTop).y, { dir: 1, r: 12, life: 0.3 });
      }
    });

    this.$$('.tts-bar button').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.$$('.tts-bar button').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.voiceGender = btn.dataset.voice;
        if (this.voiceGender !== 'off') {
          this.speakCurrent();
        } else if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
        }
      });
    });

    this.cTop.addEventListener('click', (e) => {
      if (e.target.closest('.speak-btn')) {
        e.stopPropagation();
        this.speakCurrent(true);
      }
    });

    let startX = 0;
    this.cTop.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.speak-btn')) return;
      this.dragging = true;
      startX = this.lastX = e.clientX;
      this.vx = 0;
      this.cTop.setPointerCapture(e.pointerId);
    });
    this.cTop.addEventListener('pointermove', (e) => {
      if (!this.dragging) return;
      const dx = e.clientX - startX;
      this.vx = e.clientX - this.lastX;
      this.lastX = e.clientX;
      this.x.x = this.x.to = dx;
      if (Math.abs(this.vx) > 9) {
        const c = at(this.cTop), dir = Math.sign(this.vx);
        lines(c.x - dir * c.w * 0.45, c.y, { n: 2, dir: dir > 0 ? Math.PI : 0, len: 52, spread: 42, life: 0.2 });
      }
    });
    const end = () => {
      if (!this.dragging) return;
      this.dragging = false;
      if (Math.abs(this.x.x) > 58 || Math.abs(this.vx) > 13) {
        this.flick(Math.sign(this.x.x || this.vx) || 1);
      } else {
        this.x.to = 0;
      }
    };
    this.cTop.addEventListener('pointerup', end);
    this.cTop.addEventListener('pointercancel', end);
    this.cTop.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); this.flick(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); this.flick(-1); }
      else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); this.speakCurrent(true); }
    });
    this.$$('.btns button').forEach((b) => b.addEventListener('click', () => this.flick(+b.dataset.dir)));
  }

  initTTS() {
    if (!('speechSynthesis' in window)) return;
    const loadVoices = () => {
      const all = window.speechSynthesis.getVoices();
      this.jpVoices = all.filter((v) => v.lang.toLowerCase().includes('ja'));
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  speakCurrent(force = false) {
    if (!('speechSynthesis' in window)) return;
    if (this.voiceGender === 'off' && !force) return;

    const card = UNIQUE_CARDS[this.idx % UNIQUE_CARDS.length];
    window.speechSynthesis.cancel();

    const utter = new SpeechSynthesisUtterance(card.note);
    utter.lang = 'ja-JP';
    utter.rate = 0.95;

    const maleHints = ['ichiro', 'keita', 'naoki', 'otoya', 'male', 'man', 'daichi', 'takeshi'];
    const femaleHints = ['haruka', 'nanami', 'ayumi', 'kyoko', 'female', 'woman', 'sayaka', 'mizuki'];
    const gender = this.voiceGender === 'off' ? 'female' : this.voiceGender;

    const hints = gender === 'male' ? maleHints : femaleHints;
    let matchedVoice = this.jpVoices.find((v) =>
      hints.some((h) => v.name.toLowerCase().includes(h))
    );

    if (!matchedVoice && this.jpVoices.length > 0) {
      matchedVoice = this.jpVoices[0];
      utter.pitch = gender === 'male' ? 0.72 : 1.15;
    } else {
      utter.pitch = 1.0;
    }

    if (matchedVoice) utter.voice = matchedVoice;
    window.speechSynthesis.speak(utter);
  }

  paintCard(el, card, isTop = false) {
    const speaker = isTop ? `<button type="button" class="speak-btn" title="Putar suara" aria-label="Putar suara"><!-- motion: https://cdn.jsdelivr.net/npm/@withicons/motion@latest/dist/motion.css + icons/trumpet.css (data-wm plays Trumpet’s own moves, part by part) -->
<span class="wm wm-hover wm-3d" data-wm="trumpet">
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><defs><linearGradient id="wg-glass-trumpet-0" x1="1.63" y1="4.12" x2="22.9" y2="19.09" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="var(--with-glass-back, #7484FF)"/><stop offset="1" stop-color="var(--with-glass-shadow, #6A45D6)"/></linearGradient><radialGradient id="wg-glass-trumpet-1" cx="15.12" cy="13.2" r="8" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="var(--with-glass-accent, #F2679E)" stop-opacity="0.6"/><stop offset="0.5" stop-color="var(--with-glass-accent, #F2679E)" stop-opacity="0.22"/><stop offset="1" stop-color="var(--with-glass-accent, #F2679E)" stop-opacity="0"/></radialGradient><linearGradient id="wg-glass-trumpet-2" x1="1.63" y1="4.12" x2="22.9" y2="19.09" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="var(--with-glass-c2, #F5B93A)"/><stop offset="1" stop-color="var(--with-glass-c4, #FF8A3D)"/></linearGradient><linearGradient id="wg-glass-trumpet-3" x1="1.63" y1="4.12" x2="20.9" y2="17.09" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="var(--with-glass-frost, #FFFFFF)" stop-opacity="0.6"/><stop offset="0.4" stop-color="var(--with-glass-pane, #E4E8FF)" stop-opacity="0.55"/><stop offset="1" stop-color="var(--with-glass-pane, #E4E8FF)" stop-opacity="0.42"/></linearGradient><linearGradient id="wg-glass-trumpet-4" x1="1.63" y1="4.12" x2="20.9" y2="17.09" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="var(--with-glass-c2, #F5B93A)" stop-opacity="0.55"/><stop offset="1" stop-color="var(--with-glass-c2, #F5B93A)" stop-opacity="0.85"/></linearGradient></defs><path d="M2.63 12.72L2.73 11.62L2.73 13.04ZM3.44 10.62L3.53 10.54L3.54 10.69ZM3.61 10.74L3.63 10.69L3.63 10.75ZM3.61 13.92L3.63 13.91L3.63 13.97ZM3.63 11.82L3.63 12.9L3.49 12.33ZM4.88 13.73L4.81 13.66L4.84 13.76ZM4.76 11.06L4.79 10.88L4.88 10.93ZM5.16 12.83L4.99 12.88ZM5.18 11.83L4.97 11.77L5.11 11.87ZM8.12 10.62L8.07 7.09ZM9.03 7.14L8.95 7.2L8.96 10.62ZM10.47 10.62L10.42 7.09ZM11.38 7.14L11.3 7.2L11.31 10.62ZM12.82 10.62L12.77 7.09ZM13.49 14.39L13.4 14.53L13.32 13.91L8.49 13.91L8.53 15.94L8.78 16.1L13.3 16.09L13.49 15.87ZM13.73 7.14L13.65 7.2L13.66 10.62ZM14.39 15.34L14.39 14.58L13.54 14.18L13.68 14.87ZM15.14 11.8L15.18 11.74L15.18 11.79ZM15.14 12.86L15.18 12.87L15.18 12.92ZM15.05 14.73L14.85 14.6L14.98 14.35L15.28 14.51L15.28 14.7ZM22.3 17.03L22.29 7.36L21.99 6.2L21.66 5.86L21.23 5.69L20.64 5.72L19.66 6.23L18.55 7.9L17.73 8.75L16.8 9.42L15.47 9.96L15.5 10.03L14.54 10.54L14.54 7.24L14.67 7.25L14.81 6.91L14.87 6.41L14.8 5.96L14.52 5.43L14.1 5.06L13.19 4.82L12.64 4.93L12.06 5.34L11.31 4.88L10.84 4.82L10.29 4.93L9.71 5.34L8.96 4.88L8.49 4.82L7.94 4.93L7.45 5.24L7.13 5.63L6.91 6.46L7.01 7.03L7.24 7.26L7.24 10.75L5.06 10.69L5.01 10.8L5.04 10.64L4.81 10.79L5.01 10.63L4.65 10.16L4.51 10.26L3.65 9.69L2.95 9.58L2.23 9.91L1.83 10.68L1.83 13.98L2.08 14.57L2.56 14.97L2.95 15.08L3.65 14.97L4.48 14.4L4.61 14.5L5.01 14.03L4.88 13.92L5.04 14.02L5.01 13.87L5.05 13.97L5.77 13.92L5.73 15.89L5.99 17.08L6.23 17.53L6.88 18.24L7.81 18.74L8.77 18.9L13.24 18.9L14.46 18.64L15.3 18.09L15.92 17.3L16.24 16.36L16.27 14.98L17.19 15.49L17.98 16.14L18.55 16.76L19.66 18.43L20.68 18.95L21.09 18.99L21.56 18.86L21.92 18.55L22.22 17.87Z" fill="var(--with-glass-shadow, #6A45D6)" fill-opacity="0.06" class="wm-shadow"/><path d="M3.98 13.27L3.94 13.3L3.95 13.31ZM3.94 11.37L3.98 11.33L4.01 11.42ZM4.39 13.35L4.29 13.29L4.34 13.38ZM4.34 11.34L4.36 11.29L4.39 11.31ZM4.41 11.32L4.41 11.32L4.41 11.32ZM4.46 11.75L4.17 12.07L4.12 12.32L4.18 12.6L4.53 12.94L4.21 13.13L3.93 12.72L3.85 12.2L4.26 11.55L4.54 11.72ZM4.56 11.41L4.41 11.32ZM4.57 13.29L4.41 13.35ZM4.58 13.47L4.57 13.34ZM4.59 11.2L4.57 11.32ZM4.75 13.58L4.59 13.48ZM4.7 11.11L4.6 11.18ZM9.62 6.6L9.29 7.21L9.31 10.9L7.78 10.9L7.79 7.22L7.52 6.81L7.46 6.46L7.6 5.91L8.15 5.44L8.82 5.41L9.39 5.78L9.58 6.13ZM11.97 6.6L11.64 7.21L11.66 10.9L10.13 10.9L10.14 7.22L9.87 6.81L9.81 6.46L9.95 5.91L10.5 5.44L11.17 5.41L11.74 5.78L11.93 6.13ZM14.32 6.6L13.99 7.21L14.01 10.89L12.47 10.9L12.49 7.22L12.22 6.81L12.16 6.46L12.3 5.91L12.85 5.44L13.52 5.41L14.09 5.78L14.28 6.13ZM14.39 14.71L14.39 14.32L14.06 14L14.11 14.53ZM14.45 11.29L5.07 11.3L5.02 11.57L4.65 11.69L4.68 11.48L4.93 11.31L4.61 10.71L4.39 10.84L3.38 10.16L3 10.12L2.6 10.32L2.38 10.69L2.38 13.97L2.81 14.48L3.38 14.5L4.38 13.82L4.59 13.95L4.93 13.35L4.68 13.18L4.65 12.97L5.02 13.1L5.07 13.37L14.45 13.36ZM14.39 14.32L14.61 13.91L14.73 14.53ZM15.45 10.88L15.53 10.73L15.53 10.87ZM15.45 13.78L15.53 13.79L15.53 13.93ZM15.74 14.58L14.66 14.1L14.72 13.77L14.06 13.68L13.86 13.98L13.92 14.35L14.04 14.35L14.03 15.98L13.87 16.35L13.62 16.56L13.24 16.65L8.78 16.65L8.29 16.48L8 16.05L8 13.75L6.26 13.75L6.31 16.26L6.49 16.86L6.93 17.54L7.97 18.22L8.77 18.35L13.65 18.32L14.6 17.94L15.43 17.04L15.7 16.27ZM21.75 17.03L21.74 7.36L21.52 6.5L21.35 6.31L20.96 6.22L20.04 6.63L18.99 8.23L17.69 9.49L16.42 10.21L14.83 10.7L14.83 13.96L16.42 14.45L17.69 15.17L18.99 16.43L20.04 18.03L20.53 18.31L21.07 18.44L21.48 18.22L21.68 17.75Z" fill="var(--with-glass-shadow, #6A45D6)" fill-opacity="0.08" class="wm-shadow"/><path d="M14.39 13.39L14.21 13.52L14.27 13.48L14.25 13.73L14.39 13.82ZM15.4 14.18L15.05 14.23L14.39 13.82L14.39 15.36L14.29 15.82L14.15 16.06L13.95 16.25L13.52 16.47L13.24 16.5L8.77 16.5L8.3 16.4L8.07 16.26L7.87 16.06L7.73 15.83L7.63 15.43L7.69 13.41L6.57 13.42L6.66 15.72L6.81 16.22L7.19 16.8L7.59 17.14L8.07 17.38L8.42 17.47L13.24 17.5L13.61 17.47L14.1 17.32L14.41 17.15L14.93 16.67L15.13 16.38L15.36 15.71Z" fill="url(#wg-glass-trumpet-0)" class="wm-k"/><path d="M14.39 13.39L14.21 13.52L14.27 13.48L14.25 13.73L14.39 13.82ZM15.4 14.18L15.05 14.23L14.39 13.82L14.39 15.36L14.29 15.82L14.15 16.06L13.95 16.25L13.52 16.47L13.24 16.5L8.77 16.5L8.3 16.4L8.07 16.26L7.87 16.06L7.73 15.83L7.63 15.43L7.69 13.41L6.57 13.42L6.66 15.72L6.81 16.22L7.19 16.8L7.59 17.14L8.07 17.38L8.42 17.47L13.24 17.5L13.61 17.47L14.1 17.32L14.41 17.15L14.93 16.67L15.13 16.38L15.36 15.71Z" fill="url(#wg-glass-trumpet-1)" class="wm-k"/><path d="M4.47 10.9L4.53 10.89L4.54 10.95ZM4.55 12.71L4.47 12.76L4.53 12.78ZM14.4 11.14L5.07 11.15L5.3 11.28L4.61 11.57L4.5 11.7L4.47 11.83L4.57 12.06L5.31 12.4L5.07 12.52L14.4 12.51Z" fill="url(#wg-glass-trumpet-0)" class="wm-k"/><path d="M4.47 10.9L4.53 10.89L4.54 10.95ZM4.55 12.71L4.47 12.76L4.53 12.78ZM14.4 11.14L5.07 11.15L5.3 11.28L4.61 11.57L4.5 11.7L4.47 11.83L4.57 12.06L5.31 12.4L5.07 12.52L14.4 12.51Z" fill="url(#wg-glass-trumpet-1)" class="wm-k"/><path d="M21.4 16.53L21.39 6.87L21.34 6.47L21.23 6.19L21.15 6.1L20.99 6.07L20.68 6.16L20.29 6.38L19.77 7.25L19.27 7.94L18.61 8.66L17.91 9.26L16.91 9.88L16.08 10.22L15.32 10.42L15.18 10.22L15.18 13.44L15.32 13.25L16.08 13.45L16.91 13.78L17.91 14.4L18.61 15L19.27 15.72L19.77 16.41L20.29 17.28L20.68 17.5L20.99 17.59L21.21 17.51L21.34 17.18Z" fill="url(#wg-glass-trumpet-0)" class="wm-k"/><path d="M21.4 16.53L21.39 6.87L21.34 6.47L21.23 6.19L21.15 6.1L20.99 6.07L20.68 6.16L20.29 6.38L19.77 7.25L19.27 7.94L18.61 8.66L17.91 9.26L16.91 9.88L16.08 10.22L15.32 10.42L15.18 10.22L15.18 13.44L15.32 13.25L16.08 13.45L16.91 13.78L17.91 14.4L18.61 15L19.27 15.72L19.77 16.41L20.29 17.28L20.68 17.5L20.99 17.59L21.21 17.51L21.34 17.18Z" fill="url(#wg-glass-trumpet-1)" class="wm-k"/><path d="M4.25 10.66L3.21 9.97L2.96 9.99L2.73 10.19L2.73 13.47L2.96 13.67L3.21 13.69L4.25 13L3.95 12.82L3.79 12.66L3.61 12.37L3.49 11.83L3.61 11.3L3.81 10.99ZM4.57 10.87L4.25 10.66L4.58 10.56L4.54 10.68ZM4.54 12.99L4.58 13.1L4.25 13L4.57 12.79Z" fill="url(#wg-glass-trumpet-2)" class="wm-k"/><path d="M9.27 6.05L9.18 6.32L8.95 6.69L8.96 10.32L8.12 10.32L8.14 6.7L7.84 6.16L7.83 5.77L8.04 5.42L8.28 5.27L8.54 5.22L8.73 5.25L8.91 5.32L9.11 5.49L9.25 5.75ZM11.62 6.05L11.53 6.32L11.3 6.69L11.32 10.32L10.47 10.32L10.49 6.7L10.19 6.16L10.18 5.77L10.39 5.42L10.63 5.27L10.89 5.22L11.08 5.25L11.26 5.32L11.46 5.49L11.6 5.75ZM13.97 6.05L13.88 6.32L13.65 6.69L13.67 10.32L12.82 10.32L12.84 6.7L12.54 6.16L12.53 5.77L12.74 5.42L12.98 5.27L13.24 5.22L13.43 5.25L13.61 5.32L13.81 5.49L13.95 5.75Z" fill="url(#wg-glass-trumpet-2)" class="wm-a"/><path d="M14.88 14.56L14.88 13.28L14.38 13.15L13.67 12.72L13.67 12.43L13.33 12.43L13.29 12.68L13.27 14.69L13.11 15.08L12.84 15.3L12.44 15.4L7.77 15.38L7.46 15.22L7.31 15.08L7.16 14.76L7.13 12.44L5.53 12.44L5.53 14.56L5.56 14.96L5.74 15.54L6.05 16.06L6.47 16.48L6.99 16.79L7.57 16.97L7.97 17L12.44 17L13.04 16.92L13.42 16.79L13.78 16.6L14.1 16.35L14.37 16.06L14.59 15.72L14.75 15.35L14.85 14.96Z" fill="url(#wg-glass-trumpet-3)" stroke="currentColor" stroke-opacity="0.24" stroke-width="0.5" stroke-linejoin="round" class="wm-k"/><path d="M3.68 10.1L3.73 10.09L3.74 10.15ZM3.75 11.91L3.67 11.96L3.73 11.98ZM4.26 12.02L4.29 11.8L3.73 11.59L3.56 11.48L3.42 11.28L3.37 11.03L3.42 10.78L3.67 10.5L4.29 10.27L4.26 10.05L13.67 10.04L13.67 12.01Z" fill="url(#wg-glass-trumpet-3)" stroke="currentColor" stroke-opacity="0.24" stroke-width="0.5" stroke-linejoin="round" class="wm-k"/><path d="M20.9 15.73L20.89 6.06L20.83 5.62L20.68 5.22L20.43 5.01L20.17 4.97L19.76 5.09L19.26 5.39L18.72 6.28L18.23 6.96L17.6 7.65L16.92 8.23L16.3 8.63L15.64 8.96L14.83 9.24L14.09 9.39L14.09 12.68L14.83 12.82L15.64 13.1L16.3 13.43L16.92 13.83L17.6 14.41L18.23 15.1L18.72 15.78L19.26 16.67L19.76 16.97L20.02 17.06L20.31 17.08L20.49 17.02L20.64 16.9L20.83 16.44Z" fill="url(#wg-glass-trumpet-3)" stroke="currentColor" stroke-opacity="0.24" stroke-width="0.5" stroke-linejoin="round" class="wm-k"/><path d="M3.98 12.21L3.98 12.02L3.57 11.93L3.23 11.68L3.08 11.44L2.99 11.03L3.08 10.62L3.23 10.38L3.57 10.13L3.98 10.05L3.98 9.86L2.57 8.91L2.31 8.87L1.94 8.97L1.75 9.15L1.63 9.39L1.63 12.68L1.75 12.91L2.06 13.15L2.31 13.2L2.57 13.15Z" fill="url(#wg-glass-trumpet-3)" stroke="currentColor" stroke-opacity="0.24" stroke-width="0.5" stroke-linejoin="round" class="wm-k"/><path d="M3.98 12.21L3.98 12.02L3.57 11.93L3.23 11.68L3.08 11.44L2.99 11.03L3.08 10.62L3.23 10.38L3.57 10.13L3.98 10.05L3.98 9.86L2.57 8.91L2.31 8.87L1.94 8.97L1.75 9.15L1.63 9.39L1.63 12.68L1.75 12.91L2.06 13.15L2.31 13.2L2.57 13.15Z" fill="url(#wg-glass-trumpet-4)" class="wm-k"/><path d="M8.77 5.29L8.64 5.67L8.45 5.91L8.44 9.63L7.04 9.63L7.04 5.91L6.92 5.78L6.74 5.42L6.71 5.16L6.74 4.89L6.85 4.64L7.01 4.42L7.34 4.2L7.74 4.12L8.01 4.16L8.26 4.26L8.56 4.53L8.74 4.89ZM11.12 5.29L10.99 5.67L10.8 5.91L10.8 9.62L9.39 9.63L9.39 5.91L9.27 5.78L9.09 5.42L9.06 5.16L9.09 4.89L9.2 4.64L9.36 4.42L9.69 4.2L10.09 4.12L10.36 4.16L10.61 4.26L10.91 4.53L11.09 4.89ZM13.47 5.29L13.34 5.67L13.15 5.91L13.15 9.62L11.74 9.62L11.74 5.91L11.62 5.78L11.44 5.42L11.41 5.16L11.44 4.89L11.55 4.64L11.71 4.42L12.04 4.2L12.44 4.12L12.71 4.16L12.96 4.26L13.26 4.53L13.44 4.89Z" fill="url(#wg-glass-trumpet-3)" stroke="currentColor" stroke-opacity="0.24" stroke-width="0.5" stroke-linejoin="round" class="wm-a"/><path d="M8.77 5.29L8.64 5.67L8.45 5.91L8.44 9.63L7.04 9.63L7.04 5.91L6.92 5.78L6.74 5.42L6.71 5.16L6.74 4.89L6.85 4.64L7.01 4.42L7.34 4.2L7.74 4.12L8.01 4.16L8.26 4.26L8.56 4.53L8.74 4.89ZM11.12 5.29L10.99 5.67L10.8 5.91L10.8 9.62L9.39 9.63L9.39 5.91L9.27 5.78L9.09 5.42L9.06 5.16L9.09 4.89L9.2 4.64L9.36 4.42L9.69 4.2L10.09 4.12L10.36 4.16L10.61 4.26L10.91 4.53L11.09 4.89ZM13.47 5.29L13.34 5.67L13.15 5.91L13.15 9.62L11.74 9.62L11.74 5.91L11.62 5.78L11.44 5.42L11.41 5.16L11.44 4.89L11.55 4.64L11.71 4.42L12.04 4.2L12.44 4.12L12.71 4.16L12.96 4.26L13.26 4.53L13.44 4.89Z" fill="url(#wg-glass-trumpet-4)" class="wm-a"/><path d="M19.25 7.27L19.25 14.79" fill="none" stroke="var(--with-glass-etch, #3E3A8C)" stroke-opacity="0.4" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round" class="wm-k"/><path d="M7.05 12.5L5.61 12.5L5.66 14.95L5.83 15.5L6.21 16.09L5.96 15.4L5.91 12.95L7.05 12.95ZM13.65 12.98L13.7 13L13.67 15.16L13.49 15.59L13.33 15.75L12.97 15.92L8.28 15.95L7.89 15.87L7.69 15.75L7.41 15.39L7.37 15.28L7.59 15.42L7.98 15.5L12.67 15.47L13.03 15.3L13.19 15.14L13.37 14.71L13.4 12.55L13.35 12.53L13.6 12.51L13.59 12.79L13.87 12.96ZM14.79 13.72L14.64 13.7L13.89 13.24L13.9 12.98L14.34 13.25L14.79 13.32Z" fill="var(--with-glass-shine, #FFFFFF)" fill-opacity="0.85" class="wm-k wm-shine"/><path d="M3.72 10.13L3.73 10.09ZM3.74 11.95L3.7 11.95ZM4.02 10.58L4.03 10.54ZM13.65 10.59L13.65 10.14L4.28 10.15L4.36 10.34L3.72 10.59L3.52 10.82L3.47 11.07L3.51 11.24L3.63 11.4L3.77 11.5L3.82 11.27L4.02 11.04L4.66 10.79L4.58 10.6Z" fill="var(--with-glass-shine, #FFFFFF)" fill-opacity="0.85" class="wm-k wm-shine"/><path d="M19.33 16.61L18.97 15.99L19.4 16.65ZM20.72 5.57L20.6 5.28L20.48 5.15L20.29 5.08L20.04 5.09L19.8 5.18L19.33 5.45L18.81 6.34L18.31 7.02L17.67 7.72L16.98 8.31L16.35 8.72L15.68 9.05L15.21 9.23L14.48 9.42L14.18 9.4L14.18 12.66L14.48 12.64L14.48 9.85L14.78 9.87L15.51 9.68L16.32 9.35L17.08 8.91L17.68 8.44L18.34 7.79L19.11 6.79L19.63 5.9L20.1 5.63L20.34 5.54L20.59 5.53Z" fill="var(--with-glass-shine, #FFFFFF)" fill-opacity="0.85" class="wm-k wm-shine"/><path d="M3.92 9.93L2.52 9L2.31 8.97L2.09 9.01L1.83 9.21L1.73 9.39L1.73 12.67L1.83 12.85L1.99 13L2.03 13.02L2.03 9.84L2.13 9.66L2.39 9.46L2.61 9.41L2.82 9.45L3.65 10.01L3.82 9.96L3.9 9.99ZM3.61 12.33L3.45 12.19L3.27 11.85L3.53 12.02L3.82 12.11L3.9 12.08L3.92 12.13Z" fill="var(--with-glass-shine, #FFFFFF)" fill-opacity="0.85" class="wm-k wm-shine"/><path d="M8.51 4.8L8.28 4.7L8.04 4.67L7.69 4.74L7.38 4.94L7.23 5.14L7.14 5.36L7.11 5.61L7.14 5.85L7.44 6.35L7.43 9.59L7.13 9.59L7.14 5.9L6.84 5.4L6.81 5.16L6.84 4.91L6.93 4.69L7.17 4.42L7.49 4.25L7.74 4.22L7.98 4.25L8.21 4.35L8.48 4.58L8.64 4.9ZM10.86 4.8L10.63 4.7L10.39 4.67L10.04 4.74L9.73 4.94L9.58 5.14L9.49 5.36L9.46 5.61L9.49 5.85L9.79 6.35L9.78 9.59L9.48 9.59L9.49 5.9L9.19 5.4L9.16 5.16L9.19 4.91L9.28 4.69L9.52 4.42L9.84 4.25L10.09 4.22L10.33 4.25L10.56 4.35L10.83 4.58L10.99 4.9ZM13.21 4.8L12.98 4.7L12.74 4.67L12.39 4.74L12.08 4.94L11.93 5.14L11.84 5.36L11.81 5.61L11.84 5.85L12.14 6.35L12.13 9.59L11.83 9.59L11.84 5.9L11.54 5.4L11.51 5.16L11.54 4.91L11.63 4.69L11.87 4.42L12.19 4.25L12.44 4.22L12.68 4.25L12.91 4.35L13.18 4.58L13.34 4.9Z" fill="var(--with-glass-shine, #FFFFFF)" fill-opacity="0.85" class="wm-a wm-shine"/></svg>
</span></button>` : '';
    el.innerHTML = `${speaker}<div class="num">${esc(card.num)}</div><div class="tag">${esc(card.tag)}</div><div class="note">${esc(card.note)}</div><div class="note">${esc(card.arti)}</div>`;
  }

  paintCards() {
    const len = UNIQUE_CARDS.length;
    this.paintCard(this.cTop, UNIQUE_CARDS[this.idx % len], true);
    this.paintCard(this.cB1, UNIQUE_CARDS[(this.idx + 1) % len], false);
    this.paintCard(this.cB2, UNIQUE_CARDS[(this.idx + 2) % len], false);
    if (this.counterEl) {
      this.counterEl.textContent = `${(this.idx % len) + 1} / ${len}`;
    }
  }

  flick(dir = 1) {
    const len = UNIQUE_CARDS.length;
    const c = at(this.cTop);
    this.paintCard(this.cFly, UNIQUE_CARDS[this.idx % len], false);
    this.cFly.style.display = 'flex';
    this.fly = { t: 0, life: 0.24, dir, x0: this.x.x };

    dryBrushFangs(c.x - dir * (c.w * 0.32), c.y, c.h * 0.92, { dir, len: 148, life: 0.24 });
    windRibbon(c.x + dir * (c.w * 0.34), c.y + 34, { len: 138, ang: dir > 0 ? -0.18 : Math.PI + 0.18, curl: dir, thick: 11, life: 0.34 });
    windRibbon(c.x - dir * (c.w * 0.56), c.y - 34, { len: 86, ang: dir > 0 ? 0.14 : Math.PI - 0.14, curl: -dir, thick: 8.5, life: 0.30, layer: this.back });
    ticks(c.x + dir * (c.w * 0.62), c.y - c.h * 0.44, { dir: dir > 0 ? -0.55 : -2.6, n: 3, r: 6, len: 14, life: 0.30 });
    ticks(c.x + dir * (c.w * 0.62), c.y + c.h * 0.44, { dir: dir > 0 ? 0.55 : 2.6, n: 2, r: 6, len: 12, life: 0.28 });
    sfx('hyun', c.x + dir * 20, c.y - c.h / 2 - 46, { size: 128, rot: dir > 0 ? -0.14 : 0.14, life: 0.38 });

    this.idx = (this.idx + 1) % len;
    this.paintCards();
    this.speakCurrent();

    this.x.x = -dir * 22; this.x.v = dir * 190; this.x.to = 0;
    this.sc.x = 0.88; this.sc.v = 3.2; this.sc.to = 1;
    later(95, () => {
      const nc = at(this.cTop);
      wob(nc.x - nc.w / 2 - 10, nc.y, { dir: -1, r: 14, life: 0.35 });
      wob(nc.x + nc.w / 2 + 10, nc.y, { dir: 1, r: 14, life: 0.35 });
      puff(nc.x - dir * (nc.w * 0.42), nc.y + nc.h * 0.42, { size: 8, n: 3, vx: -dir * 18, vy: 8, life: 0.55 });
    });
    this.emit('swipe', { dir, index: this.idx, card: UNIQUE_CARDS[this.idx] });
  }

  frame(dt) {
    const x = this.x.step(dt), s = this.sc.step(dt);
    const v = this.dragging ? this.vx * 18 : this.x.v;
    const stretch = 1 + Math.min(0.24, Math.abs(v) * 0.0004);
    const rot = clamp(x * 0.09, -15, 15);
    const still = !this.dragging && Math.abs(x) < 0.2 && Math.abs(this.x.v) < 1 && Math.abs(s - 1) < 0.002;
    this.cTop.style.transform = still ? '' : `translateX(${x.toFixed(1)}px) rotate(${rot.toFixed(2)}deg) scale(${(s * stretch).toFixed(3)}, ${(s / Math.sqrt(stretch)).toFixed(3)})`;

    if (this.fly) {
      this.fly.t += dt;
      const k = clamp(this.fly.t / this.fly.life);
      if (k >= 1) {
        this.fly = null;
        this.cFly.style.display = 'none';
      } else {
        const d = this.fly.dir;
        const p = fx.out(k);
        const shrink = 1 - fx.inn(clamp((k - 0.38) / 0.62));
        const fxX = this.fly.x0 + d * p * 165;
        const fxY = -Math.sin(p * Math.PI) * 14;
        const sx = (1.18 + p * 0.22) * shrink;
        const sy = Math.max(0.05, (0.92 - p * 0.34) * shrink);
        this.cFly.style.transform = `translate(${fxX.toFixed(1)}px, ${fxY.toFixed(1)}px) rotate(${(d * (6 + p * 8)).toFixed(1)}deg) skewX(${(-d * 14 * p).toFixed(1)}deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
      }
    }
  }
}
fx.define('n4-deck', SakugaSwipeDeck);
}
// >>> sakuga core (copied from core.js by tools/build.mjs — do not edit between these markers)
// Sakuga VFX v2 Core: springs, front & back canvas layers, expanded 2D anime FX primitives, and brushed katakana lettering.
// Backwards-compatible superset of Sakuga VFX v1 (`window.SakugaFX`).
(() => {
'use strict';
// >>> words (written by trace_v2.py)
const WORDS = {"hyun":[520,271,"M36 265C10 258 2 240 6 194C9 162 16 128 31 82C34 71 34 70 41 64C44 61 48 58 48 58C48 59 51 57 53 55C58 50 67 47 69 49C71 51 70 58 67 70C58 100 45 148 46 149C47 151 122 92 138 77L142 73L146 76C150 80 158 90 159 94C161 102 142 117 104 139C78 155 71 158 76 153C78 151 45 167 42 170C39 173 35 213 37 223C40 237 55 238 78 226C97 217 110 209 140 190C155 180 155 180 153 182C152 183 152 184 153 184C153 184 154 184 154 183C155 182 178 166 179 166C182 166 177 173 167 184C161 191 160 193 166 188C171 183 168 188 161 197C123 240 64 273 36 265ZM186 226C175 222 171 211 178 208C194 201 208 194 212 192C230 186 231 185 233 179C233 176 235 169 236 163C238 157 239 151 239 151C239 150 234 152 229 155C225 158 218 162 216 164C205 170 193 165 193 155L193 150L204 144C222 134 249 122 254 122C257 122 265 127 267 130C268 133 268 134 264 145C259 160 254 173 253 175C252 176 252 176 254 176C274 169 285 167 285 169C285 170 288 170 293 169C309 168 299 175 262 191C242 199 220 210 208 218C195 227 193 228 186 226ZM332 210C327 208 317 197 315 192C311 183 315 175 323 177C327 179 329 177 346 164C385 133 418 98 439 64C443 57 453 42 456 39C458 36 452 58 449 64C447 68 449 67 451 63C452 62 453 60 454 60C455 62 438 100 428 115C426 119 422 125 419 130C407 151 382 179 354 202C343 212 339 213 332 210ZM452 200C448 197 447 195 447 187C449 172 455 165 466 164C473 164 476 166 478 172C478 176 475 190 472 194C468 200 458 202 452 200ZM467 151C466 151 466 150 466 148L466 146L465 148C456 163 475 39 485 17C487 12 491 8 496 7C516 1 523 6 517 20C516 24 514 31 513 34C506 59 482 133 479 139C476 144 475 145 475 141C475 138 474 139 471 146C469 152 468 153 467 151ZM350 95C346 94 336 93 329 92C312 91 302 89 299 86C294 82 295 68 299 68C300 68 302 67 304 67L306 66L304 65C298 64 305 58 313 58C323 58 345 66 358 74C365 79 373 88 373 90C373 91 374 92 374 93C376 95 374 95 370 94C364 92 362 93 364 95C366 97 366 97 361 97C359 97 353 96 350 95Z"]};
// <<< words
if (window.SakugaFX && window.SakugaFX.version >= 2) { window.SakugaFX.registerWords?.(WORDS); return; }
const TAU = Math.PI * 2;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const rnd = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
const out = (t) => 1 - (1 - t) ** 3, inn = (t) => t * t * t, back = (t) => 1 + 2.70158 * (t - 1) ** 3 + 1.70158 * (t - 1) ** 2;

// Live tune state (wired to window.canvasTune in the showcase)
const tune = {
  fxScale: 1.0,
  stiffness: 1.0,
  onTwos: true,
  sfxSize: 1.0,
  accent: '#ff5fa8',
  theme: 'Classic Paper',
};

// A spring: scales stiffness & damping smoothly from tune.stiffness so live Feel tuning works at 60fps.
class Spring {
  constructor(x = 0, k = 300, d = 20) { this.x = x; this.v = 0; this.to = x; this.k = k; this.d = d; }
  step(dt) {
    if (!(dt > 0)) return this.x;
    const km = tune.stiffness, dm = Math.sqrt(km);
    const k = this.k * km, d = this.d * dm;
    for (let n = Math.ceil(dt / 0.008), h = dt / n; n--;) {
      this.v += (-k * (this.x - this.to) - d * this.v) * h;
      this.x += this.v * h;
    }
    return this.x;
  }
}

// ───────── the palette ─────────
const P = { fill: '#ffffff', shade: '#b8b3ff', shadeDeep: '#8f8df7', line: '#5a4fd8', accent: '#ff5fa8', ink: '#1d1a4a', sfx: ['#1d1a4a', '#ffffff'] };
const VARS = '--sk-card:#fff;--sk-ink:#1d1a4a;--sk-dim:#7e79a8;--sk-soft:#b8b3ff;--sk-pri:#8f8df7;--sk-pri-ink:#1d1a4a;--sk-acc:#ff5fa8;--sk-track:#c9cbe0;--sk-r:15px;--sk-bw:3.2px;--sk-sh:6px 7px 0 var(--sk-soft);--sk-btn-sh:var(--sk-sh);--sk-btn-line:var(--sk-ink);--sk-alt-sh:var(--sk-sh);--sk-alt-line:var(--sk-ink);--sk-tick:var(--sk-ink);--sk-fill:var(--sk-acc);--sk-on-pri:#fff;';
const pageCss = `:where(:root){${VARS}}
canvas.sakuga-fx{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483000}`;
document.head.append(Object.assign(document.createElement('style'), { textContent: pageCss }));

function findCardIndexByQuery(cards, rawQuery) {
  const query = String(rawQuery ?? '').trim().toLowerCase();
  if (!query || !Array.isArray(cards)) return -1;

  return cards.findIndex((card) => {
    if (!card) return false;
    if (typeof card === 'string') return card.toLowerCase().includes(query);
    return ['num', 'tag', 'note', 'arti'].some((k) =>
      String(card[k] ?? '').toLowerCase().includes(query)
    );
  });
}

function applyTune() {
  const root = document.documentElement.style;
  if (tune.theme === 'Manga Ink') {
    P.fill = '#ffffff';
    P.shade = '#cfd2dc';
    P.shadeDeep = '#9da2b3';
    P.line = '#181822';
    P.ink = '#111118';
    P.accent = tune.accent || '#ff5fa8';
    P.sfx = ['#111118', '#ffffff'];
    root.setProperty('--sk-ink', '#111118');
    root.setProperty('--sk-soft', '#cfd2dc');
    root.setProperty('--sk-pri', '#a5a8b8');
    root.setProperty('--sk-acc', P.accent);
    root.setProperty('--sk-dim', '#666875');
  } else {
    P.fill = '#ffffff';
    P.shade = '#b8b3ff';
    P.shadeDeep = '#8f8df7';
    P.line = '#5a4fd8';
    P.ink = '#1d1a4a';
    P.accent = tune.accent || '#ff5fa8';
    P.sfx = ['#1d1a4a', '#ffffff'];
    root.setProperty('--sk-ink', '#1d1a4a');
    root.setProperty('--sk-soft', '#b8b3ff');
    root.setProperty('--sk-pri', '#8f8df7');
    root.setProperty('--sk-acc', P.accent);
    root.setProperty('--sk-dim', '#7e79a8');
  }
  baked.clear();
}

const reduce = matchMedia('(prefers-reduced-motion: reduce)');
let calm = reduce.matches; reduce.addEventListener?.('change', (e) => { calm = e.matches; });

// ───────── layers ─────────
let g = null, dpr = 1;
const front = { c: null, g: null, live: [], dirty: false }, layers = [front];
function ensureFront() {
  if (front.c || !document.body) return;
  front.c = document.querySelector('canvas.sakuga-fx') || Object.assign(document.createElement('canvas'), { className: 'sakuga-fx' });
  if (!front.c.parentNode) { front.c.setAttribute('aria-hidden', 'true'); document.body.append(front.c); }
  front.g = front.c.getContext('2d'); size();
}
function size() { dpr = Math.min(2.5, devicePixelRatio || 1); if (front.c) { front.c.width = innerWidth * dpr; front.c.height = innerHeight * dpr; } }
addEventListener('resize', size);
function backLayer(canvas) { const L = { c: canvas, g: canvas.getContext('2d'), live: [], dirty: false }; layers.push(L); return L; }
const add = (life, draw, L) => { const p = { t: 0, life, draw }; if (!calm) { L = L || front; if (L === front) ensureFront(); L.live.push(p); start(); } return p; };
const persist = (draw, layer) => add(Infinity, draw, layer);

function tick(dt) {
  for (const L of layers) {
    if (!L.c || (!L.live.length && !L.dirty)) continue;
    let ox = scrollX, oy = scrollY;
    if (L !== front) {
      if (!L.c.isConnected) { L.live = []; L.dirty = false; continue; }
      const r = L.c.getBoundingClientRect(), w = Math.round(r.width * dpr), h = Math.round(r.height * dpr);
      if (L.c.width !== w) L.c.width = w; if (L.c.height !== h) L.c.height = h; ox += r.left; oy += r.top;
    }
    g = L.g; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, L.c.width / dpr, L.c.height / dpr);
    g.translate(-ox, -oy); g.lineJoin = g.lineCap = 'round';
    L.live = L.live.filter((p) => !p.dead && (p.t += dt) < p.life);
    for (const p of L.live) { g.save(); p.draw(p.t / p.life, p.t, dt); g.restore(); }
    L.dirty = L.live.length > 0;
  }
}

// ───────── the clock ─────────
let now = 0, last = 0, running = false;
const frames = new Set(), timers = [];
const later = (ms, f) => { timers.push({ at: now + ms / 1000, f }); start(); };
function advance(dt) {
  now += dt;
  const due = timers.filter((q) => q.at <= now).sort((a, b) => a.at - b.at);
  if (due.length) for (const q of due) timers.splice(timers.indexOf(q), 1);
  for (const q of due) q.f();
  for (const f of frames) f(dt);
  tick(dt);
}
function loop(ms) {
  if (!running) return;
  const dt = clamp((ms - last) / 1000, 0, 0.034); last = ms;
  if (!api.paused) advance(dt);
  if (!frames.size && !timers.length && layers.every((L) => !L.live.length && !L.dirty)) { running = false; return; }
  requestAnimationFrame(loop);
}
function start() { if (running) return; running = true; last = performance.now(); requestAnimationFrame(loop); }

// ───────── v1 core effects ─────────
function blob(cs, lw = 1.5, _, { lx = -1, arcs = false, deep = 1 } = {}) {
  const u = new Path2D(); for (const [x, y, r] of cs) if (r > 0.3) { u.moveTo(x + r, y); u.arc(x, y, r, 0, TAU); }
  g.save(); g.lineWidth = lw * 2; g.strokeStyle = P.line; g.stroke(u); g.restore();
  g.save(); g.clip(u); g.fillStyle = P.shade; g.fillRect(-1e4, -1e4, 2e4, 2e4); const r = cs[0] ? cs[0][2] : 8;
  g.save(); g.translate(lx * r * 0.2 * deep, -r * 0.26 * deep); g.fillStyle = P.fill; g.fill(u); g.restore();
  if (arcs) { g.strokeStyle = P.line; g.lineWidth = lw * 0.75; g.beginPath(); for (const [x, y, rr] of cs) if (rr > 3) { g.moveTo(x + Math.cos(-2.7) * rr, y + Math.sin(-2.7) * rr); g.arc(x, y, rr, -2.7, -0.5); } g.stroke(); }
  g.restore();
}
function shape(path, lw = 1.5, off = 3, fill = P.fill, stroke = P.line) {
  g.save(); g.lineWidth = lw * 2; g.strokeStyle = stroke; g.stroke(path); g.restore();
  g.save(); g.clip(path); g.fillStyle = P.shade; g.fillRect(-1e4, -1e4, 2e4, 2e4); g.translate(-off * 0.7, -off); g.fillStyle = fill; g.fill(path); g.restore();
}
function puff(x, y, { n = 5, size = 13, vx = 0, vy = -18, life = 0.8, spread = 1, layer } = {}) {
  size *= tune.fxScale;
  const lobes = Array.from({ length: n }, (_, i) => ({ a: (i / n) * TAU + rnd(0.6), d: rnd(0.25, 0.9) * size * spread, r: rnd(0.55, 1) * size, ph: rnd(TAU), sp: rnd(0.6, 1.3) }));
  lobes.unshift({ a: 0, d: 0, r: size, ph: 0, sp: 1 });
  add(life, (k, t) => {
    const grow = back(clamp(t / 0.22)), die = 1 - inn(clamp((k - 0.55) / 0.45)), px = x + vx * out(k) * life, py = y + vy * out(k) * life;
    blob(lobes.map((l) => [px + Math.cos(l.a + t * 0.9 * l.sp) * l.d * (0.5 + out(k) * 0.9), py + Math.sin(l.a + t * 0.9 * l.sp) * l.d * (0.5 + out(k) * 0.9) - out(k) * 5 * l.sp, l.r * grow * die * (1 + Math.sin(t * 9 + l.ph) * 0.05)]), 1.5, true, { lx: 0.5, arcs: size > 6.5, deep: 1.5 });
  }, layer);
}
function burst(x, y, { r = 44, spikes = 13, life = 0.34, layer } = {}) {
  r *= tune.fxScale;
  const j = Array.from({ length: spikes * 2 }, (_, i) => (i % 2 ? rnd(0.34, 0.5) : rnd(0.75, 1.15))), rot = rnd(TAU), pins = Array.from({ length: 8 }, (_, i) => ({ a: i / 8 * TAU + rnd(0.5), l: rnd(1.25, 1.75), w: rnd(0.03, 0.055) }));
  const star = (R, turn, inner = 1) => { const p = new Path2D(); j.forEach((m, i) => { const a = rot + turn + (i / j.length) * TAU, rr = R * (i % 2 ? m * inner : m); p[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr); }); p.closePath(); return p; };
  add(life, (k) => {
    const R = r * out(clamp(k / 0.3)), hollow = 1 + inn(clamp((k - 0.35) / 0.65)) * 1.3, r0 = R * 0.6 * Math.min(1.9, hollow);
    g.save(); g.fillStyle = P.accent; g.beginPath(); for (const n of pins) { const l = R * n.l; if (l <= r0) continue; g.moveTo(x + Math.cos(n.a - n.w) * r0, y + Math.sin(n.a - n.w) * r0); g.lineTo(x + Math.cos(n.a) * l, y + Math.sin(n.a) * l); g.lineTo(x + Math.cos(n.a + n.w) * r0, y + Math.sin(n.a + n.w) * r0); } g.fill(); g.restore();
    const big = star(R * 1.16, 0.19, hollow); g.save(); g.fillStyle = P.shade; g.fill(big); g.strokeStyle = P.line; g.lineWidth = 1.2; g.stroke(big); g.restore();
    shape(star(R * 0.84, 0, hollow), 1.4, 3);
  }, layer);
}
// 3D cel-shaded polyhedron primitives shared by shards(), yutaponCubes(), and pebble()
const MESH_CUBE = {
  v: [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],
  f: [[0,1,2,3],[4,7,6,5],[0,4,5,1],[2,6,7,3],[0,3,7,4],[1,5,6,2]],
};
const MESH_FRUSTUM = {
  v: [
    [-0.64,-0.82,-0.64],[0.64,-0.82,-0.64],[0.64,-0.82,0.64],[-0.64,-0.82,0.64],
    [-1.04, 0.92,-1.04],[1.04, 0.92,-1.04],[1.04, 0.92,1.04],[-1.04, 0.92,1.04],
  ],
  f: [[0,1,2,3],[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]],
};
const MESH_PYRAMID = {
  v: [
    [0.06,-1.25,0.04],
    [-0.98,0.72,-0.92],[0.96,0.72,-0.92],[0.96,0.72,0.94],[-0.98,0.72,0.94],
  ],
  f: [[1,4,3,2],[0,1,2],[0,2,3],[0,3,4],[0,4,1]],
};
function rot3(v, rx, ry, rz) {
  let [x, y, z] = v;
  let cy = Math.cos(rx), sy = Math.sin(rx); [y, z] = [y * cy - z * sy, y * sy + z * cy];
  cy = Math.cos(ry); sy = Math.sin(ry); [x, z] = [x * cy + z * sy, -x * sy + z * cy];
  cy = Math.cos(rz); sy = Math.sin(rz); [x, y] = [x * cy - y * sy, x * sy + y * cy];
  return [x, y, z];
}
const oblique = () => (Math.random() < 0.5 ? 1 : -1) * rnd(0.45, 1.05) + (Math.random() < 0.5 ? 0 : Math.PI);
function drawPoly3D(px, py, mesh, [sx, sy, sz], [rx, ry, rz], lw = 1.6, { focal = 0, zOff = 0, accent = false } = {}) {
  const tv = mesh.v.map(([vx, vy, vz]) => rot3([vx * sx, vy * sy, vz * sz], rx, ry, rz));
  const proj = (v) => {
    if (!focal) return [px + v[0], py + v[1]];
    const s = focal / Math.max(46, focal - (v[2] + zOff));
    return [px + v[0] * s, py + v[1] * s];
  };
  const pv = tv.map(proj);
  const vis = [];
  for (const idx of mesh.f) {
    const p0 = tv[idx[0]], p1 = tv[idx[1]], p2 = tv[idx[2]];
    let cx = 0, cy = 0, cz = 0;
    for (const ii of idx) { cx += tv[ii][0]; cy += tv[ii][1]; cz += tv[ii][2]; }
    const inv = 1 / idx.length; cx *= inv; cy *= inv; cz *= inv;
    const e1x = p1[0] - p0[0], e1y = p1[1] - p0[1], e1z = p1[2] - p0[2];
    const e2x = p2[0] - p0[0], e2y = p2[1] - p0[1], e2z = p2[2] - p0[2];
    let nx = e1y * e2z - e1z * e2y, ny = e1z * e2x - e1x * e2z, nz = e1x * e2y - e1y * e2x;
    const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
    if (nx * cx + ny * cy + nz * cz < 0) { nx = -nx; ny = -ny; nz = -nz; }
    if (focal) {
      const camDot = nx * (-cx) + ny * (-cy) + nz * (focal - (cz + zOff));
      if (camDot <= 0) continue;
    } else if (nz <= 0.04) continue;
    const lum = nx * -0.52 + ny * -0.68 + nz * 0.52;
    vis.push({ idx, zAvg: cz, lum });
  }
  if (!vis.length) return;
  const ranked = [...vis].sort((a, b) => b.lum - a.lum);
  const colMap = new Map();
  if (accent) {
    ranked.forEach((f, i) => colMap.set(f, i === 0 ? P.fill : P.accent));
  } else if (ranked.length === 1) {
    colMap.set(ranked[0], ranked[0].lum > 0.15 ? P.fill : P.shade);
  } else if (ranked.length === 2) {
    colMap.set(ranked[0], ranked[0].lum > 0.05 ? P.fill : P.shade);
    colMap.set(ranked[1], ranked[1].lum < -0.15 ? P.shadeDeep : P.shade);
    if (colMap.get(ranked[0]) === colMap.get(ranked[1])) colMap.set(ranked[1], P.shadeDeep);
  } else {
    ranked.forEach((f, i) => {
      const col = i === 0 ? (f.lum > -0.1 ? P.fill : P.shade)
        : i === ranked.length - 1 ? P.shadeDeep
        : (f.lum > 0.36 ? P.fill : (f.lum < -0.25 ? P.shadeDeep : P.shade));
      colMap.set(f, col);
    });
  }
  vis.sort((a, b) => a.zAvg - b.zAvg);
  const pScale = focal ? clamp(focal / Math.max(60, focal - zOff), 0.72, 1.48) : 1;
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
  for (const f of vis) {
    g.beginPath();
    f.idx.forEach((ii, q) => g[q ? 'lineTo' : 'moveTo'](pv[ii][0], pv[ii][1]));
    g.closePath();
    g.fillStyle = colMap.get(f); g.fill();
    g.strokeStyle = P.ink; g.lineWidth = lw * pScale; g.stroke();
  }
  g.restore();
}

function shards(x, y, { n = 7, speed = 190, size = 5, life = 0.75, dir = -Math.PI / 2, arc = Math.PI, grav = 420, layer } = {}) {
  size *= tune.fxScale;
  for (let i = 0; i < n; i++) {
    const a = dir + rnd(-arc, arc) / 2, v = speed * rnd(0.5, 1.15), s = size * rnd(0.85, 1.38);
    const pick = Math.random();
    const mesh = pick < 0.45 ? MESH_PYRAMID : (pick < 0.80 ? MESH_FRUSTUM : MESH_CUBE);
    const rx0 = oblique(), ry0 = oblique(), rz0 = rnd(TAU), wrx = rnd(-6.2, 6.2), wry = rnd(-6.2, 6.2), wrz = rnd(-5.0, 5.0);
    const stretch = mesh === MESH_PYRAMID ? [1.05, 1.15, 0.92] : [1.08, 0.88, 0.92];
    add(life * rnd(0.72, 1.04), (k, t) => {
      const qt = tune.onTwos ? Math.floor(t * 16) / 16 : t;
      const px = x + Math.cos(a) * v * t, py = y + Math.sin(a) * v * t + grav * t * t;
      const sc = s * back(clamp(t / 0.10)) * (1 - inn(clamp((k - 0.58) / 0.42)));
      if (sc < 1.2) return;
      drawPoly3D(px, py, mesh, [sc * stretch[0], sc * stretch[1], sc * stretch[2]], [rx0 + wrx * qt, ry0 + wry * qt, rz0 + wrz * qt], Math.max(1.1, Math.min(1.85, sc * 0.21)));
    }, layer);
  }
}
function ring(x, y, { rx = 40, ry = 12, rot = 0, life = 0.5, w = 5, col, stroke, layer } = {}) {
  rx *= tune.fxScale; ry *= tune.fxScale; w *= tune.fxScale;
  add(life, (k) => {
    const s = out(k), lw = w * (1 - inn(clamp((k - 0.25) / 0.75)));
    if (lw < 0.3) return;
    g.beginPath(); g.ellipse(x, y, rx * (0.28 + s), ry * (0.28 + s), rot, 0, TAU);
    g.strokeStyle = stroke || P.ink; g.lineWidth = lw + 3.2; g.stroke();
    g.strokeStyle = col || P.fill; g.lineWidth = lw; g.stroke();
  }, layer);
}
function splash(x, y, { w = 34, h = 26, life = 0.7 } = {}) {
  w *= tune.fxScale; h *= tune.fxScale;
  const n = 7, ts = Array.from({ length: n }, (_, i) => ({ u: i / (n - 1) - 0.5, h: h * rnd(0.55, 1.1) * (1 - Math.abs(i / (n - 1) - 0.5) * 0.7), lean: rnd(-0.4, 0.4), d: rnd(0, 0.14) }));
  add(life, (k) => {
    const p = new Path2D(), tips = []; p.moveTo(x - w * 0.62, y);
    ts.forEach((s) => { const kk = clamp((k - s.d) / 0.8), up = Math.sin(kk * Math.PI) * s.h * (1 - kk * 0.25), bx = x + s.u * w, half = w / n * 0.62, tx = bx + (s.u * 1.6 + s.lean) * up * 0.5; tips.push([tx, y - up, up]); p.quadraticCurveTo(bx - half, y - up * 0.25, tx, y - up); p.quadraticCurveTo(bx + half * 0.5, y - up * 0.3, bx + half, y); });
    p.lineTo(x + w * 0.62, y); p.closePath();
    g.save(); g.lineWidth = 2.8; g.strokeStyle = P.line; g.stroke(p); g.restore(); g.fillStyle = P.shade; g.fill(p);
    g.save(); g.clip(p); g.fillStyle = P.fill; for (const [tx, ty, up] of tips) if (up > 4) { g.beginPath(); g.ellipse(tx, ty + up * 0.2, up * 0.2 + 1.4, up * 0.34, 0, 0, TAU); g.fill(); } g.restore();
  });
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + rnd(-1.1, 1.1), v = rnd(100, 210), r0 = rnd(2, 4) * tune.fxScale;
    add(life * rnd(0.8, 1.15), (k, t) => {
      const px = x + Math.cos(a) * v * t, py = y - 6 + Math.sin(a) * v * t + 520 * t * t, r = r0 * (1 - inn(clamp((k - 0.6) / 0.4))), ang = Math.atan2(Math.sin(a) * v + 1040 * t, Math.cos(a) * v), d = new Path2D();
      g.translate(px, py); g.rotate(ang); d.moveTo(-r * 2.6, 0); d.quadraticCurveTo(-r * 0.6, -r * 1.05, r * 0.5, -r * 0.9); d.arc(r * 0.4, 0, r * 0.95, -1.4, 1.4); d.quadraticCurveTo(-r * 0.6, r * 1.05, -r * 2.6, 0); if (r > 0.5) shape(d, 1, r * 0.5);
    });
  }
}
function slash(x, y, { len = 110, ang = -0.5, life = 0.42, thick = 15, col, flip = 1 } = {}) {
  len *= tune.fxScale; thick *= tune.fxScale;
  const R = len * 0.9, cx = x - Math.cos(ang - Math.PI / 2 * flip) * R * 0.86, cy = y - Math.sin(ang - Math.PI / 2 * flip) * R * 0.86;
  const a0 = ang - Math.PI / 2 * flip - 0.66 * flip, sweep = 1.32 * flip, c = col || P.accent;
  add(life, (k) => {
    const head = out(clamp(k / 0.42)), tail = inn(clamp((k - 0.22) / 0.78)); if (head - tail < 0.01) return;
    const cres = (T) => { const p = new Path2D(), N = 28; for (let i = 0; i <= N; i++) { const u = lerp(tail, head, i / N), a = a0 + sweep * u; p[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * R, cy + Math.sin(a) * R); } for (let i = N; i >= 0; i--) { const q = i / N, u = lerp(tail, head, q), a = a0 + sweep * u, rr = R - T * Math.sin(q * Math.PI) ** 0.7; p.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } p.closePath(); return p; };
    g.save(); g.fillStyle = c; g.fill(cres(thick)); g.restore(); g.fillStyle = P.fill; g.fill(cres(thick * 0.44));
    g.strokeStyle = P.ink; g.lineWidth = 1.8; g.stroke(cres(thick));
  });
}
function lines(x, y, { n = 7, dir = Math.PI, len = 46, spread = 26, life = 0.3, col, layer } = {}) {
  len *= tune.fxScale;
  for (let i = 0; i < n; i++) {
    const o = rnd(-spread, spread), l = len * rnd(0.5, 1.3), d = rnd(0, 0.25), w = rnd(1.1, 2.6);
    add(life, (k) => {
      const kk = clamp((k - d) / (1 - d)), a = out(kk), b = inn(kk), px = x - Math.sin(dir) * o, py = y + Math.cos(dir) * o;
      g.strokeStyle = col || P.ink; g.lineWidth = w * (1 - b);
      g.beginPath(); g.moveTo(px + Math.cos(dir) * l * b * 1.4, py + Math.sin(dir) * l * b * 1.4); g.lineTo(px + Math.cos(dir) * l * (0.2 + a * 1.2), py + Math.sin(dir) * l * (0.2 + a * 1.2));
      if (kk > 0 && g.lineWidth > 0.2) g.stroke();
    }, layer);
  }
}
function ticks(x, y, { n = 3, r = 16, len = 9, dir = -0.9, life = 0.4, fan = 0.42, col } = {}) {
  len *= tune.fxScale;
  add(life, (k) => {
    const a = out(clamp(k / 0.5)), b = inn(clamp((k - 0.4) / 0.6)); g.save(); g.fillStyle = col || P.accent; g.beginPath();
    for (let i = 0; i < n; i++) { const an = dir + (i - (n - 1) / 2) * fan, r0 = r + len * b * 1.25, r1 = r + len * a * 1.25, hw = 0.07 + 2.2 / (r1 + 8); if (r1 - r0 < 0.6) continue; g.moveTo(x + Math.cos(an) * r0, y + Math.sin(an) * r0); g.lineTo(x + Math.cos(an - hw) * r1, y + Math.sin(an - hw) * r1); g.lineTo(x + Math.cos(an + hw) * r1, y + Math.sin(an + hw) * r1); g.closePath(); }
    g.fill(); g.restore();
  });
}
function donut(x, y, { r = 20, vx = 30, vy = -50, life = 1, tilt = -0.25 } = {}) {
  r *= tune.fxScale; const ph = rnd(TAU);
  add(life, (k, t) => {
    const s = back(clamp(t / 0.22)) * (1 - inn(clamp((k - 0.6) / 0.4))), px = x + vx * out(k) * life, py = y + vy * out(k) * life, hole = 0.42 + 0.22 * k, p = new Path2D(); if (s < 0.03) return;
    for (const [m, bump] of [[1, 0.09], [hole, 0.05]]) for (let i = 0; i <= 48; i++) { const a = i / 48 * TAU, rr = r * s * m * (1 + bump * Math.sin(a * 9 + ph + t * 2)), ex = Math.cos(a) * rr, ey = Math.sin(a) * rr * 0.52; p[i ? 'lineTo' : 'moveTo'](px + ex * Math.cos(tilt) - ey * Math.sin(tilt), py + ex * Math.sin(tilt) + ey * Math.cos(tilt)); }
    g.save(); g.lineWidth = 3; g.strokeStyle = P.line; g.stroke(p); g.restore(); g.save(); g.clip(p, 'evenodd'); g.fillStyle = P.shade; g.fillRect(-1e4, -1e4, 2e4, 2e4); g.translate(r * 0.06, -r * 0.2); g.fillStyle = P.fill; g.fill(p, 'evenodd'); g.restore();
  });
}
function wob(x, y, { dir = 1, r = 16, life = 0.45 } = {}) {
  add(life, (k) => { g.strokeStyle = P.ink; g.lineWidth = 2.2 * (1 - k); if (g.lineWidth < 0.2) return; g.beginPath(); for (const d of [0, 7]) { const rr = r + d + out(k) * 8, c = dir > 0 ? 0 : Math.PI; g.moveTo(x - dir * r + Math.cos(c - 0.45) * rr, y + Math.sin(c - 0.45) * rr); g.arc(x - dir * r, y, rr, c - 0.45, c + 0.45); } g.stroke(); });
}
function kira(x, y, { r = 9, life = 0.6, col, edge } = {}) {
  r *= tune.fxScale;
  add(life, (k, t) => {
    const s = r * Math.sin(k * Math.PI) ** 0.6, q = s * 0.16, p = new Path2D(); if (s < 0.4) return;
    g.translate(x, y); g.rotate(Math.sin(t * 3) * 0.18); p.moveTo(0, -s); p.quadraticCurveTo(q, -q, s * 0.72, 0); p.quadraticCurveTo(q, q, 0, s); p.quadraticCurveTo(-q, q, -s * 0.72, 0); p.quadraticCurveTo(-q, -q, 0, -s);
    g.save(); g.fillStyle = col || P.accent; g.fill(p); g.restore(); g.strokeStyle = edge || P.accent; g.lineWidth = 1.6; g.stroke(p);
  });
}

// ───────── v2 NEW SAKUGA FX PRIMITIVES ─────────

// 1. YUTAPON CUBES: true perspective-foreshortened 3D hero monoliths, chiseled slabs & Promare shards (Yutaka Nakamura / Trigger tribute)
function yutaponCubes(x, y, { n = 12, speed = 260, size = 16, life = 0.88, grav = 380, spread = 32, dir = -Math.PI / 2, arc = TAU, focal = 200, depth = 'all', layer } = {}) {
  size *= tune.fxScale;
  const shapes = [
    [MESH_CUBE, [1.0, 1.0, 1.0]],
    [MESH_CUBE, [1.38, 0.76, 0.86]],     // chiseled wide slab
    [MESH_CUBE, [0.76, 1.35, 0.88]],     // tall broken pillar
    [MESH_FRUSTUM, [1.05, 0.96, 1.02]],  // beveled stone block
    [MESH_PYRAMID, [0.95, 1.15, 0.92]],  // angular Promare shard
  ];
  for (let i = 0; i < n; i++) {
    const a = arc >= TAU - 0.01 ? (i / n) * TAU + rnd(-0.24, 0.24) : dir + rnd(-arc / 2, arc / 2);
    // 3-tier scale & camera-depth hierarchy: foreground hero monoliths rushing toward lens + mid slabs + fast tiny shards!
    const tier = depth === 'back' ? 2 : (i % 4 === 0 ? 0 : (i % 4 === 3 ? 2 : 1));
    const [mesh, ratio] = tier === 0
      ? shapes[i % 4]
      : (tier === 2 ? shapes[4] : shapes[i % shapes.length]);
    const tierScale = tier === 0 ? rnd(1.18, 1.56) : (tier === 1 ? rnd(0.76, 1.08) : rnd(0.46, 0.72));
    const baseS = size * tierScale;
    const v = speed * (tier === 0 ? rnd(0.75, 1.12) : (tier === 2 ? rnd(1.05, 1.48) : rnd(0.58, 1.12)));
    const vz = depth === 'back' ? -rnd(45, 95) : (tier === 0 ? rnd(55, 92) : (tier === 1 ? rnd(-10, 42) : rnd(-25, 25)));
    const ox = Math.cos(a) * rnd(8, spread), oy = Math.sin(a) * rnd(8, spread);
    const rx0 = oblique(), ry0 = oblique(), rz0 = rnd(TAU), wrx = rnd(-5.8, 5.8), wry = rnd(-5.8, 5.8), wrz = rnd(-4.6, 4.6);
    const lLife = life * (tier === 0 ? rnd(0.88, 1.08) : rnd(0.72, 1.0));
    const accent = tier === 2 && depth !== 'back' && i % 8 === 7;
    add(lLife, (k, t) => {
      const qt = tune.onTwos ? Math.floor(t * 16) / 16 : t;
      const sc = back(clamp(t / 0.10)) * (1 - inn(clamp((k - 0.62) / 0.38)));
      if (sc < 0.08) return;
      const travel = out(k) * lLife * 0.62;
      const zOff = vz * out(k);
      const pBoost = focal ? focal / Math.max(70, focal - zOff) : 1;
      const px = x + (ox + Math.cos(a) * v * travel) * (0.72 + 0.28 * pBoost);
      const py = y + (oy + Math.sin(a) * v * travel) * (0.72 + 0.28 * pBoost) + grav * t * t * 0.44;
      const s = baseS * sc * 0.56;
      drawPoly3D(px, py, mesh, [s * ratio[0], s * ratio[1], s * ratio[2]], [rx0 + wrx * qt, ry0 + wry * qt, rz0 + wrz * qt], Math.max(1.25, 2.1 * Math.min(1, sc)), { focal, zOff, accent });
    }, layer);
  }
}

// 1b. YOSHINARI ANGLED CRATER SMOKE PLUME: organic scalloped billowing cumulus column erupting outward FROM the shockwave rim (never poking the center card!)
function smokePlume(x, y, { ang = -0.76, startR = 62, len = 136, headR = 34, life = 0.78, layer } = {}) {
  startR *= tune.fxScale; len *= tune.fxScale; headR *= tune.fxScale;
  const seed = rnd(TAU);
  // Asymmetric multi-scale Yoshinari cloud crown lobes + tapering billowing neck puffs
  const lobes = [
    { u:  0.00, v:  0.00, r: 0.96 },
    { u:  0.54, v: -0.46, r: 0.76 },
    { u:  0.48, v:  0.52, r: 0.66 },
    { u: -0.36, v: -0.48, r: 0.58 },
    { u: -0.42, v:  0.44, r: 0.62 },
    { u:  0.90, v: -0.06, r: 0.50 },
    { u:  0.76, v:  0.34, r: 0.44 },
  ];
  add(life, (k, t) => {
    const enter = out(clamp(k / 0.28));
    const exit = inn(clamp((k - 0.52) / 0.48));
    const s = back(clamp(t / 0.12)) * (1 - exit);
    if (s < 0.08) return;
    const L = startR + (len - startR) * (0.34 + 0.74 * enter);
    const R = headR * (0.48 + 0.60 * enter) * (1 - exit * 0.85);
    const stalkAlive = 1 - inn(clamp((k - 0.14) / 0.34));
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const nx = -sa, ny = ca;
    const hx = x + ca * L, hy = y + sa * L;
    // Build ONE unified Path2D: scalloped billowing cloud neck (starting cleanly at startR) + organic Yoshinari cloud head!
    const u = new Path2D();
    if (stalkAlive > 0.08) {
      // Soft tapered cloud neck puffs connecting the rim cleanly to the billowing head (no stiff cone!)
      const nNeck = 3;
      for (let i = 0; i < nNeck; i++) {
        const f = (i + 0.35) / nNeck;
        const d = lerp(startR * (1 + (1 - stalkAlive) * 0.45), L - R * 0.4, f);
        const rr = R * lerp(0.24, 0.54, f) * stalkAlive;
        const wobOff = Math.sin(f * 5 + seed) * R * 0.16;
        const cx = x + ca * d + nx * wobOff, cy = y + sa * d + ny * wobOff;
        if (rr > 2) { u.moveTo(cx + rr, cy); u.arc(cx, cy, rr, 0, TAU); }
      }
    }
    const pts = [];
    for (const lb of lobes) {
      const cx = hx + ca * (lb.u * R * 0.74) + nx * (lb.v * R * 0.74);
      const cy = hy + sa * (lb.u * R * 0.74) + ny * (lb.v * R * 0.74);
      const rr = R * lb.r * (1 + 0.06 * Math.sin(t * 7 + lb.u * 4 + seed));
      pts.push([cx, cy, rr]);
      u.moveTo(cx + rr, cy); u.arc(cx, cy, rr, 0, TAU);
    }
    // Unified crisp navy outline + deep/mid lavender two-tone cel shadow belly + bright white top-left crown + Yoshinari inner curl lines!
    g.save(); g.lineWidth = 4.2 * Math.min(1, s + 0.2); g.strokeStyle = P.ink; g.stroke(u); g.restore();
    g.save(); g.clip(u);
    g.fillStyle = P.shade; g.fillRect(-1e4, -1e4, 2e4, 2e4);
    g.save(); g.translate(-R * 0.24, -R * 0.30); g.fillStyle = P.fill; g.fill(u); g.restore();
    g.strokeStyle = P.line; g.lineWidth = 1.4; g.beginPath();
    for (let i = 0; i < 5; i++) {
      const [cx, cy, rr] = pts[i];
      if (rr > 6) { g.moveTo(cx + Math.cos(-2.45) * rr * 0.78, cy + Math.sin(-2.45) * rr * 0.78); g.arc(cx, cy, rr * 0.78, -2.45, -0.45); }
    }
    g.stroke();
    g.restore();
  }, layer);
}

// 1c. PERSPECTIVE IMPACT RAYS & SHARP THRUST WEDGES (Promare / Trigger tapered diagonal energy darts + speed spikes — zero blunt caps!)
function impactRays(x, y, { innerR = 64, outerR = 196, life = 0.44, layer } = {}) {
  innerR *= tune.fxScale; outerR *= tune.fxScale;
  // 5 bold tapered cel thrust wedges pointing sharply outward in perspective (wide base at crater rim → razor tip!)
  const wedges = [
    { a: -2.42, hw: 0.085, l: 1.06 },
    { a: -0.72, hw: 0.095, l: 1.14 },
    { a:  0.68, hw: 0.090, l: 1.10 },
    { a:  2.36, hw: 0.082, l: 1.02 },
    { a:  1.62, hw: 0.068, l: 0.96 },
  ];
  // 22 razor radial navy & hot-pink Promare perspective needles
  const spikes = Array.from({ length: 22 }, (_, i) => ({
    a: (i / 22) * TAU + rnd(-0.07, 0.07),
    r0: innerR * rnd(0.84, 1.10),
    r1: outerR * rnd(0.86, 1.28),
    w: rnd(0.012, 0.034),
    pink: i % 3 === 0,
  }));
  add(life, (k) => {
    const enter = out(clamp(k / 0.22));
    const exit = inn(clamp((k - 0.34) / 0.66));
    if (exit > 0.96) return;
    // Bold tapered white+lavender cel perspective wedges with crisp navy outline
    for (const w of wedges) {
      const r0 = innerR * (0.76 + 0.65 * exit), r1 = outerR * w.l * (0.42 + 0.68 * enter);
      if (r1 - r0 < 12) continue;
      const hw = w.hw * (1 - exit * 0.82);
      const p = new Path2D();
      p.moveTo(x + Math.cos(w.a - hw) * r0, y + Math.sin(w.a - hw) * r0);
      p.lineTo(x + Math.cos(w.a) * r1, y + Math.sin(w.a) * r1);
      p.lineTo(x + Math.cos(w.a + hw) * r0, y + Math.sin(w.a + hw) * r0);
      p.closePath();
      g.fillStyle = P.fill; g.fill(p);
      g.strokeStyle = P.ink; g.lineWidth = 1.65 * (1 - exit * 0.6); g.stroke(p);
    }
    // Razor radial navy & hot-pink spikes
    for (const sp of spikes) {
      const r0 = sp.r0 + (sp.r1 - sp.r0) * exit * 0.85;
      const r1 = sp.r0 + (sp.r1 - sp.r0) * enter;
      if (r1 - r0 < 6) continue;
      const hw = sp.w * (1 - exit * 0.75);
      g.beginPath();
      g.moveTo(x + Math.cos(sp.a) * r1, y + Math.sin(sp.a) * r1);
      g.lineTo(x + Math.cos(sp.a - hw) * r0, y + Math.sin(sp.a - hw) * r0);
      g.lineTo(x + Math.cos(sp.a + hw) * r0, y + Math.sin(sp.a + hw) * r0);
      g.closePath();
      g.fillStyle = sp.pink ? P.accent : P.ink;
      g.fill();
    }
  }, layer);
}

// 2. KUTSUNA LIGHTNING: jagged branching cel lightning stepped on twos
function buildBoltPoly(x1, y1, x2, y2, segs, jag) {
  const pts = [[x1, y1]], dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len, ny = dx / len;
  for (let i = 1; i < segs; i++) {
    const u = i / segs, off = (i % 2 ? 1 : -1) * rnd(0.35, 1) * jag * Math.sin(u * Math.PI);
    pts.push([x1 + dx * u + nx * off, y1 + dy * u + ny * off]);
  }
  pts.push([x2, y2]);
  return pts;
}
function drawTaperedBolt(pts, w, fill, stroke) {
  if (pts.length < 2 || w < 0.3) return;
  const left = [], right = [];
  for (let i = 0; i < pts.length; i++) {
    const u = i / (pts.length - 1), prev = pts[Math.max(0, i - 1)], next = pts[Math.min(pts.length - 1, i + 1)];
    const dx = next[0] - prev[0], dy = next[1] - prev[1], l = Math.hypot(dx, dy) || 1;
    const nx = -dy / l, ny = dx / l;
    const half = w * (0.2 + 0.8 * Math.sin(u * Math.PI) ** 0.55) * (i === 0 || i === pts.length - 1 ? 0.08 : 1);
    left.push([pts[i][0] + nx * half, pts[i][1] + ny * half]);
    right.push([pts[i][0] - nx * half, pts[i][1] - ny * half]);
  }
  const p = new Path2D();
  p.moveTo(left[0][0], left[0][1]);
  for (let i = 1; i < left.length; i++) p.lineTo(left[i][0], left[i][1]);
  for (let i = right.length - 1; i >= 0; i--) p.lineTo(right[i][0], right[i][1]);
  p.closePath();
  g.save(); g.strokeStyle = stroke; g.lineWidth = Math.max(1.6, w * 0.62); g.lineJoin = 'miter'; g.miterLimit = 3; g.stroke(p); g.fillStyle = fill; g.fill(p); g.restore();
}
function kutsunaBolt(x1, y1, x2, y2, { width = 9, jag = 22, branches = 2, life = 0.42, stepHz = 14, pinkSparks = true } = {}) {
  width *= tune.fxScale; jag *= tune.fxScale;
  let lastStep = -1, main = [], forks = [];
  const regen = () => {
    main = buildBoltPoly(x1, y1, x2, y2, 6, jag);
    forks = [];
    for (let i = 0; i < branches; i++) {
      const idx = 1 + Math.floor(rnd(main.length - 2));
      const [bx, by] = main[idx];
      const ang = Math.atan2(y2 - y1, x2 - x1) + (i % 2 ? 1 : -1) * rnd(0.45, 1.05);
      const bl = Math.hypot(x2 - x1, y2 - y1) * rnd(0.26, 0.48);
      forks.push(buildBoltPoly(bx, by, bx + Math.cos(ang) * bl, by + Math.sin(ang) * bl, 4, jag * 0.55));
    }
  };
  regen();
  add(life, (k, t) => {
    const step = tune.onTwos ? Math.floor(t * stepHz) : Math.floor(t * 24);
    if (step !== lastStep) { lastStep = step; regen(); }
    const w = width * back(clamp(t / 0.06)) * (1 - inn(clamp((k - 0.35) / 0.65)));
    if (w < 0.4) return;
    // Shadow halo offset in lavender, then crisp white core with violet outline
    g.save(); g.translate(2.5, 2.5);
    drawTaperedBolt(main, w * 1.08, P.shade, P.line);
    g.restore();
    drawTaperedBolt(main, w, P.fill, P.line);
    for (const f of forks) drawTaperedBolt(f, w * 0.62, pinkSparks ? P.fill : P.shade, pinkSparks ? P.accent : P.line);
  });
}

// 3. MANGA FOCUS LINES (集中線): tapered radial concentration lines around a clear center box
function focusLines(cx, cy, { rx = 180, ry = 120, outer = 520, n = 48, life = 0.46, stepHz = 12 } = {}) {
  outer *= tune.fxScale;
  const makeSpokes = () => Array.from({ length: n }, (_, i) => ({
    a: (i / n) * TAU + rnd(-0.04, 0.04),
    inScale: rnd(0.88, 1.24),
    w: rnd(0.008, 0.026),
    heavy: Math.random() < 0.48,
    pink: Math.random() < 0.08,
  }));
  let spokes = makeSpokes(), lastStep = -1;
  add(life, (k, t) => {
    const step = tune.onTwos ? Math.floor(t * stepHz) : Math.floor(t * 24);
    if (step !== lastStep) { lastStep = step; spokes = makeSpokes(); }
    const enter = out(clamp(k / 0.22));
    const exit = inn(clamp((k - 0.42) / 0.58));
    for (const s of spokes) {
      const ca = Math.cos(s.a), sa = Math.sin(s.a);
      const rInnerBase = Math.hypot(rx * ca, ry * sa) * s.inScale;
      const r0 = lerp(outer * 0.85, rInnerBase, enter) + (outer - rInnerBase) * exit;
      const r1 = outer * (1 + exit * 0.25);
      if (r1 - r0 < 4) continue;
      const hw = s.w * (1 - exit * 0.7);
      g.beginPath();
      g.moveTo(cx + ca * r0, cy + sa * r0);
      g.lineTo(cx + Math.cos(s.a - hw) * r1, cy + Math.sin(s.a - hw) * r1);
      g.lineTo(cx + Math.cos(s.a + hw) * r1, cy + Math.sin(s.a + hw) * r1);
      g.closePath();
      g.fillStyle = s.pink ? P.accent : (s.heavy ? P.ink : P.line);
      g.fill();
    }
  });
}

// 4. WIND RIBBON: curling two-tone cel motion ribbon (Swipe Deck & Undo swirls)
function windRibbon(x, y, { len = 135, ang = 0, curl = 1, thick = 11, life = 0.48, layer } = {}) {
  len *= tune.fxScale; thick *= tune.fxScale;
  add(life, (k) => {
    const head = out(clamp(k / 0.46)), tail = inn(clamp((k - 0.18) / 0.82));
    if (head - tail < 0.02) return;
    const N = 26, pts = [];
    for (let i = 0; i <= N; i++) {
      const u = lerp(tail, head, i / N);
      const px = (u - 0.45) * len;
      const wave = Math.sin(u * Math.PI * 1.45) * 20 * curl + (u > 0.72 ? -Math.pow((u - 0.72) / 0.28, 2) * 26 * curl : 0);
      pts.push([px, wave, Math.sin((i / N) * Math.PI) ** 0.65 * thick * (1 - tail * 0.4)]);
    }
    const build = (scale, dyOff = 0) => {
      const top = [], bot = [];
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i], prev = pts[Math.max(0, i - 1)], next = pts[Math.min(pts.length - 1, i + 1)];
        const dx = next[0] - prev[0], dy = next[1] - prev[1], l = Math.hypot(dx, dy) || 1;
        const nx = -dy / l, ny = dx / l, hw = p[2] * scale;
        top.push([p[0] + nx * hw, p[1] + ny * hw + dyOff]);
        bot.push([p[0] - nx * hw, p[1] - ny * hw + dyOff]);
      }
      const path = new Path2D();
      path.moveTo(top[0][0], top[0][1]);
      for (let i = 1; i < top.length; i++) path.lineTo(top[i][0], top[i][1]);
      for (let i = bot.length - 1; i >= 0; i--) path.lineTo(bot[i][0], bot[i][1]);
      path.closePath();
      return path;
    };
    g.translate(x, y); g.rotate(ang);
    const outer = build(1), inner = build(0.45, -thick * 0.22);
    g.fillStyle = P.shade; g.fill(outer);
    g.fillStyle = P.fill; g.fill(inner);
    g.strokeStyle = P.ink; g.lineWidth = 2; g.stroke(outer);
  }, layer);
}

// 5. SMEAR STREAKS: Nakamura-style tapered dry-brush smear wisps (zero blunt cutoff — every streak tapers to sharp points)
function smearTrail(x, y, w, h, { dir = 1, tail = 130, travel = 110, life = 0.34, vertical = false, layer } = {}) {
  tail *= tune.fxScale; travel *= tune.fxScale;
  // Asymmetric hand-drawn dry-brush streaks staggered across the card's height (or width)
  const streaks = [
    { u: -0.44, len: 1.05, th: 5.5, off: 0.05, fill: true },
    { u: -0.32, len: 0.72, th: 3.2, off: 0.14, fill: false },
    { u: -0.20, len: 1.18, th: 7.5, off: 0.00, fill: true },
    { u: -0.06, len: 0.85, th: 4.5, off: 0.12, fill: true },
    { u:  0.08, len: 0.62, th: 2.8, off: 0.20, fill: false },
    { u:  0.22, len: 1.12, th: 7.0, off: 0.02, fill: true },
    { u:  0.34, len: 0.78, th: 3.6, off: 0.10, fill: false },
    { u:  0.44, len: 0.96, th: 5.0, off: 0.06, fill: true },
  ].map((s) => ({ ...s, len: s.len * rnd(0.86, 1.14), th: s.th * tune.fxScale }));

  add(life, (k) => {
    const head = out(clamp(k / 0.34)), tailK = inn(clamp((k - 0.18) / 0.82));
    const span = head - tailK;
    if (span < 0.02) return;
    const shift = dir * travel * out(clamp(k / 0.65));
    for (const s of streaks) {
      const L = tail * s.len * span;
      if (L < 4) continue;
      const th = s.th * (1 - tailK * 0.85) * out(clamp(k / 0.16));
      if (th < 0.35) continue;
      if (!vertical) {
        const sy = y + s.u * h * 0.88;
        const xLead = x + shift + dir * (w * 0.12 - s.off * w * 0.25);
        const xTip = xLead - dir * L;
        const xMid = lerp(xLead, xTip, 0.35);
        if (s.fill) {
          // Two-tone cel dry-brush wisp tapering to razor points at BOTH ends (no blunt wall!)
          const p = new Path2D();
          p.moveTo(xLead + dir * th * 1.4, sy);
          p.quadraticCurveTo(xMid, sy - th, xTip, sy - th * 0.08);
          p.quadraticCurveTo(xMid, sy + th * 0.95, xLead + dir * th * 1.4, sy);
          p.closePath();
          g.save();
          g.fillStyle = P.shade; g.fill(p);
          g.save(); g.clip(p); g.translate(0, -th * 0.38); g.fillStyle = P.fill; g.fill(p); g.restore();
          g.strokeStyle = P.ink; g.lineWidth = Math.max(1.1, 1.8 * (1 - tailK * 0.6)); g.stroke(p);
          g.restore();
        } else {
          // Crisp tapered dark ink dry-brush needle
          const p = new Path2D();
          p.moveTo(xLead, sy);
          p.quadraticCurveTo(xMid, sy - th * 0.55, xTip, sy);
          p.quadraticCurveTo(xMid, sy + th * 0.55, xLead, sy);
          p.closePath();
          g.fillStyle = P.ink; g.fill(p);
        }
      } else {
        const sx = x + s.u * w * 0.88;
        const yLead = y + shift + dir * (h * 0.12 - s.off * h * 0.25);
        const yTip = yLead - dir * L;
        const yMid = lerp(yLead, yTip, 0.35);
        if (s.fill) {
          const p = new Path2D();
          p.moveTo(sx, yLead + dir * th * 1.4);
          p.quadraticCurveTo(sx - th, yMid, sx - th * 0.08, yTip);
          p.quadraticCurveTo(sx + th * 0.95, yMid, sx, yLead + dir * th * 1.4);
          p.closePath();
          g.save();
          g.fillStyle = P.shade; g.fill(p);
          g.save(); g.clip(p); g.translate(-th * 0.38, 0); g.fillStyle = P.fill; g.fill(p); g.restore();
          g.strokeStyle = P.ink; g.lineWidth = Math.max(1.1, 1.8 * (1 - tailK * 0.6)); g.stroke(p);
          g.restore();
        } else {
          const p = new Path2D();
          p.moveTo(sx, yLead);
          p.quadraticCurveTo(sx - th * 0.55, yMid, sx, yTip);
          p.quadraticCurveTo(sx + th * 0.55, yMid, sx, yLead);
          p.closePath();
          g.fillStyle = P.ink; g.fill(p);
        }
      }
    }
  }, layer);
}

// 6. SCULPTED SPLASH CROWN: flat two-tone anime water crown + teardrops + pink zig sparks
function splashCrown(x, y, { w = 132, h = 58, life = 0.68 } = {}) {
  w *= tune.fxScale; h *= tune.fxScale;
  const tongues = [
    { u: -0.5, hm: 0.95, lean: -0.55 },
    { u: -0.32, hm: 0.65, lean: -0.25 },
    { u: -0.14, hm: 0.88, lean: -0.1 },
    { u: 0.08, hm: 0.55, lean: 0.08 },
    { u: 0.28, hm: 0.92, lean: 0.24 },
    { u: 0.48, hm: 1.0, lean: 0.52 },
  ];
  add(life, (k) => {
    const rise = back(clamp(k / 0.28)) * (1 - inn(clamp((k - 0.58) / 0.42)));
    if (rise < 0.04) return;
    const hw = w * 0.5 * (0.72 + 0.34 * out(k));
    const p = new Path2D();
    p.moveTo(x - hw * 0.72, y);
    p.quadraticCurveTo(x - hw * 1.02, y - h * 0.35 * rise, x + tongues[0].u * w + tongues[0].lean * h * 0.55 * rise, y - tongues[0].hm * h * rise);
    for (let i = 0; i < tongues.length - 1; i++) {
      const a = tongues[i], b = tongues[i + 1];
      const ax = x + a.u * w + a.lean * h * 0.55 * rise, ay = y - a.hm * h * rise;
      const bx = x + b.u * w + b.lean * h * 0.55 * rise, by = y - b.hm * h * rise;
      const mx = (ax + bx) * 0.5, my = y - h * 0.22 * rise;
      p.quadraticCurveTo(mx, my, bx, by);
    }
    p.quadraticCurveTo(x + hw * 1.02, y - h * 0.35 * rise, x + hw * 0.72, y);
    p.quadraticCurveTo(x, y + 11 * rise, x - hw * 0.72, y);
    p.closePath();
    g.save(); g.lineWidth = 3.2; g.strokeStyle = P.ink; g.stroke(p); g.fillStyle = P.shade; g.fill(p); g.restore();
    g.save(); g.clip(p); g.translate(0, -h * 0.14 * rise); g.fillStyle = P.fill; g.fill(p); g.restore();
    // Crisp splash base oval shadow
    g.beginPath(); g.ellipse(x, y + 4, hw * 0.7, 5.5 * rise, 0, 0, TAU); g.strokeStyle = P.line; g.lineWidth = 1.6; g.stroke();
  });
  // Teardrops arcing outward
  for (let i = 0; i < 9; i++) {
    const u = (i / 8) - 0.5, a = -Math.PI / 2 + u * 2.15 + rnd(-0.14, 0.14);
    const v = rnd(145, 250) * tune.fxScale, r0 = rnd(3.2, 5.6) * tune.fxScale;
    add(life * rnd(0.85, 1.15), (k, t) => {
      const px = x + u * w * 0.75 + Math.cos(a) * v * t, py = y - 16 + Math.sin(a) * v * t + 540 * t * t;
      const r = r0 * (1 - inn(clamp((k - 0.58) / 0.42)));
      if (r < 0.6) return;
      const ang = Math.atan2(Math.sin(a) * v + 1080 * t, Math.cos(a) * v), d = new Path2D();
      g.translate(px, py); g.rotate(ang);
      d.moveTo(-r * 2.5, 0); d.quadraticCurveTo(-r * 0.6, -r * 1.05, r * 0.5, -r * 0.9); d.arc(r * 0.4, 0, r * 0.95, -1.4, 1.4); d.quadraticCurveTo(-r * 0.6, r * 1.05, -r * 2.5, 0);
      shape(d, 1.4, r * 0.45, P.fill, P.ink);
    });
  }
  // Twin hot-pink lightning-zig sparks flanking the crown
  for (const side of [-1, 1]) {
    add(life * 0.7, (k) => {
      const sc = out(clamp(k / 0.25)) * (1 - inn(clamp((k - 0.45) / 0.55)));
      if (sc < 0.08) return;
      g.save(); g.translate(x + side * w * 0.34, y - h * 0.75); g.scale(side * sc, sc);
      g.fillStyle = P.accent; g.beginPath();
      g.moveTo(0, 10); g.lineTo(14, -14); g.lineTo(6, -10); g.lineTo(22, -26); g.lineTo(14, 0); g.lineTo(8, -4); g.closePath();
      g.fill(); g.restore();
    });
  }
}

// 6b. SURROUNDING LIQUID SPLASH BURST: naturally tapered curving anime liquid plumes, fine spray wisps & arcing cel teardrops bursting OUTWARD around a component's perimeter (zero card overlap, zero hard blunt edges!)
function liquidBurst(x, y, { halfW = 128, topH = 46, life = 0.72 } = {}) {
  const sc = tune.fxScale;
  // Helper: draw one organically curved, double-tapered liquid plume along a parabolic arc in world space.
  // Both trailing tail (s=0) and leading tip (s=1) taper smoothly to fine points — zero flat/chopped edges!
  const drawPlume = (ox, oy, ang, bend, L, thick, u0, u1, decay, lw) => {
    const span = u1 - u0;
    if (span < 0.04 || thick * decay < 0.7) return;
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const nx = -sa, ny = ca; // local +y normal
    const N = 20;
    const outer = [], inner = [];
    for (let i = 0; i <= N; i++) {
      const s = i / N;
      const u = lerp(u0, u1, s);
      // Spine point in local coords: advances along +x and curves smoothly along +y via parabolic bend
      const lx = L * u;
      const ly = bend * L * u * u;
      // Spine tangent in local coords: (L, 2 * bend * L * u)
      const tx = 1, ty = 2 * bend * u;
      const tLen = Math.hypot(tx, ty) || 1;
      // Local unit normal perpendicular to spine
      const pnx = -ty / tLen, pny = tx / tLen;
      // World-space spine point & perpendicular vector
      const wx = x + ox + ca * lx + nx * ly;
      const wy = y + oy + sa * lx + ny * ly;
      const wnx = ca * pnx + nx * pny;
      const wny = sa * pnx + ny * pny;
      // Natural teardrop-crest width profile: razor-tapered tail (s=0) → sleek wave crest (s≈0.58) → fine tapered whip tip (s=1)
      const env = Math.pow(s, 1.05) * Math.pow(1 - s, 0.78) * 3.25 * decay;
      const ripple = 1 + 0.08 * Math.sin(s * Math.PI * 3 - 0.5);
      const wOut = thick * env * 1.15 * ripple;
      const wIn  = thick * env * 0.62 * (1 - 0.24 * Math.sin(s * Math.PI));
      const sign = bend >= 0 ? -1 : 1; // proud outer crest sits on the outside of the bend!
      outer.push([wx + wnx * wOut * sign, wy + wny * wOut * sign]);
      inner.push([wx - wnx * wIn  * sign, wy - wny * wIn  * sign]);
    }
    const p = new Path2D();
    p.moveTo(outer[0][0], outer[0][1]);
    for (let i = 1; i < N; i++) {
      const mx = (outer[i][0] + outer[i + 1][0]) * 0.5;
      const my = (outer[i][1] + outer[i + 1][1]) * 0.5;
      p.quadraticCurveTo(outer[i][0], outer[i][1], mx, my);
    }
    p.lineTo(outer[N][0], outer[N][1]);
    for (let i = N - 1; i >= 1; i--) {
      const mx = (inner[i][0] + inner[i - 1][0]) * 0.5;
      const my = (inner[i][1] + inner[i - 1][1]) * 0.5;
      p.quadraticCurveTo(inner[i][0], inner[i][1], mx, my);
    }
    p.closePath();
    shape(p, lw, Math.min(2.8, thick * decay * 0.28), P.fill, P.ink);
  };

  // Sculpted asymmetric tapered liquid plumes & slender spray wisps bursting outward around the flanks & upper corners
  const plumes = [
    // Left flank main sweeping jet (launches left-up, arcs smoothly outward/down like a real water splash)
    { ox: -halfW - 6,  oy: 2,          ang: Math.PI + 0.28, bend: -0.34, len: 74, thick: 11.5, delay: 0.00, dur: 0.48, lw: 1.35 },
    // Left flank lower secondary flick
    { ox: -halfW - 7,  oy: 15,         ang: Math.PI - 0.24, bend: -0.26, len: 50, thick:  7.8, delay: 0.02, dur: 0.44, lw: 1.25 },
    // Left fine hairline spray needle shooting slightly ahead
    { ox: -halfW - 10, oy: -12,        ang: Math.PI + 0.52, bend: -0.22, len: 56, thick:  3.8, delay: 0.01, dur: 0.38, lw: 1.05 },

    // Right flank main sweeping jet (subtle asymmetry so it feels hand-drawn, never mirrored!)
    { ox:  halfW + 6,  oy: 0,          ang: -0.24,          bend:  0.36, len: 78, thick: 12.0, delay: 0.01, dur: 0.49, lw: 1.35 },
    // Right flank lower secondary flick
    { ox:  halfW + 7,  oy: 14,         ang:  0.26,          bend:  0.24, len: 48, thick:  7.6, delay: 0.03, dur: 0.43, lw: 1.25 },
    // Right fine hairline spray needle shooting slightly ahead
    { ox:  halfW + 10, oy: -13,        ang: -0.48,          bend:  0.20, len: 58, thick:  3.9, delay: 0.02, dur: 0.39, lw: 1.05 },

    // Upper-left corner flick (cleanly outside the topbar corner, sleek whipping arc outward-left)
    { ox: -halfW + 6,  oy: -topH - 11, ang: -2.28,          bend: -0.35, len: 54, thick:  5.8, delay: 0.02, dur: 0.42, lw: 1.20 },
    // Upper-right corner flick (cleanly outside the topbar corner, sleek whipping arc outward-right)
    { ox:  halfW - 6,  oy: -topH - 11, ang: -0.84,          bend:  0.37, len: 56, thick:  6.0, delay: 0.02, dur: 0.43, lw: 1.20 },
  ];
  for (const pl of plumes) {
    add(pl.delay + pl.dur, (_, t) => {
      if (t < pl.delay) return;
      const kk = clamp((t - pl.delay) / pl.dur);
      // Head shoots outward quickly while tail detaches and chases it, pinching cleanly to a vanishing whip!
      const u1 = 0.22 + 0.88 * out(clamp(kk / 0.56));
      const u0 = 0.02 + 0.94 * inn(clamp((kk - 0.10) / 0.90));
      const decay = back(clamp(kk / 0.20)) * (1 - inn(clamp((kk - 0.38) / 0.62)));
      drawPlume(pl.ox, pl.oy, pl.ang, pl.bend, pl.len * sc, pl.thick * sc, u0, u1, decay, pl.lw);
    });
  }

  // Arcing two-tone cel teardrop droplets & glossy round beads strictly OUTSIDE the card perimeter (never falling over the topbar!)
  const dropSpecs = [
    { ox: -halfW - 14, oy: -28,        a: -2.48, v: 215, r: 4.5 },
    { ox: -halfW - 12, oy: -42,        a: -2.18, v: 200, r: 3.8 },
    { ox: -halfW - 14, oy: 28,         a:  2.66, v: 205, r: 4.8 },
    { ox: -halfW - 10, oy: 48,         a:  2.38, v: 160, r: 3.6 },
    { ox: -halfW - 2,  oy: -topH - 14, a: -2.30, v: 215, r: 3.8 },
    { ox:  halfW + 14, oy: -28,        a: -0.66, v: 218, r: 4.6 },
    { ox:  halfW + 12, oy: -42,        a: -0.96, v: 200, r: 3.8 },
    { ox:  halfW + 14, oy: 28,         a:  0.48, v: 205, r: 4.8 },
    { ox:  halfW + 10, oy: 48,         a:  0.76, v: 160, r: 3.6 },
    { ox:  halfW + 2,  oy: -topH - 14, a: -0.84, v: 215, r: 3.8 },
  ];
  for (const ds of dropSpecs) {
    const v = ds.v * rnd(0.88, 1.12) * sc, r0 = ds.r * rnd(0.86, 1.14) * sc, a = ds.a + rnd(-0.07, 0.07);
    add(life * rnd(0.84, 1.08), (k, t) => {
      const vx = Math.cos(a) * v;
      const vy = Math.sin(a) * v + 760 * t;
      const px = x + ds.ox + vx * t;
      const py = y + ds.oy + Math.sin(a) * v * t + 380 * t * t;
      const r = r0 * back(clamp(t / 0.08)) * (1 - inn(clamp((k - 0.56) / 0.44)));
      if (r < 0.6) return;
      const ang = Math.atan2(vy, vx);
      // Fast drops stretch into sleek teardrops; slower/late drops contract into glossy Bahi JD beads!
      const spd = Math.hypot(vx, vy);
      const tail = lerp(1.5, 2.8, clamp(spd / 240));
      const d = new Path2D();
      g.translate(px, py); g.rotate(ang);
      d.moveTo(-r * tail, 0);
      d.quadraticCurveTo(-r * 0.55, -r * 1.02, r * 0.45, -r * 0.88);
      d.arc(r * 0.38, 0, r * 0.90, -1.42, 1.42);
      d.quadraticCurveTo(-r * 0.55, r * 1.02, -r * tail, 0);
      shape(d, 1.3, r * 0.48, P.fill, P.ink);
    });
  }
  // Crisp flanking hot-pink accent wedges punctuating the snap impact cleanly
  ticks(x - halfW - 14, y - 4, { dir: Math.PI + 0.14, n: 3, r: 9, len: 13, fan: 0.78, life: 0.28 });
  ticks(x + halfW + 14, y - 4, { dir: -0.14, n: 3, r: 9, len: 13, fan: 0.78, life: 0.28 });
}

// 7. LEVITATING 3D FACETED ROCKS & MINI-CUBES (Dropzone hover & AI Agent Thinking aura)
function pebble(x, y, { size = 7.5, vy = -44, life = 0.85, drift = 10, layer } = {}) {
  size *= tune.fxScale;
  const pick = Math.random();
  const mesh = pick < 0.52 ? MESH_CUBE : (pick < 0.82 ? MESH_FRUSTUM : MESH_PYRAMID);
  const sx = size * rnd(0.84, 1.12), sy = size * rnd(0.82, 1.10), sz = size * rnd(0.82, 1.08);
  const rx0 = oblique(), ry0 = oblique(), rz0 = rnd(-0.55, 0.55);
  const wrx = rnd(-2.2, 2.2), wry = rnd(-2.6, 2.6), wrz = rnd(-1.6, 1.6), vx = rnd(-drift, drift);
  add(life, (k, t) => {
    const qt = tune.onTwos ? Math.floor(t * 14) / 14 : t;
    const sc = back(clamp(t / 0.16)) * (1 - inn(clamp((k - 0.64) / 0.36)));
    if (sc < 0.12) return;
    const px = x + vx * t, py = y + vy * out(k) * life;
    drawPoly3D(px, py, mesh, [sx * sc * 0.86, sy * sc * 0.86, sz * sc * 0.86], [rx0 + wrx * qt, ry0 + wry * qt, rz0 + wrz * qt], Math.max(1.2, Math.min(2.0, size * 0.19 * sc)));
  }, layer);
}

// 8. AFTERIMAGE NUMBER ECHOES (Kinetic Stepper vertical launch trail with crisp flanking vertical motion streaks!)
function afterimageRoll(x, y, fromTxt, toTxt, { dir = -1, dist = 94, life = 0.46, font = '900 34px -apple-system, "Segoe UI", system-ui, sans-serif' } = {}) {
  dist *= tune.fxScale;
  add(life, (k) => {
    const p = out(clamp(k / 0.38)), fade = 1 - inn(clamp((k - 0.56) / 0.44));
    if (fade < 0.06) return;
    // Sleek full-height thin vertical anime motion lines cleanly flanking left & right of the rising number stack (matching concept-f!)
    const lineH = dist * (0.95 * p) * fade;
    if (lineH > 12) {
      g.strokeStyle = P.ink; g.lineCap = 'round';
      for (const [ox, u0, u1, lw] of [[-29, 0.08, 0.96, 1.8], [-35, 0.24, 0.84, 1.15], [29, 0.06, 0.94, 1.8], [35, 0.22, 0.80, 1.15]]) {
        g.lineWidth = lw * fade;
        g.beginPath();
        g.moveTo(x + ox, y + dir * dist * u0 * p);
        g.lineTo(x + ox, y + dir * dist * u1 * p);
        g.stroke();
      }
    }
    g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle';
    // 5 stepped flat-lavender ghosts rising smoothly with subtle scale progression (matching concept-f!)
    const steps = [
      { u: 0.14, col: '#eceaff', sc: 0.84 },
      { u: 0.34, col: '#dcd8ff', sc: 0.89 },
      { u: 0.54, col: '#c7c2ff', sc: 0.94 },
      { u: 0.74, col: '#ada8fb', sc: 0.99 },
      { u: 0.92, col: '#9590f5', sc: 1.03 },
    ];
    for (const s of steps) {
      if (p < s.u * 0.38) continue;
      const py = y + dir * dist * (s.u * p);
      const sc = s.sc * fade;
      g.save(); g.translate(x, py); g.scale(sc, sc * (1 + (1 - p) * 0.14));
      g.fillStyle = s.col; g.fillText(fromTxt, 0, 0);
      g.restore();
    }
    // Bold crisp landing number always cleanly ABOVE all ghosts at the peak!
    const topY = y + dir * dist * (1.20 * p + 0.14);
    const topSc = back(clamp(k / 0.22)) * (1 - inn(clamp((k - 0.66) / 0.34)));
    if (topSc > 0.1) {
      g.save(); g.translate(x, topY); g.scale(topSc * 1.06, topSc * 1.06);
      g.lineWidth = 5.0; g.strokeStyle = P.fill; g.strokeText(toTxt, 0, 0);
      g.fillStyle = P.ink; g.fillText(toTxt, 0, 0);
      g.restore();
    }
  });
}

// 9. IMPACT FLASH STARBURST (Copy Pill 2-frame B&W inversion starburst + diagonal manga slash rays)
function impactFlash(x, y, { r = 92, life = 0.34, layer } = {}) {
  r *= tune.fxScale;
  const pts = Array.from({ length: 24 }, (_, i) => ({
    a: (i / 24) * TAU + (i % 2 ? 0 : rnd(-0.06, 0.06)),
    m: i % 2 ? rnd(0.32, 0.46) : rnd(0.82, 1.24),
  }));
  // Bold diagonal anime speed slashes cutting cleanly across NE-SW
  const slashes = [
    { a: -0.78, off: -16, len: 1.55, w: 4.5 },
    { a: -0.78, off:   0, len: 1.75, w: 6.2 },
    { a: -0.78, off:  14, len: 1.38, w: 3.4 },
    { a: -0.78 + Math.PI, off: -12, len: 1.48, w: 4.2 },
    { a: -0.78 + Math.PI, off:   6, len: 1.65, w: 5.5 },
    { a: -0.78 + Math.PI, off:  18, len: 1.25, w: 2.8 },
  ];
  add(life, (k) => {
    const enter = back(clamp(k / 0.24));
    const exit = inn(clamp((k - 0.38) / 0.62));
    const R = r * enter * (1 - exit * 0.92);
    if (R < 4) return;
    // Hot-pink jagged anime starburst
    const p = new Path2D();
    pts.forEach((q, i) => {
      const rr = R * (i % 2 ? q.m * (1 + exit * 0.85) : q.m);
      p[i ? 'lineTo' : 'moveTo'](x + Math.cos(q.a) * rr * 1.15, y + Math.sin(q.a) * rr * 0.86);
    });
    p.closePath();
    g.fillStyle = P.accent; g.fill(p);
    // Razor tapered dark-navy diagonal slash needles
    for (const s of slashes) {
      const ca = Math.cos(s.a), sa = Math.sin(s.a), nx = -sa, ny = ca;
      const r0 = R * (0.28 + 0.85 * exit), r1 = R * s.len * (0.65 + 0.45 * out(k));
      if (r1 - r0 < 6) continue;
      const w = s.w * (1 - exit * 0.85);
      const bx = x + nx * s.off, by = y + ny * s.off;
      const rMid = lerp(r0, r1, 0.35);
      g.beginPath();
      g.moveTo(bx + ca * r0, by + sa * r0);
      g.lineTo(bx + ca * rMid + nx * w * 0.5, by + sa * rMid + ny * w * 0.5);
      g.lineTo(bx + ca * r1, by + sa * r1);
      g.lineTo(bx + ca * rMid - nx * w * 0.5, by + sa * rMid - ny * w * 0.5);
      g.closePath();
      g.fillStyle = P.ink; g.fill();
    }
  }, layer);
}

// 10. SHUNPO AFTERIMAGE DASH (Segmented Bar bold shark-fin hot-pink speed wedges + layered razor horizontal navy speed needles!)
function afterimageDash(x0, x1, y, { w = 68, h = 34, r = 17, steps = 0, life = 0.32, layer } = {}) {
  const dir = x1 >= x0 ? 1 : -1;
  const cols = ['#eceaff', '#cfcaff', '#a39ef8'];
  add(life, (k) => {
    const head = out(clamp(k / 0.34)), tail = inn(clamp((k - 0.14) / 0.86));
    if (head - tail < 0.03) return;
    const shrink = 1 - inn(clamp((k - 0.44) / 0.56));
    for (let i = 0; i < steps; i++) {
      const u = (i + 0.35) / (steps + 0.35);
      if (head < u * 0.6 || tail > u + 0.18) continue;
      const cx = lerp(x0, x1, u);
      const cw = w * (1 + 0.28 * (1 - tail)) * shrink;
      const ch = h * (0.78 + 0.18 * (i / steps)) * shrink;
      if (cw < 4 || ch < 3) continue;
      const rr = Math.min(r * shrink, ch / 2, cw / 2);
      g.beginPath(); g.roundRect(cx - cw / 2, y - ch / 2, cw, ch, rr);
      g.fillStyle = cols[Math.min(cols.length - 1, i)]; g.fill();
    }
    const span = Math.max(120, Math.abs(x1 - x0) + 74);
    const mid = (x0 + x1) * 0.5;
    const xStart = mid - dir * (span * 0.56), xEnd = mid + dir * (span * 0.56);
    const xA = lerp(xStart, xEnd, tail), xB = lerp(xStart, xEnd, head);
    if (Math.abs(xB - xA) < 10) return;
    for (const side of [-1, 1]) {
      // Twin stacked razor-tapered navy speed lines slicing wide past the bar!
      for (const [dy, thM, leadOff] of [[h * 0.5 + 9, 2.8, 12], [h * 0.5 + 15, 1.9, -8]]) {
        const ly = y + side * dy;
        const th = thM * (1 - tail * 0.82);
        const lx0 = xA - dir * 10, lx1 = xB + dir * leadOff;
        const lMid = lerp(lx0, lx1, 0.72);
        g.beginPath();
        g.moveTo(lx0, ly); g.lineTo(lMid, ly - th * 0.5); g.lineTo(lx1, ly); g.lineTo(lMid, ly + th * 0.5);
        g.closePath(); g.fillStyle = P.ink; g.fill();
      }
      // Twin bold shark-fin hot-pink speed wedges flanking outside (matching concept-i Frame 3!)
      const py = y + side * (h * 0.5 + 22);
      const finH = 11.5 * tune.fxScale * (1 - tail * 0.78);
      for (const [u0, u1] of [[0.06, 0.56], [0.46, 0.96]]) {
        const fx0 = lerp(xA, xB, u0), fx1 = lerp(xA, xB, u1);
        if (Math.abs(fx1 - fx0) < 8) continue;
        g.beginPath();
        g.moveTo(fx0, py + side * 1.5);
        g.lineTo(fx0 + dir * 4, py + side * finH);
        g.lineTo(fx1 + dir * 16, py);
        g.closePath();
        g.fillStyle = P.accent; g.fill();
      }
    }
  }, layer);
}

// 10b. CAPE-WHIP SPIRAL WIND VORTEX + FLOOR CLOUD (Accordion Beat 3: sculpted diagonal wind-stem feeding billowing floor cloud + ukiyo-e spiral horn curling cleanly OUTWARD & UP!)
function capeVortex(x, y, { dir = 1, scale = 1, life = 0.30, layer } = {}) {
  const sc = scale * tune.fxScale;
  const lobes = [
    { ox: 0.0, oy: 0.0, r: 0.96 },
    { ox: 0.56, oy: -0.34, r: 0.76 },
    { ox: 0.62, oy:  0.34, r: 0.66 },
    { ox: -0.48, oy:  0.22, r: 0.68 },
    { ox: -0.34, oy: -0.44, r: 0.58 },
  ];
  add(life, (k, t) => {
    const enter = out(clamp(k / 0.22));
    const exit = inn(clamp((k - 0.54) / 0.46));
    const s = back(clamp(t / 0.06)) * (1 - exit);
    if (s < 0.08) return;
    // Floor cloud billows cleanly OUTWARD-DOWNWARD outside the cape corners
    const cx0 = x + dir * (46 + 26 * enter) * sc;
    const cy0 = y + (40 + 20 * enter) * sc;

    // 1. Diagonal sweeping two-tone cel wind-stem connecting cape lower corner straight into the billowing floor cloud!
    const stemS = (1 - exit * 0.9) * out(clamp(k / 0.18));
    if (stemS > 0.1) {
      const sx0 = x - dir * 18 * sc, sy0 = y - 10 * sc;
      const sx1 = cx0 - dir * 8 * sc, sy1 = cy0 - 6 * sc;
      const mx = lerp(sx0, sx1, 0.48) - dir * 4 * sc, my = lerp(sy0, sy1, 0.52) + 8 * sc;
      const sp = new Path2D();
      sp.moveTo(sx0, sy0);
      sp.quadraticCurveTo(mx - dir * 5 * sc, my - 7 * sc, sx1 + dir * 5 * sc, sy1 - 9 * sc);
      sp.lineTo(sx1 - dir * 9 * sc, sy1 + 9 * sc);
      sp.quadraticCurveTo(mx + dir * 9 * sc, my + 7 * sc, sx0 - dir * 2 * sc, sy0 + 4 * sc);
      sp.closePath();
      shape(sp, 1.4, 2.8, P.fill, P.ink);
    }

    // 2. Sculpted ukiyo-e anime wind spiral horn sweeping OUTWARD past the cape flank & curling UPWARD into a bold volute!
    const head = out(clamp(k / 0.26)), tail = inn(clamp((k - 0.34) / 0.66));
    if (head - tail > 0.04) {
      const N = 26, outer = [];
      for (let i = 0; i <= N; i++) {
        const f = i / N;
        const u = lerp(tail, head, f);
        let px, py;
        if (u < 0.46) {
          const q = u / 0.46;
          px = x + dir * (-8 + 56 * q) * sc;
          py = y + (-8 + 20 * Math.pow(q, 1.05)) * sc;
        } else {
          const q = (u - 0.46) / 0.54;
          const a = (Math.PI * 0.5) - q * Math.PI * 1.62;
          const rad = lerp(26, 8, q) * sc;
          const scx = x + dir * 50 * sc, scy = y - 14 * sc;
          px = scx + dir * Math.cos(a) * rad;
          py = scy + Math.sin(a) * rad;
        }
        const env = Math.pow(f, 0.65) * Math.pow(1 - f, 0.60) * 3.1 * (1 - exit * 0.85);
        outer.push([px, py, 13.0 * sc * env]);
      }
      const top = [], bot = [];
      for (let i = 0; i < outer.length; i++) {
        const p = outer[i], prev = outer[Math.max(0, i - 1)], next = outer[Math.min(outer.length - 1, i + 1)];
        const dx = next[0] - prev[0], dy = next[1] - prev[1], l = Math.hypot(dx, dy) || 1;
        const nx = -dy / l, ny = dx / l, hw = p[2];
        top.push([p[0] + nx * hw, p[1] + ny * hw]);
        bot.push([p[0] - nx * hw, p[1] - ny * hw]);
      }
      const sp = new Path2D();
      sp.moveTo(top[0][0], top[0][1]);
      for (let i = 1; i < top.length; i++) sp.lineTo(top[i][0], top[i][1]);
      for (let i = bot.length - 1; i >= 0; i--) sp.lineTo(bot[i][0], bot[i][1]);
      sp.closePath();
      shape(sp, 1.5, 3.2, P.fill, P.ink);
    }

    // 3. Sculpted billowing Yoshinari floor cloud erupting at the tip of the wind-stem!
    const baseR = 26 * sc * (0.54 + 0.54 * enter) * (1 - exit * 0.85);
    const cu = new Path2D();
    const pts = [];
    for (const lb of lobes) {
      const lx = cx0 + dir * lb.ox * baseR * 0.78;
      const ly = cy0 + lb.oy * baseR * 0.78;
      const rr = baseR * lb.r * (1 + 0.05 * Math.sin(t * 8 + lb.ox * 4));
      pts.push([lx, ly, rr]);
      cu.moveTo(lx + rr, ly); cu.arc(lx, ly, rr, 0, TAU);
    }
    g.save(); g.lineWidth = 4.2 * Math.min(1, s + 0.2); g.strokeStyle = P.ink; g.stroke(cu); g.restore();
    g.save(); g.clip(cu);
    g.fillStyle = P.shade; g.fillRect(-1e4, -1e4, 2e4, 2e4);
    g.save(); g.translate(-dir * baseR * 0.18, -baseR * 0.30); g.fillStyle = P.fill; g.fill(cu); g.restore();
    g.strokeStyle = P.line; g.lineWidth = 1.3; g.beginPath();
    for (let i = 0; i < 4; i++) {
      const [lx, ly, rr] = pts[i];
      if (rr > 5) { g.moveTo(lx + Math.cos(-2.4) * rr * 0.75, ly + Math.sin(-2.4) * rr * 0.75); g.arc(lx, ly, rr * 0.75, -2.4, -0.45); }
    }
    g.stroke();
    g.restore();
  }, layer);
}

// 10c. HORIZONTAL WIND SPEAR GUST (Accordion Beat 2 seam crack: long razor-tapered cel wind blade!)
function windSpear(x, y, { dir = 1, len = 112, thick = 7.5, life = 0.28, layer } = {}) {
  len *= tune.fxScale; thick *= tune.fxScale;
  add(life, (k) => {
    const head = out(clamp(k / 0.34)), tail = inn(clamp((k - 0.16) / 0.84));
    if (head - tail < 0.03) return;
    const x0 = x + dir * len * tail * 0.65, x1 = x + dir * len * (0.28 + 0.82 * head);
    const xm = lerp(x0, x1, 0.38), th = thick * (1 - tail * 0.85);
    const p = new Path2D();
    p.moveTo(x0, y);
    p.quadraticCurveTo(xm, y - th, x1, y);
    p.quadraticCurveTo(xm, y + th * 0.85, x0, y);
    p.closePath();
    shape(p, 1.25, 2.2, P.fill, P.ink);
    // Flanking thinner speed needle just below
    const ly = y + 9 * tune.fxScale, l0 = x0 + dir * 10, l1 = x1 - dir * 12;
    if (Math.abs(l1 - l0) > 8) {
      g.beginPath();
      g.moveTo(l0, ly); g.lineTo(lerp(l0, l1, 0.5), ly - 1.4 * (1 - tail)); g.lineTo(l1, ly); g.lineTo(lerp(l0, l1, 0.5), ly + 1.4 * (1 - tail));
      g.closePath(); g.fillStyle = P.ink; g.fill();
    }
  }, layer);
}

// 10d. SKID-BRAKE CURLING ANIME DUST WAVE (Segmented Bar Beat 4: sculpted billowing brake dust with iconic spiral curl behind heel!)
function brakeDust(x, y, { dir = 1, scale = 1, life = 0.52, layer } = {}) {
  const sc = scale * tune.fxScale;
  // dir = travel direction (+1 moving right, so dust billows BEHIND to the left & curls up!)
  const backDir = -dir;
  const lobes = [
    { ox: 0.00, oy: 0.00, r: 0.95 },
    { ox: 0.68, oy: 0.16, r: 0.78 },
    { ox: 1.22, oy: 0.24, r: 0.56 },
    { ox: 0.42, oy: -0.52, r: 0.72 },
    { ox: 0.94, oy: -0.34, r: 0.58 },
    { ox: -0.45, oy: 0.20, r: 0.62 },
  ];
  add(life, (k, t) => {
    const enter = out(clamp(k / 0.18));
    const exit = inn(clamp((k - 0.54) / 0.46));
    const s = back(clamp(t / 0.05)) * (1 - exit);
    if (s < 0.08) return;
    const baseR = 21 * sc * (0.62 + 0.46 * enter) * (1 - exit * 0.85);
    const bx = x + backDir * (18 + 18 * enter) * sc;
    const by = y + 3 * sc;
    const u = new Path2D();
    for (const lb of lobes) {
      const cx = bx + backDir * lb.ox * baseR * 0.92;
      const cy = by + lb.oy * baseR * 0.82 - enter * 4 * sc;
      const rr = baseR * lb.r * (1 + 0.05 * Math.sin(t * 8 + lb.ox * 5));
      u.moveTo(cx + rr, cy); u.arc(cx, cy, rr, 0, TAU);
    }
    g.save(); g.lineWidth = 3.8 * Math.min(1, s + 0.2); g.strokeStyle = P.ink; g.stroke(u); g.restore();
    g.save(); g.clip(u);
    g.fillStyle = P.shade; g.fillRect(-1e4, -1e4, 2e4, 2e4);
    g.save(); g.translate(dir * baseR * 0.18, -baseR * 0.36); g.fillStyle = P.fill; g.fill(u); g.restore();
    // Iconic anime interior spiral curl on the trailing lobe!
    const sx = bx + backDir * baseR * 0.98, sy = by + baseR * 0.04;
    g.strokeStyle = P.ink; g.lineWidth = 1.85; g.beginPath();
    for (let i = 0; i <= 18; i++) {
      const a = (i / 18) * Math.PI * 2.15;
      const rr = baseR * (0.38 - 0.30 * (i / 18));
      const px = sx + backDir * Math.cos(a) * rr, py = sy + Math.sin(a) * rr;
      g[i ? 'lineTo' : 'moveTo'](px, py);
    }
    g.stroke();
    g.restore();
    // Crisp skid-brake ground friction lines shooting back along the baseline
    for (const dy of [-2, 4]) {
      const lx0 = x + dir * 10 * sc, lx1 = x + backDir * (44 + 28 * enter) * sc;
      g.strokeStyle = P.ink; g.lineWidth = 2.1 * (1 - exit * 0.85);
      g.beginPath(); g.moveTo(lx0, y + (11 + dy) * sc); g.lineTo(lx1, y + (11 + dy) * sc); g.stroke();
    }
  }, layer);
}

// 10e. IGNITION CROSS-FLARE (AI Prompt Composer Beat 3: blazing 8-point hot-pink anime cross-flare + converging navy tension needles!)
function ignitionFlare(x, y, { r = 74, life = 0.22, layer } = {}) {
  r *= tune.fxScale;
  const needles = Array.from({ length: 14 }, (_, i) => ({
    a: (i / 14) * TAU + rnd(-0.08, 0.08),
    r0: r * rnd(0.54, 0.72),
    r1: r * rnd(0.95, 1.32),
    w: rnd(1.8, 3.0),
  }));
  add(life, (k, t) => {
    const enter = back(clamp(k / 0.34));
    const exit = inn(clamp((k - 0.56) / 0.44));
    const s = enter * (1 - exit * 0.9);
    if (s < 0.08) return;
    // 1. Converging radial navy tension speed needles
    for (const nd of needles) {
      const ca = Math.cos(nd.a), sa = Math.sin(nd.a), nx = -sa, ny = ca;
      const d0 = nd.r0 * (1.1 - 0.25 * out(k)), d1 = nd.r1 * (1.08 - 0.22 * out(k));
      const w = nd.w * (1 - exit * 0.8);
      g.beginPath();
      g.moveTo(x + ca * d0, y + sa * d0);
      g.lineTo(x + ca * lerp(d0, d1, 0.5) + nx * w * 0.45, y + sa * lerp(d0, d1, 0.5) + ny * w * 0.45);
      g.lineTo(x + ca * d1, y + sa * d1);
      g.lineTo(x + ca * lerp(d0, d1, 0.5) - nx * w * 0.45, y + sa * lerp(d0, d1, 0.5) - ny * w * 0.45);
      g.closePath();
      g.fillStyle = P.ink; g.fill();
    }
    // 2. Massive razor-sharp 8-point hot-pink anime cross-flare star!
    const drawStar = (R, innerR, rotOff, col) => {
      const p = new Path2D();
      for (let i = 0; i < 16; i++) {
        const a = rotOff + (i / 16) * TAU;
        const rr = i % 2 ? innerR : (i % 4 === 0 ? R : R * 0.84);
        p[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr);
      }
      p.closePath();
      g.fillStyle = col; g.fill(p);
    };
    drawStar(r * s, r * 0.16 * s, 0, P.accent);
    drawStar(r * 0.42 * s, r * 0.10 * s, 0, P.fill);
  }, layer);
}

// 11. VERTICAL ROCKET BEAM JET (AI Prompt Composer Beat 4: 3D launch collar + huge Yoshinari base clouds + tapered cel beam + wide shock ring + blazing pink nose flames + ↑ orb!)
function beamJet(x, y, { height = 148, width = 34, life = 0.46, drawOrb = true, layer } = {}) {
  height *= tune.fxScale; width *= tune.fxScale;
  const baseLobes = [
    { ox: 0.42, oy:  0.08, r: 0.78 },
    { ox: 0.88, oy: -0.10, r: 0.96 },
    { ox: 1.32, oy:  0.04, r: 0.74 },
    { ox: 1.12, oy: -0.44, r: 0.64 },
    { ox: 0.68, oy: -0.42, r: 0.58 },
  ];
  add(life, (k, t) => {
    const shoot = out(clamp(k / 0.28));
    const exit = inn(clamp((k - 0.36) / 0.64));
    const H = height * (0.30 + 0.78 * shoot);
    const W = width * back(clamp(t / 0.08)) * (1 - exit * 0.95);
    if (W < 1.4) return;
    const yBase = y + 8, yTop = y - H;

    // 1. Massive symmetrical Yoshinari billowing base clouds erupting wide left & right around the launch pad!
    const cloudR = 23 * tune.fxScale * (0.50 + 0.56 * shoot) * (1 - exit * 0.85);
    for (const side of [-1, 1]) {
      const cu = new Path2D();
      const pts = [];
      for (const lb of baseLobes) {
        const cx = x + side * (W * 0.42 + lb.ox * 52 * tune.fxScale * (0.55 + 0.52 * shoot));
        const cy = yBase + lb.oy * 38 * tune.fxScale * (0.45 + 0.62 * shoot);
        const rr = cloudR * lb.r * (1 + 0.05 * Math.sin(t * 7 + lb.ox * 5));
        pts.push([cx, cy, rr]);
        cu.moveTo(cx + rr, cy); cu.arc(cx, cy, rr, 0, TAU);
      }
      g.save(); g.lineWidth = 4.0 * (1 - exit * 0.5); g.strokeStyle = P.ink; g.stroke(cu); g.restore();
      g.save(); g.clip(cu);
      g.fillStyle = P.shade; g.fillRect(-1e4, -1e4, 2e4, 2e4);
      g.save(); g.translate(-side * cloudR * 0.16, -cloudR * 0.28); g.fillStyle = P.fill; g.fill(cu); g.restore();
      g.strokeStyle = P.line; g.lineWidth = 1.3; g.beginPath();
      for (let i = 0; i < 4; i++) {
        const [cx, cy, rr] = pts[i];
        if (rr > 5) { g.moveTo(cx + Math.cos(-2.4) * rr * 0.75, cy + Math.sin(-2.4) * rr * 0.75); g.arc(cx, cy, rr * 0.75, -2.4, -0.45); }
      }
      g.stroke();
      g.restore();
    }

    // 2. 3D oval launch pad pedestal collar anchored at the socket
    const pedW = W * 0.96, pedH = 11 * tune.fxScale * (1 - exit * 0.85);
    g.save();
    g.beginPath(); g.ellipse(x, yBase + 4, pedW, pedH, 0, 0, TAU);
    g.fillStyle = P.shadeDeep; g.fill(); g.strokeStyle = P.ink; g.lineWidth = 2.6 * (1 - exit * 0.5); g.stroke();
    g.beginPath(); g.ellipse(x, yBase - 2, pedW * 0.92, pedH * 0.82, 0, 0, TAU);
    g.fillStyle = P.shade; g.fill(); g.strokeStyle = P.ink; g.lineWidth = 2.2 * (1 - exit * 0.5); g.stroke();
    g.restore();

    // 3. Back half of wide 3D horizontal elliptical shockwave ring behind the beam
    const ringY = lerp(yBase, yTop, 0.52);
    const rRx = 78 * tune.fxScale * (0.42 + 0.68 * shoot);
    const rRy = 18 * tune.fxScale * (0.42 + 0.68 * shoot);
    const rLw = 6.5 * tune.fxScale * (1 - exit * 0.9);
    if (rLw > 0.5) {
      g.save();
      g.beginPath(); g.ellipse(x, ringY, rRx, rRy, 0, Math.PI, TAU);
      g.strokeStyle = P.ink; g.lineWidth = rLw + 3.2; g.stroke();
      g.strokeStyle = P.shade; g.lineWidth = rLw; g.stroke();
      g.restore();
    }

    // 4. Tapered cel beam column (crisp navy outline + flat lavender sheath + pure white core + inner vertical rush streaks!)
    const p = new Path2D();
    p.moveTo(x - W * 0.78, yBase - 2);
    p.lineTo(x - W * 0.30, yTop);
    p.lineTo(x + W * 0.30, yTop);
    p.lineTo(x + W * 0.78, yBase - 2);
    p.quadraticCurveTo(x, yBase + pedH * 0.55, x - W * 0.78, yBase - 2);
    p.closePath();
    g.save();
    g.lineWidth = 3.4 * (1 - exit * 0.5); g.strokeStyle = P.ink; g.stroke(p);
    g.fillStyle = P.shade; g.fill(p);
    g.save(); g.clip(p);
    const core = new Path2D();
    core.moveTo(x - W * 0.46, yBase + 4);
    core.lineTo(x - W * 0.16, yTop); core.lineTo(x + W * 0.16, yTop);
    core.lineTo(x + W * 0.46, yBase + 4); core.closePath();
    g.fillStyle = P.fill; g.fill(core);
    // Subtle anime vertical energy rush lines inside the beam
    g.strokeStyle = P.line; g.lineWidth = 1.3;
    g.beginPath();
    g.moveTo(x - W * 0.22, yBase - 6); g.lineTo(x - W * 0.08, yTop + 18);
    g.moveTo(x + W * 0.24, yBase - 12); g.lineTo(x + W * 0.10, yTop + 26);
    g.stroke();
    g.restore();

    // 5. Front half of wide 3D horizontal shockwave ring wrapping cleanly IN FRONT of the beam!
    if (rLw > 0.5) {
      g.beginPath(); g.ellipse(x, ringY, rRx, rRy, 0, 0, Math.PI);
      g.strokeStyle = P.ink; g.lineWidth = rLw + 3.2; g.stroke();
      g.strokeStyle = P.fill; g.lineWidth = rLw; g.stroke();
    }

    // 6. Fierce multi-spike blazing hot-pink & white rocket nose flames right under the launching ↑ orb!
    if (exit < 0.74) {
      const fSc = (1 - exit / 0.74) * back(clamp(t / 0.07));
      const fy = yTop + 4;
      const fl = new Path2D();
      fl.moveTo(x - W * 0.96 * fSc, fy + 22 * fSc);
      fl.lineTo(x - W * 0.48 * fSc, fy - 4 * fSc);
      fl.lineTo(x - W * 0.34 * fSc, fy + 32 * fSc);
      fl.lineTo(x - W * 0.14 * fSc, fy + 4 * fSc);
      fl.lineTo(x, fy + 42 * fSc);
      fl.lineTo(x + W * 0.14 * fSc, fy + 4 * fSc);
      fl.lineTo(x + W * 0.34 * fSc, fy + 32 * fSc);
      fl.lineTo(x + W * 0.48 * fSc, fy - 4 * fSc);
      fl.lineTo(x + W * 0.96 * fSc, fy + 22 * fSc);
      fl.lineTo(x + W * 0.54 * fSc, fy - 14 * fSc);
      fl.lineTo(x - W * 0.54 * fSc, fy - 14 * fSc);
      fl.closePath();
      g.fillStyle = P.accent; g.fill(fl);
      // White hot inner chevron core
      const fc = new Path2D();
      fc.moveTo(x - W * 0.36 * fSc, fy + 10 * fSc);
      fc.lineTo(x, fy + 24 * fSc);
      fc.lineTo(x + W * 0.36 * fSc, fy + 10 * fSc);
      fc.lineTo(x, fy - 8 * fSc);
      fc.closePath();
      g.fillStyle = P.fill; g.fill(fc);
    }

    // 7. Crisp dark-navy ↑ rocket button orb riding proudly RIGHT ON TOP of the flames!
    if (drawOrb && exit < 0.80) {
      const orbR = 19 * tune.fxScale * (1 - inn(clamp((k - 0.56) / 0.44)));
      if (orbR > 3) {
        const oy = yTop - orbR * 0.82;
        g.beginPath(); g.arc(x, oy, orbR, 0, TAU);
        g.fillStyle = P.ink; g.fill();
        g.strokeStyle = P.fill; g.lineWidth = 2.8; g.stroke();
        const ar = orbR * 0.46;
        g.beginPath();
        g.moveTo(x, oy + ar); g.lineTo(x, oy - ar);
        g.moveTo(x - ar * 0.85, oy - ar * 0.15); g.lineTo(x, oy - ar); g.lineTo(x + ar * 0.85, oy - ar * 0.15);
        g.strokeStyle = P.fill; g.lineWidth = Math.max(2.2, orbR * 0.16); g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke();
      }
    }
    g.restore();
  }, layer);
}

// 11b. CURLING SMOKE RING WISP (AI Prompt Composer Beat 5: graceful S-tail rising smoothly into a wavy cel smoke ring!)
function smokeRingWisp(x, y, { r = 28, life = 0.96, layer } = {}) {
  r *= tune.fxScale;
  const ph = rnd(TAU);
  add(life, (k, t) => {
    const enter = out(clamp(k / 0.32));
    const exit = inn(clamp((k - 0.58) / 0.42));
    const s = back(clamp(t / 0.18)) * (1 - exit);
    if (s < 0.06) return;
    const rx = x - 14 * enter * tune.fxScale, ry = y - (24 + 34 * enter) * tune.fxScale;
    // 1. Delicate S-curved lavender+white rising smoke wisp connecting socket to the ring
    const tailAlive = 1 - inn(clamp((k - 0.24) / 0.56));
    if (tailAlive > 0.08) {
      const tp = new Path2D();
      const y0 = y - 6 * (1 - tailAlive), y1 = ry + r * 0.36;
      const w0 = 2.0 * tailAlive, w1 = 9.5 * tailAlive * s;
      tp.moveTo(x + 6, y0);
      tp.bezierCurveTo(x + 22, lerp(y0, y1, 0.35), rx - 22, lerp(y0, y1, 0.68), rx + w1, y1);
      tp.lineTo(rx - w1 * 0.6, y1);
      tp.bezierCurveTo(rx - 30, lerp(y0, y1, 0.68), x + 12, lerp(y0, y1, 0.35), x + 6 - w0, y0);
      tp.closePath();
      shape(tp, 1.15, 2.2, P.fill, P.line);
    }
    // 2. Wavy two-tone cel smoke ring halo floating at top
    const hole = 0.44 + 0.18 * k, p = new Path2D();
    for (const [m, bump] of [[1, 0.11], [hole, 0.06]]) {
      for (let i = 0; i <= 48; i++) {
        const a = (i / 48) * TAU;
        const rr = r * s * m * (1 + bump * Math.sin(a * 6 + ph + t * 2));
        const ex = Math.cos(a) * rr * 1.15, ey = Math.sin(a) * rr * 0.48;
        p[i ? 'lineTo' : 'moveTo'](rx + ex, ry + ey);
      }
    }
    g.save(); g.lineWidth = 2.8; g.strokeStyle = P.line; g.stroke(p); g.restore();
    g.save(); g.clip(p, 'evenodd');
    g.fillStyle = P.shade; g.fillRect(-1e4, -1e4, 2e4, 2e4);
    g.translate(-r * 0.08, -r * 0.22); g.fillStyle = P.fill; g.fill(p, 'evenodd');
    g.restore();
  }, layer);
}

// 12. TOWERING YOSHINARI GROUND-SLAM SMOKE CRATER (Modal Dialog Beat 3: massive symmetrical billowing smoke plumes curling UP past the top corners + jagged hot-pink bolts!)
function groundSlamSmoke(x, y, { halfW = 128, height = 112, life = 0.66, bolts = true, layer } = {}) {
  halfW *= tune.fxScale; height *= tune.fxScale;
  for (const side of [-1, 1]) {
    // 8 asymmetric Yoshinari lobes rolling wide along the floor AND towering high up past the squashed card corners!
    const lobes = [
      { ox: 0.36, oy:  0.02, r: 0.72 },
      { ox: 0.74, oy: -0.06, r: 0.92 },
      { ox: 1.14, oy: -0.02, r: 0.78 },
      { ox: 1.34, oy: -0.26, r: 0.68 },
      { ox: 1.06, oy: -0.52, r: 1.04 },
      { ox: 0.86, oy: -0.92, r: 0.96 },
      { ox: 0.56, oy: -1.10, r: 0.76 },
      { ox: 0.34, oy: -0.82, r: 0.58 },
    ];
    add(life, (k, t) => {
      const roll = out(clamp(k / 0.24));
      const exit = inn(clamp((k - 0.56) / 0.44));
      const s = back(clamp(t / 0.07)) * (1 - exit);
      if (s < 0.08) return;
      const baseR = 35 * tune.fxScale * (0.58 + 0.54 * roll) * (1 - exit * 0.85);
      const u = new Path2D();
      const pts = [];
      for (const lb of lobes) {
        const cx = x + side * (halfW * 0.24 + lb.ox * halfW * (0.48 + 0.52 * roll));
        const cy = y + lb.oy * height * (0.42 + 0.74 * roll) - exit * 12;
        const rr = baseR * lb.r * (1 + 0.05 * Math.sin(t * 7 + lb.ox * 5));
        pts.push([cx, cy, rr]);
        u.moveTo(cx + rr, cy); u.arc(cx, cy, rr, 0, TAU);
      }
      g.save(); g.lineWidth = 4.4 * Math.min(1, s + 0.2); g.strokeStyle = P.ink; g.stroke(u); g.restore();
      g.save(); g.clip(u);
      g.fillStyle = P.shade; g.fillRect(-1e4, -1e4, 2e4, 2e4);
      g.save(); g.translate(-side * baseR * 0.22, -baseR * 0.34); g.fillStyle = P.fill; g.fill(u); g.restore();
      g.strokeStyle = P.line; g.lineWidth = 1.45; g.beginPath();
      for (let i = 0; i < 6; i++) {
        const [cx, cy, rr] = pts[i];
        if (rr > 7) { g.moveTo(cx + Math.cos(-2.45) * rr * 0.76, cy + Math.sin(-2.45) * rr * 0.76); g.arc(cx, cy, rr * 0.76, -2.45, -0.4); }
      }
      g.stroke();
      g.restore();

      // Jagged hot-pink crater impact bolts shooting diagonally above & below the smoke (matching concept-l Frame 3!)
      if (bolts && exit < 0.55) {
        const bSc = (1 - exit / 0.55) * back(clamp(t / 0.08));
        // Upper diagonal lightning zig stabbing proudly into the open crater gap above the squashed top lip!
        g.save(); g.translate(x + side * halfW * 0.22, y - height * 0.44); g.scale(side * bSc, bSc);
        g.fillStyle = P.accent; g.beginPath();
        g.moveTo(-4, 6); g.lineTo(14, -36); g.lineTo(2, -30); g.lineTo(26, -86); g.lineTo(0, -18); g.lineTo(12, -22); g.closePath();
        g.fill(); g.restore();
        // Lower outward floor impact spike
        g.save(); g.translate(x + side * halfW * 0.34, y + 8); g.scale(side * bSc, bSc);
        g.fillStyle = P.accent; g.beginPath();
        g.moveTo(0, 0); g.lineTo(48, 22); g.lineTo(26, 6); g.lineTo(62, 12); g.lineTo(14, -4); g.closePath();
        g.fill(); g.restore();
      }
    }, layer);
  }
}

// 12b. VERTICAL ZIP-UP SMEAR VORTEX TAIL + FLOOR CLOUD RING (Modal Dialog Beat 5: single sculpted tapered two-tone cel vortex tail pulling cleanly out of billowing floor cloud!)
function zipTail(x, y, { height = 175, width = 34, life = 0.38, layer } = {}) {
  height *= tune.fxScale; width *= tune.fxScale;
  const ringLobes = Array.from({ length: 9 }, (_, i) => {
    const a = (i / 9) * TAU;
    return { ox: Math.cos(a) * 52, oy: Math.sin(a) * 16, r: rnd(15, 22) };
  });
  add(life, (k, t) => {
    const zip = out(clamp(k / 0.34));
    const exit = inn(clamp((k - 0.34) / 0.66));
    const s = back(clamp(t / 0.08)) * (1 - exit);
    if (s < 0.06) return;
    // 1. Billowing circular floor smoke ring where the dialog vanished!
    const cu = new Path2D();
    for (const lb of ringLobes) {
      const cx = x + lb.ox * (0.58 + 0.56 * zip) * tune.fxScale;
      const cy = y + 48 * tune.fxScale + lb.oy * (0.58 + 0.56 * zip) * tune.fxScale;
      const rr = lb.r * tune.fxScale * s;
      if (rr > 1.5) { cu.moveTo(cx + rr, cy); cu.arc(cx, cy, rr, 0, TAU); }
    }
    g.save(); g.lineWidth = 3.8 * Math.min(1, s + 0.2); g.strokeStyle = P.ink; g.stroke(cu); g.restore();
    g.save(); g.clip(cu);
    g.fillStyle = P.shade; g.fillRect(-1e4, -1e4, 2e4, 2e4);
    g.save(); g.translate(-4, -8); g.fillStyle = P.fill; g.fill(cu); g.restore();
    g.restore();

    // 2. Single sleek sculpted tapered cel smear vortex tail connecting the rising card down to the smoke ring center!
    const yBot = y + 46 * tune.fxScale;
    const yTop = yBot - height * (0.35 + 0.85 * zip);
    const wTop = width * (1 - exit * 0.92);
    if (wTop > 1.5) {
      const p = new Path2D();
      p.moveTo(x - wTop * 0.68, yTop);
      p.quadraticCurveTo(x - wTop * 0.22, lerp(yTop, yBot, 0.52), x, yBot);
      p.quadraticCurveTo(x + wTop * 0.22, lerp(yTop, yBot, 0.52), x + wTop * 0.68, yTop);
      p.closePath();
      shape(p, 1.4, 3.2, P.fill, P.ink);
    }
    // Flanking tiny upward motion ticks around the floor ring
    for (const side of [-1, 1]) {
      const tx = x + side * 68 * tune.fxScale;
      g.strokeStyle = P.ink; g.lineWidth = 2.0 * (1 - exit);
      g.beginPath();
      g.moveTo(tx, y + 32 * tune.fxScale); g.lineTo(tx + side * 6, y + 12 * tune.fxScale);
      g.moveTo(tx + side * 12, y + 40 * tune.fxScale); g.lineTo(tx + side * 18, y + 26 * tune.fxScale);
      g.stroke();
    }
  }, layer);
}

// 12c. UNIFIED DIALOG ZIP-UP DISMISS (answers s84 / crop-s84-2e.png: angled 3D blade seamlessly melting into sculpted vertical cel vortex tail + hollow O-ring floor smoke crater!)
function dialogZipDismiss(x, y, { bladeW = 54, bladeH = 128, tailH = 148, life = 0.40, layer } = {}) {
  const sc = tune.fxScale;
  const ringLobes = [
    { a: -0.05, rx: 1.00, ry: 0.96, r: 24 },
    { a:  0.48, rx: 1.04, ry: 1.02, r: 22 },
    { a:  1.05, rx: 0.98, ry: 1.08, r: 25 },
    { a:  1.62, rx: 0.96, ry: 1.12, r: 26 },
    { a:  2.20, rx: 1.02, ry: 1.04, r: 23 },
    { a:  2.76, rx: 1.05, ry: 0.96, r: 24 },
    { a:  3.32, rx: 1.02, ry: 0.94, r: 22 },
    { a:  3.96, rx: 0.96, ry: 0.92, r: 20 },
    { a:  4.68, rx: 0.92, ry: 0.90, r: 19 },
    { a:  5.38, rx: 0.98, ry: 0.92, r: 21 },
  ];
  add(life, (k, t) => {
    const zip = out(clamp(k / 0.34));
    const exit = inn(clamp((k - 0.42) / 0.58));
    const s = back(clamp(t / 0.06)) * (1 - exit);
    if (s < 0.06) return;

    const ringY = y + 54 * sc;
    const Rx = 56 * sc * (0.64 + 0.44 * zip), Ry = 21 * sc * (0.64 + 0.44 * zip);

    // 1. TRUE HOLLOW O-RING FLOOR CLOUD (billowing outer ring with clean open scalloped white center hole!)
    const outer = new Path2D();
    for (const lb of ringLobes) {
      const cx = x + Math.cos(lb.a) * Rx * lb.rx;
      const cy = ringY + Math.sin(lb.a) * Ry * lb.ry;
      const rr = lb.r * sc * s;
      if (rr > 1.5) { outer.moveTo(cx + rr, cy); outer.arc(cx, cy, rr, 0, TAU); }
    }
    g.save();
    g.lineWidth = 4.6 * Math.min(1, s + 0.2); g.strokeStyle = P.ink; g.stroke(outer);
    g.save(); g.clip(outer);
    g.fillStyle = P.shade; g.fillRect(-1e4, -1e4, 2e4, 2e4);
    g.save(); g.translate(-4 * sc, -9 * sc); g.fillStyle = P.fill; g.fill(outer); g.restore();
    g.restore();
    // Carve clean open scalloped hollow center hole right in the middle of the floor cloud (matching crop-s84-2e.png!)
    const hole = new Path2D();
    const hRx = Rx * 0.60, hRy = Ry * 0.64;
    for (let i = 0; i <= 36; i++) {
      const a = (i / 36) * TAU;
      const wobR = 1 + 0.09 * Math.sin(a * 7 + 0.6);
      const px = x + Math.cos(a) * hRx * wobR, py = ringY - 2 * sc + Math.sin(a) * hRy * wobR;
      hole[i ? 'lineTo' : 'moveTo'](px, py);
    }
    hole.closePath();
    g.fillStyle = P.fill; g.fill(hole);
    g.strokeStyle = P.ink; g.lineWidth = 2.6 * Math.min(1, s + 0.2); g.stroke(hole);
    g.restore();

    // 2. Sharp dark-navy upward radial motion ticks bursting around the O-ring (matching crop-s84-2e.png!)
    const tickSpecs = [
      [-64, -16, -78, -38, 2.4], [-52, -22, -60, -34, 1.8], [-74, -4, -84, -12, 1.6],
      [ 48, -22,  58, -42, 2.5], [ 60, -18,  72, -32, 1.9], [ 72, -10,  82, -18, 1.5],
    ];
    g.save(); g.strokeStyle = P.ink; g.lineCap = 'round';
    for (const [x0, y0, x1, y1, lw] of tickSpecs) {
      g.lineWidth = lw * (1 - exit * 0.85);
      g.beginPath();
      g.moveTo(x + x0 * sc, ringY + y0 * sc);
      g.lineTo(x + x1 * sc, ringY + y1 * sc);
      g.stroke();
    }
    g.restore();

    // 3. SEAMLESS UNIFIED RISING 3D BLADE + MELTING VERTICAL CEL SMEAR VORTEX TAIL (zero dividing bottom border!)
    const tipY = ringY - 4 * sc;
    const rise = (42 + 64 * zip) * sc;
    const bH = bladeH * sc * (0.82 + 0.22 * zip);
    const bW = bladeW * sc * (1 - exit * 0.72);
    const cardBotY = tipY - tailH * sc * (0.64 + 0.36 * zip);
    const cardTopY = cardBotY - bH;
    const slant = 16 * sc; // angled 3D perspective top bevel sloping UP toward right (matching crop-s84-2e.png!)
    const thick3D = 10 * sc * (1 - exit * 0.65);

    if (bW > 3) {
      const lx = x - bW * 0.5, rx = x + bW * 0.5;
      const tailL = x - bW * 0.34, tailR = x + bW * 0.34;
      const r = 10 * sc;

      // 3a. Flat-lavender 3D right thickness bevel behind the rising white blade
      const edge3D = new Path2D();
      edge3D.moveTo(rx - 3, cardTopY - slant);
      edge3D.lineTo(rx + thick3D, cardTopY - slant + 4 * sc);
      edge3D.quadraticCurveTo(rx + thick3D + 2, cardTopY - slant + 12 * sc, rx + thick3D, cardTopY - slant + 22 * sc);
      edge3D.lineTo(rx + thick3D, cardBotY - slant * 0.55);
      edge3D.quadraticCurveTo(rx + thick3D, cardBotY - slant * 0.55 + 12 * sc, rx - 2, cardBotY - slant * 0.25);
      edge3D.closePath();
      g.save();
      g.fillStyle = P.shade; g.fill(edge3D);
      g.strokeStyle = P.ink; g.lineWidth = 2.8 * (1 - exit * 0.45); g.lineJoin = 'round'; g.stroke(edge3D);
      g.restore();

      // 3b. ONE CONTINUOUS UNBROKEN WHITE BLADE + TAPERING VORTEX TAIL SILHOUETTE!
      const body = new Path2D();
      body.moveTo(lx, cardTopY + r);
      body.quadraticCurveTo(lx, cardTopY, lx + r, cardTopY - slant * 0.25);
      body.lineTo(rx - r * 0.7, cardTopY - slant);
      body.quadraticCurveTo(rx, cardTopY - slant - 2, rx, cardTopY - slant + r);
      body.lineTo(rx, cardBotY - slant * 0.35);
      // Small organic shoulder lip where the outer right corner melts smoothly into the tapering smear tail!
      body.quadraticCurveTo(rx, cardBotY - slant * 0.1, tailR, cardBotY + 2 * sc);
      body.quadraticCurveTo(lerp(tailR, x, 0.38), lerp(cardBotY, tipY, 0.55), x, tipY);
      body.quadraticCurveTo(lerp(tailL, x, 0.38), lerp(cardBotY, tipY, 0.55), tailL, cardBotY + 8 * sc);
      body.quadraticCurveTo(lx, cardBotY + 6 * sc, lx, cardBotY - 4 * sc);
      body.closePath();

      g.save();
      g.fillStyle = P.fill; g.fill(body);
      // Clip inside the unified blade+tail to paint smooth lavender cel motion shading & razor vertical speed streaks!
      g.save(); g.clip(body);
      // Lower-left lavender smear shade tapering up from tip into tail
      const sh = new Path2D();
      sh.moveTo(tailL - 4, cardBotY - 8 * sc);
      sh.quadraticCurveTo(x - bW * 0.04, lerp(cardBotY, tipY, 0.46), x, tipY);
      sh.lineTo(x + 6 * sc, tipY);
      sh.quadraticCurveTo(tailR + 2, lerp(cardBotY, tipY, 0.60), tailL - 4, cardBotY - 8 * sc);
      sh.closePath();
      g.fillStyle = P.shade; g.fill(sh);
      // Crisp bright white central speed needle piercing straight down through the lavender tail!
      const core = new Path2D();
      core.moveTo(x - bW * 0.16, cardBotY - 22 * sc);
      core.lineTo(x + bW * 0.16, cardBotY - 26 * sc);
      core.lineTo(x + 1.5 * sc, tipY - 8 * sc);
      core.closePath();
      g.fillStyle = P.fill; g.fill(core);
      // Upper-right subtle vertical lavender highlight streak inside blade (matching crop-s84-2e.png!)
      g.beginPath();
      g.moveTo(x + bW * 0.08, cardTopY - slant * 0.55);
      g.lineTo(x + bW * 0.16, cardTopY - slant * 0.65);
      g.lineTo(x + bW * 0.06, cardTopY + bH * 0.42);
      g.closePath();
      g.fillStyle = P.shade; g.fill();
      // Razor-thin vertical cel speed lines melting out of blade down into the vortex tip
      g.strokeStyle = P.ink; g.lineCap = 'round';
      for (const [fx0, yA, yB, lw] of [
        [-0.22, cardBotY - 12 * sc, lerp(cardBotY, tipY, 0.72), 1.6],
        [ 0.24, cardBotY - 20 * sc, lerp(cardBotY, tipY, 0.68), 1.7],
        [ 0.04, cardBotY + 14 * sc, lerp(cardBotY, tipY, 0.92), 1.5],
      ]) {
        g.lineWidth = lw * (1 - exit * 0.6);
        g.beginPath(); g.moveTo(x + bW * fx0, yA); g.lineTo(x + bW * fx0 * 0.22, yB); g.stroke();
      }
      g.restore();

      // Thick crisp dark-navy outer ink contour around the ENTIRE seamless blade + melting vortex tail!
      g.strokeStyle = P.ink; g.lineWidth = 3.0 * (1 - exit * 0.45); g.lineJoin = 'round'; g.stroke(body);
      g.restore();
    }
  }, layer);
}

// 13. 360° WRAPPING ANIME SLASH RIBBON + FACETED CRYSTAL SHARDS (Command Palette Beat 2 matching concept-b!)
function slashWrap(x, y, w, h, { life = 0.36, backLayer } = {}) {
  const sc = tune.fxScale;
  const rx = w * 0.62, ry = h * 0.38;
  // Back half curving behind top-right & right flank of palette
  add(life, (k) => {
    const head = out(clamp(k / 0.34)), tail = inn(clamp((k - 0.22) / 0.78));
    if (head - tail < 0.04) return;
    const a0 = lerp(-0.95, 0.38, tail), a1 = lerp(-0.95, 0.38, head);
    const p = new Path2D();
    for (let i = 0; i <= 22; i++) {
      const f = i / 22, a = lerp(a0, a1, f);
      const th = Math.sin(f * Math.PI) * 14 * sc * (1 - tail * 0.7);
      const px = x + Math.cos(a) * (rx + th) - Math.sin(a) * 16, py = y + Math.sin(a) * (ry + th) - 10;
      p[i ? 'lineTo' : 'moveTo'](px, py);
    }
    for (let i = 22; i >= 0; i--) {
      const f = i / 22, a = lerp(a0, a1, f);
      const th = Math.sin(f * Math.PI) * 6 * sc * (1 - tail * 0.7);
      const px = x + Math.cos(a) * (rx - th) - Math.sin(a) * 16, py = y + Math.sin(a) * (ry - th) - 10;
      p.lineTo(px, py);
    }
    p.closePath();
    g.save(); g.fillStyle = P.accent; g.fill(p); g.strokeStyle = P.ink; g.lineWidth = 2.6; g.stroke(p); g.restore();
  }, backLayer);

  // Front bold sweeping hot-pink crescent ribbon wrapping cleanly across lower front of palette + crisp white highlight!
  add(life, (k) => {
    const head = out(clamp(k / 0.32)), tail = inn(clamp((k - 0.22) / 0.78));
    if (head - tail < 0.04) return;
    const a0 = lerp(0.18, 2.95, tail), a1 = lerp(0.18, 2.95, head);
    const p = new Path2D(), hi = new Path2D();
    for (let i = 0; i <= 26; i++) {
      const f = i / 26, a = lerp(a0, a1, f);
      const env = Math.pow(Math.sin(f * Math.PI), 0.78) * (1 - tail * 0.72);
      const px = x + Math.cos(a) * (rx + 14 * env * sc), py = y + 8 + Math.sin(a) * (ry + 12 * env * sc) - Math.cos(a) * 18;
      p[i ? 'lineTo' : 'moveTo'](px, py);
      const hx = x + Math.cos(a) * (rx + 5 * env * sc), hy = y + 8 + Math.sin(a) * (ry + 4 * env * sc) - Math.cos(a) * 18;
      hi[i ? 'lineTo' : 'moveTo'](hx, hy);
    }
    for (let i = 26; i >= 0; i--) {
      const f = i / 26, a = lerp(a0, a1, f);
      const env = Math.pow(Math.sin(f * Math.PI), 0.78) * (1 - tail * 0.72);
      const px = x + Math.cos(a) * (rx - 9 * env * sc), py = y + 8 + Math.sin(a) * (ry - 7 * env * sc) - Math.cos(a) * 18;
      p.lineTo(px, py);
    }
    p.closePath();
    g.save();
    g.fillStyle = P.accent; g.fill(p);
    g.strokeStyle = P.fill; g.lineWidth = 3.2 * (1 - tail * 0.7); g.lineCap = 'round'; g.stroke(hi);
    g.strokeStyle = P.ink; g.lineWidth = 2.6 * (1 - tail * 0.5); g.lineJoin = 'round'; g.stroke(p);
    g.restore();
  });

  // Large sharp faceted anime diamond crystal shards bursting cleanly OUTSIDE the palette perimeter (never covering row text!)
  const crystals = [
    { ox: -w * 0.30, oy: -h * 0.62, vx: -58, vy: -82, len: 30, wid: 13, rot: -0.68, pink: false },
    { ox:  w * 0.36, oy:  h * 0.44, vx:  72, vy:  46, len: 24, wid: 10, rot:  0.52, pink: false },
    { ox:  w * 0.16, oy:  h * 0.66, vx:  36, vy:  78, len: 28, wid: 12, rot:  1.15, pink: false },
    { ox: -w * 0.56, oy: -h * 0.24, vx: -84, vy: -32, len: 18, wid:  8, rot: -0.95, pink: false },
    { ox: -w * 0.16, oy: -h * 0.74, vx: -24, vy: -76, len: 16, wid:  7, rot: -0.35, pink: true },
    { ox:  w * 0.50, oy:  h * 0.62, vx:  68, vy:  64, len: 15, wid:  6, rot:  0.75, pink: true },
    { ox: -w * 0.42, oy:  h * 0.66, vx: -62, vy:  68, len: 16, wid:  6, rot: -1.10, pink: true },
  ];
  for (const cr of crystals) {
    add(life * 1.15, (k, t) => {
      const s = back(clamp(t / 0.08)) * (1 - inn(clamp((k - 0.52) / 0.48)));
      if (s < 0.1) return;
      const px = x + cr.ox + cr.vx * out(k) * 0.45, py = y + cr.oy + cr.vy * out(k) * 0.45;
      const L = cr.len * sc * s, W = cr.wid * sc * s;
      g.save(); g.translate(px, py); g.rotate(cr.rot + k * 0.35);
      if (cr.pink) {
        g.beginPath(); g.moveTo(0, -L * 0.65); g.lineTo(W * 0.55, L * 0.45); g.lineTo(-W * 0.55, L * 0.45); g.closePath();
        g.fillStyle = P.accent; g.fill(); g.strokeStyle = P.ink; g.lineWidth = 1.8; g.stroke();
      } else {
        // 2-facet cel diamond crystal (white left facet, flat lavender right facet, crisp dark-navy outline!)
        g.beginPath(); g.moveTo(0, -L); g.lineTo(W, -L * 0.1); g.lineTo(0, L); g.lineTo(-W, -L * 0.1); g.closePath();
        g.fillStyle = P.fill; g.fill();
        g.beginPath(); g.moveTo(0, -L); g.lineTo(W, -L * 0.1); g.lineTo(0, L); g.closePath();
        g.fillStyle = P.shade; g.fill();
        g.beginPath(); g.moveTo(0, -L); g.lineTo(W, -L * 0.1); g.lineTo(0, L); g.lineTo(-W, -L * 0.1); g.closePath();
        g.strokeStyle = P.ink; g.lineWidth = 2.0; g.lineJoin = 'round'; g.stroke();
      }
      g.restore();
    });
  }
}

// 14. BOLD HEAVY-INKED ANIME STARBURST (Command Palette Beat 3 & OTP Combo Finisher matching concept-b & concept-k!)
function inkBurst(x, y, { r = 138, spikes = 16, life = 0.38, doubleLayer = false, layer } = {}) {
  r *= tune.fxScale;
  const pts = Array.from({ length: spikes * 2 }, (_, i) => ({
    a: (i / (spikes * 2)) * TAU + (i % 2 ? 0 : rnd(-0.04, 0.04)),
    m: i % 2 ? rnd(0.42, 0.54) : rnd(0.84, 1.18),
  }));
  const innerPts = Array.from({ length: spikes * 2 }, (_, i) => ({
    a: (i / (spikes * 2)) * TAU + 0.14,
    m: i % 2 ? rnd(0.30, 0.40) : rnd(0.62, 0.84),
  }));
  add(life, (k, t) => {
    const sc = back(clamp(t / 0.07)) * (1 - inn(clamp((k - 0.52) / 0.48)));
    if (sc < 0.08) return;
    if (doubleLayer) {
      // OTP Finisher: massive outer flat-lavender starburst + blazing inner hot-pink starburst!
      const p1 = new Path2D();
      pts.forEach((q, i) => p1[i ? 'lineTo' : 'moveTo'](x + Math.cos(q.a) * r * q.m * sc, y + Math.sin(q.a) * r * q.m * 0.92 * sc));
      p1.closePath();
      g.fillStyle = P.shade; g.fill(p1);
      const p2 = new Path2D();
      innerPts.forEach((q, i) => p2[i ? 'lineTo' : 'moveTo'](x + Math.cos(q.a) * r * q.m * sc, y + Math.sin(q.a) * r * q.m * 0.88 * sc));
      p2.closePath();
      g.fillStyle = P.accent; g.fill(p2);
    } else {
      // Command Palette Execute Hit: alternating bold hot-pink & flat-lavender spikes with crisp thick navy ink outline!
      for (let i = 0; i < spikes; i++) {
        const q0 = pts[(i * 2 + spikes * 2 - 1) % (spikes * 2)];
        const tip = pts[i * 2];
        const q1 = pts[(i * 2 + 1) % (spikes * 2)];
        const sp = new Path2D();
        sp.moveTo(x, y);
        sp.lineTo(x + Math.cos(q0.a) * r * q0.m * sc, y + Math.sin(q0.a) * r * q0.m * 0.82 * sc);
        sp.lineTo(x + Math.cos(tip.a) * r * tip.m * sc, y + Math.sin(tip.a) * r * tip.m * 0.82 * sc);
        sp.lineTo(x + Math.cos(q1.a) * r * q1.m * sc, y + Math.sin(q1.a) * r * q1.m * 0.82 * sc);
        sp.closePath();
        g.fillStyle = i % 2 === 0 ? P.accent : P.shade; g.fill(sp);
        g.strokeStyle = P.ink; g.lineWidth = 2.6 * Math.min(1, sc + 0.2); g.lineJoin = 'miter'; g.stroke(sp);
      }
    }
  }, layer);
}

// 15. RAZOR-SHARP POLYGONAL ANIME LIGHTNING BOLT (Agent Status Tool Call & OTP Combo Heat/Finisher matching concept-d & concept-k!)
function animeBolt(x0, y0, x1, y1, { width = 13, color = 'lav', life = 0.34, layer } = {}) {
  const sc = tune.fxScale;
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1;
  const ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
  const W = width * sc;
  // Crisp angular 3-bend anime lightning polygon (NO floppy curves!)
  const zig = [
    [0.00,  0.00, 0.22],
    [0.34, -0.22, 0.95],
    [0.28,  0.14, 0.65],
    [0.64, -0.18, 0.80],
    [0.56,  0.16, 0.50],
    [1.00,  0.00, 0.00],
  ];
  add(life, (k, t) => {
    const enter = back(clamp(t / 0.06)), exit = inn(clamp((k - 0.56) / 0.44));
    const s = enter * (1 - exit);
    if (s < 0.08) return;
    const left = [], right = [];
    for (const [u, off, wm] of zig) {
      const bx = x0 + ux * L * u + nx * L * off * 0.45;
      const by = y0 + uy * L * u + ny * L * off * 0.45;
      const hw = W * wm * 0.5 * s;
      left.push([bx + nx * hw, by + ny * hw]);
      right.push([bx - nx * hw, by - ny * hw]);
    }
    const p = new Path2D();
    p.moveTo(left[0][0], left[0][1]);
    for (let i = 1; i < left.length; i++) p.lineTo(left[i][0], left[i][1]);
    for (let i = right.length - 1; i >= 0; i--) p.lineTo(right[i][0], right[i][1]);
    p.closePath();
    g.save();
    if (color === 'pink') {
      g.strokeStyle = P.accent; g.lineWidth = 5.4 * s; g.lineJoin = 'miter'; g.stroke(p);
      g.fillStyle = P.fill; g.fill(p);
    } else {
      g.strokeStyle = P.ink; g.lineWidth = 4.2 * s; g.lineJoin = 'miter'; g.stroke(p);
      g.fillStyle = P.shade; g.fill(p);
      g.save(); g.clip(p); g.translate(-2 * sc, -2 * sc); g.fillStyle = P.fill; g.fill(p); g.restore();
    }
    g.restore();
  }, layer);
}

// 16. SWIRLING GROUND POWER-UP AURA RING (Agent Status Thinking matching concept-d Frame 2!)
function auraSwirl(x, y, halfW = 92, { life = 0.72, layer } = {}) {
  const sc = tune.fxScale;
  const rLobes = [
    { ox: 0.78, oy:  0.14, r: 19 },
    { ox: 1.02, oy:  0.02, r: 16 },
    { ox: 0.94, oy:  0.34, r: 14 },
    { ox: 0.56, oy:  0.36, r: 13 },
  ];
  const lLobes = [
    { ox: -0.92, oy:  0.04, r: 18 },
    { ox: -1.06, oy: -0.14, r: 14 },
    { ox: -0.78, oy:  0.26, r: 14 },
  ];
  add(life, (k, t) => {
    const enter = out(clamp(k / 0.24)), exit = inn(clamp((k - 0.58) / 0.42));
    const s = back(clamp(t / 0.10)) * (1 - exit);
    if (s < 0.08) return;
    // Sweeping curved lower aura tail linking left swirl → under bottom → right billowing cloud!
    const sweep = new Path2D();
    sweep.moveTo(x - halfW * 1.02, y - 4 * sc);
    sweep.bezierCurveTo(x - halfW * 1.15, y + 36 * sc, x - halfW * 0.10, y + 48 * sc, x + halfW * 0.28, y + 34 * sc);
    sweep.quadraticCurveTo(x - halfW * 0.34, y + 34 * sc, x - halfW * 0.74, y + 10 * sc);
    sweep.closePath();
    shape(sweep, 1.4, 2.8, P.fill, P.ink);

    const sweepR = new Path2D();
    sweepR.moveTo(x + halfW * 0.98, y + 8 * sc);
    sweepR.bezierCurveTo(x + halfW * 0.92, y + 44 * sc, x + halfW * 0.14, y + 48 * sc, x - halfW * 0.18, y + 38 * sc);
    sweepR.quadraticCurveTo(x + halfW * 0.42, y + 34 * sc, x + halfW * 0.68, y + 12 * sc);
    sweepR.closePath();
    shape(sweepR, 1.4, 2.8, P.fill, P.ink);

    for (const [lobes, side] of [[lLobes, -1], [rLobes, 1]]) {
      const cu = new Path2D();
      for (const lb of lobes) {
        const cx = x + lb.ox * halfW * (0.86 + 0.16 * enter);
        const cy = y + lb.oy * 36 * sc;
        const rr = lb.r * sc * s;
        cu.moveTo(cx + rr, cy); cu.arc(cx, cy, rr, 0, TAU);
      }
      g.save(); g.lineWidth = 3.8 * Math.min(1, s + 0.2); g.strokeStyle = P.ink; g.stroke(cu); g.restore();
      g.save(); g.clip(cu);
      g.fillStyle = P.shade; g.fillRect(-1e4, -1e4, 2e4, 2e4);
      g.save(); g.translate(-side * 4 * sc, -7 * sc); g.fillStyle = P.fill; g.fill(cu); g.restore();
      g.restore();
    }
  }, layer);
}

// 17. DUAL-ARC KATANA SEAM SLASH (Select Dropdown Beat 2 matching concept-e!)
function seamSlash(x, y, w = 200, { life = 0.16, layer } = {}) {
  const sc = tune.fxScale;
  add(life, (k, t) => {
    const head = out(clamp(k / 0.34)), tail = inn(clamp((k - 0.32) / 0.68));
    if (head - tail < 0.04) return;
    const s = back(clamp(t / 0.05)) * (1 - tail * 0.85);
    // 1. Hot-pink & lavender underside crescent hugging the trigger's bottom belly!
    const belly = new Path2D();
    belly.moveTo(x - w * 0.46, y - 10 * sc);
    belly.quadraticCurveTo(x, y + 30 * sc * s, x + w * 0.46, y - 10 * sc);
    belly.quadraticCurveTo(x, y + 10 * sc * s, x - w * 0.46, y - 10 * sc);
    belly.closePath();
    g.save();
    g.fillStyle = P.accent; g.fill(belly);
    g.strokeStyle = P.ink; g.lineWidth = 2.6 * s; g.stroke(belly);
    g.restore();

    // 2. Wide dramatic curved white+lavender+pink katana slash crescent slicing from bottom-left up past right corner!
    const x0 = x - w * 0.68, y0 = y + 46 * sc;
    const x1 = x + w * 0.66, y1 = y - 28 * sc;
    const cxOut = x + w * 0.14, cyOut = y + 66 * sc;
    const cxIn  = x + w * 0.04, cyIn  = y + 36 * sc;
    const blade = new Path2D();
    blade.moveTo(x0, y0);
    blade.quadraticCurveTo(cxOut, cyOut, x1, y1);
    blade.quadraticCurveTo(cxIn, cyIn, x0, y0);
    blade.closePath();
    g.save();
    // Hot-pink under-edge glow
    g.save(); g.translate(0, 4.5 * sc * s); g.fillStyle = P.accent; g.fill(blade); g.restore();
    // Lavender shade + crisp white core + navy outline
    g.fillStyle = P.shade; g.fill(blade);
    g.save(); g.clip(blade); g.translate(-4 * sc, -6 * sc); g.fillStyle = P.fill; g.fill(blade); g.restore();
    g.strokeStyle = P.ink; g.lineWidth = 2.8 * s; g.lineJoin = 'round'; g.stroke(blade);
    g.restore();
  }, layer);
}

// 18. JAGGED DRY-BRUSH SMEAR FANGS (Swipe Card Deck trailing edge matching concept-f center — staggered organic double-tapered dry-brush wisps, zero flat cut-off!)
function dryBrushFangs(x, y, h = 148, { dir = 1, len = 138, life = 0.24, layer } = {}) {
  const sc = tune.fxScale;
  const rows = [
    { u: -0.45, m: 1.08, th: 7.2, off:  14, fill: true },
    { u: -0.33, m: 0.92, th: 4.5, off:  -8, fill: false },
    { u: -0.21, m: 1.04, th: 9.2, off:  20, fill: true },
    { u: -0.07, m: 0.80, th: 5.8, off:  -4, fill: true },
    { u:  0.07, m: 0.98, th: 9.8, off:  16, fill: true },
    { u:  0.21, m: 0.72, th: 4.2, off: -12, fill: false },
    { u:  0.33, m: 0.90, th: 8.4, off:  10, fill: true },
    { u:  0.45, m: 0.68, th: 3.8, off:  -6, fill: false },
  ];
  add(life, (k) => {
    const head = out(clamp(k / 0.26)), tail = inn(clamp((k - 0.30) / 0.70));
    const span = head - tail;
    if (span < 0.04) return;
    const shift = dir * 105 * out(clamp(k / 0.65));
    for (const r of rows) {
      const sy = y + r.u * h * 0.94;
      const L = len * sc * r.m * span;
      const th = r.th * sc * (1 - tail * 0.85);
      const xLead = x + shift + dir * r.off * sc;
      const xTip = xLead - dir * L;
      const xMid = lerp(xLead, xTip, 0.28);
      const p = new Path2D();
      p.moveTo(xLead + dir * th * 1.3, sy);
      p.quadraticCurveTo(xMid, sy - th * 0.62, xTip, sy);
      p.quadraticCurveTo(xMid, sy + th * 0.62, xLead + dir * th * 1.3, sy);
      p.closePath();
      if (r.fill) {
        g.save();
        g.fillStyle = P.shade; g.fill(p);
        g.save(); g.clip(p); g.translate(0, -th * 0.34); g.fillStyle = P.fill; g.fill(p); g.restore();
        g.strokeStyle = P.ink; g.lineWidth = 1.8 * (1 - tail * 0.5); g.stroke(p);
        g.restore();
      } else {
        g.fillStyle = P.ink; g.fill(p);
      }
    }
  }, layer);
}

// 19. INWARD SUCTION SPEED LINES (Hold-to-Confirm Beat 2 charging matching concept-m!)
function suctionLines(x, y, rx = 86, ry = 32, { n = 16, len = 44, life = 0.22, layer } = {}) {
  const sc = tune.fxScale;
  const rays = Array.from({ length: n }, (_, i) => ({
    a: (i / n) * TAU + rnd(-0.07, 0.07),
    d0: rnd(1.06, 1.24),
    L: len * rnd(0.74, 1.24) * sc,
    w: rnd(1.4, 2.3),
  }));
  add(life, (k) => {
    const pull = out(k);
    const fade = 1 - inn(clamp((k - 0.55) / 0.45));
    if (fade < 0.08) return;
    g.save(); g.strokeStyle = P.ink; g.lineCap = 'round';
    for (const r of rays) {
      const ca = Math.cos(r.a), sa = Math.sin(r.a);
      const bx = x + ca * (rx + 10 * sc), by = y + sa * (ry + 10 * sc);
      const shift = (1 - pull) * 26 * sc;
      const x0 = bx + ca * (shift + r.L * (1 - 0.25 * pull)), y0 = by + sa * (shift + r.L * (1 - 0.25 * pull));
      const x1 = bx + ca * shift, y1 = by + sa * shift;
      g.lineWidth = r.w * fade;
      g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
    }
    g.restore();
  }, layer);
}

// 20. Z-SLASH CHAIN COMBO RIBBON + CRYSTAL SPLINTERS (Star Rating Beat 3 matching concept-n!)
function zSlash(x, y, w = 196, h = 54, { life = 0.24, layer } = {}) {
  const sc = tune.fxScale;
  const hw = w * 0.52, hh = h * 0.88;
  // Classic razor Z path: top-left → top-right → bottom-left → bottom-right!
  const pts = [
    [x - hw * 1.10, y - hh * 0.42],
    [x + hw * 1.06, y - hh * 1.28],
    [x - hw * 1.02, y + hh * 1.26],
    [x + hw * 1.14, y + hh * 0.36],
  ];
  const crystals = [
    { ox: -hw * 0.82, oy: -hh * 1.05, len: 24, wid: 9.5, rot: -0.72 },
    { ox: -hw * 0.24, oy: -hh * 0.82, len: 18, wid: 7.5, rot: -0.28 },
    { ox:  hw * 0.96, oy: -hh * 0.88, len: 26, wid: 10.5, rot: 0.65 },
    { ox: -hw * 0.92, oy:  hh * 0.84, len: 18, wid: 7.5, rot: -1.15 },
    { ox:  hw * 0.28, oy:  hh * 1.05, len: 20, wid: 8.0, rot:  0.12 },
    { ox:  hw * 0.84, oy:  hh * 0.92, len: 24, wid: 9.5, rot:  0.88 },
  ];
  add(life, (k, t) => {
    const enter = back(clamp(t / 0.05)), exit = inn(clamp((k - 0.52) / 0.48));
    const s = enter * (1 - exit);
    if (s < 0.08) return;
    // Draw razor-tapered blazing hot-pink outer Z ribbon + crisp white inner Z core + dark-navy outline (pointed katana ends, zero round sausage caps!)
    const drawZPoly = (halfW, col, strokeW) => {
      const p = new Path2D();
      const [p0, p1, p2, p3] = pts;
      // Tapered outer silhouette around p0 -> p1 -> p2 -> p3
      p.moveTo(p0[0], p0[1]);
      p.lineTo(p1[0] + halfW * 1.4, p1[1] - halfW * 0.9);
      p.lineTo(p2[0] + halfW * 1.6, p2[1] - halfW * 0.5);
      p.lineTo(p3[0], p3[1]);
      p.lineTo(p2[0] - halfW * 1.4, p2[1] + halfW * 0.9);
      p.lineTo(p1[0] - halfW * 1.6, p1[1] + halfW * 0.5);
      p.closePath();
      if (strokeW > 0) { g.strokeStyle = P.ink; g.lineWidth = strokeW; g.lineJoin = 'miter'; g.stroke(p); }
      g.fillStyle = col; g.fill(p);
    };
    g.save();
    drawZPoly(8.2 * sc * s, P.accent, 2.8 * s);
    drawZPoly(3.4 * sc * s, P.fill, 0);
    g.restore();

    // Faceted 2-tone cel crystal splinters flanking outside the Z slash!
    for (const cr of crystals) {
      const L = cr.len * sc * s, W = cr.wid * sc * s;
      const px = x + cr.ox * (0.84 + 0.28 * out(k)), py = y + cr.oy * (0.84 + 0.28 * out(k));
      g.save(); g.translate(px, py); g.rotate(cr.rot);
      g.beginPath(); g.moveTo(0, -L); g.lineTo(W, -L * 0.1); g.lineTo(0, L); g.lineTo(-W, -L * 0.1); g.closePath();
      g.fillStyle = P.fill; g.fill();
      g.beginPath(); g.moveTo(0, -L); g.lineTo(W, -L * 0.1); g.lineTo(0, L); g.closePath();
      g.fillStyle = P.shade; g.fill();
      g.beginPath(); g.moveTo(0, -L); g.lineTo(W, -L * 0.1); g.lineTo(0, L); g.lineTo(-W, -L * 0.1); g.closePath();
      g.strokeStyle = P.ink; g.lineWidth = 2.0 * s; g.lineJoin = 'round'; g.stroke();
      g.restore();
    }
  }, layer);
}

// 21. GAINAX / TRIGGER 4-POINT CROSS-NOVA GLEAM (Star Rating Beat 4 matching concept-n!)
function starNova(x, y, { r = 84, life = 0.34, layer } = {}) {
  const sc = tune.fxScale;
  const miniStars = [
    { ox: -36, oy: -54, r: 9.5 },
    { ox: -98, oy:  52, r: 10.5 },
  ];
  add(life, (k, t) => {
    const enter = back(clamp(t / 0.06)), exit = inn(clamp((k - 0.54) / 0.46));
    const s = enter * (1 - exit);
    if (s < 0.08) return;
    const R = r * sc * s;
    const drawCross = (RadV, RadH, diagR, waist, col, strokeW) => {
      const p = new Path2D();
      const spikes = [
        [0, -RadV], [waist, -waist],
        [diagR, -diagR], [waist * 1.15, -waist * 0.45],
        [RadH, 0], [waist * 1.15, waist * 0.45],
        [diagR, diagR], [waist, waist],
        [0, RadV], [-waist, waist],
        [-diagR, diagR], [-waist * 1.15, waist * 0.45],
        [-RadH, 0], [-waist * 1.15, -waist * 0.45],
        [-diagR, -diagR], [-waist, -waist],
      ];
      spikes.forEach(([px, py], i) => p[i ? 'lineTo' : 'moveTo'](x + px, y + py));
      p.closePath();
      if (strokeW > 0) { g.strokeStyle = P.ink; g.lineWidth = strokeW; g.lineJoin = 'miter'; g.stroke(p); }
      g.fillStyle = col; g.fill(p);
    };
    drawCross(R * 1.12, R * 0.90, R * 0.46, R * 0.16, P.accent, 3.0 * s);
    drawCross(R * 0.68, R * 0.54, R * 0.24, R * 0.09, P.fill, 0);

    // Floating crisp pink 5-point mini-stars
    for (const ms of miniStars) {
      const mx = x + ms.ox * sc * (0.88 + 0.24 * out(k)), my = y + ms.oy * sc * (0.88 + 0.24 * out(k));
      const mr = ms.r * sc * s;
      const sp = new Path2D();
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + (i / 10) * TAU;
        const rr = i % 2 ? mr * 0.44 : mr;
        sp[i ? 'lineTo' : 'moveTo'](mx + Math.cos(a) * rr, my + Math.sin(a) * rr);
      }
      sp.closePath();
      g.fillStyle = P.accent; g.fill(sp); g.strokeStyle = P.ink; g.lineWidth = 2.0 * s; g.stroke(sp);
    }
  }, layer);
}

// 22. ITANO CIRCUS CORKSCREW SMOKE CONTRAIL + CONTINUOUS FLYING TOAST CARD (pixel-matched DOM card, C∞ banking with zero 180° flips, velocity-locked rocket flames, & frame-exact onArrive handoff!)
function itanoContrail(evalPt, { width = 16, life = 0.56, flightFrac = 0.62, cardLabel = '', flames = false, cardW = 224, cardH = 40, endW = null, endH = null, startScale = 1, alignStart = false, alignEnd = false, bankScale = 0.56, onArrive = null, trailLayer = null, layer } = {}) {
  const sc = tune.fxScale;
  const N = 46;
  const targetW = endW ?? cardW;
  const targetH = endH ?? cardH;
  let arrived = false;

  const drawRibbon = (k, t) => {
    const fk = clamp(k / flightFrac);
    const head = fk < 1 ? (0.5 - 0.5 * Math.cos(fk * Math.PI)) : 1;
    const tail = inn(clamp((k - 0.16) / 0.84));
    const exit = inn(clamp((k - flightFrac) / Math.max(0.01, 1 - flightFrac)));
    if (head - tail < 0.025 || exit > 0.96) return;
    const pts = [];
    for (let i = 0; i <= N; i++) pts.push(evalPt(lerp(tail, head, i / N)));
    const top = [], bot = [];
    for (let i = 0; i < pts.length; i++) {
      const f = i / (pts.length - 1);
      const p = pts[i], prev = pts[Math.max(0, i - 1)], next = pts[Math.min(pts.length - 1, i + 1)];
      const dx = next[0] - prev[0], dy = next[1] - prev[1], l = Math.hypot(dx, dy) || 1;
      const nx = -dy / l, ny = dx / l;
      const billow = 1 + 0.22 * Math.sin(f * 20 + t * 6);
      const env = Math.pow(f, 0.45) * (0.40 + 0.65 * Math.sin(f * Math.PI * 0.88)) * (1 - exit * 0.94);
      const hw = width * sc * env * billow * 0.52;
      top.push([p[0] + nx * hw, p[1] + ny * hw]);
      bot.push([p[0] - nx * hw, p[1] - ny * hw]);
    }
    const ribbon = new Path2D();
    ribbon.moveTo(top[0][0], top[0][1]);
    for (let i = 1; i < top.length; i++) ribbon.lineTo(top[i][0], top[i][1]);
    for (let i = bot.length - 1; i >= 0; i--) ribbon.lineTo(bot[i][0], bot[i][1]);
    ribbon.closePath();
    shape(ribbon, 1.45, 2.8 * (1 - exit * 0.5), P.fill, P.ink);
  };

  if (trailLayer && trailLayer !== layer) add(life, drawRibbon, trailLayer);

  add(life, (k, t) => {
    const fk = clamp(k / flightFrac);
    const head = fk < 1 ? (0.5 - 0.5 * Math.cos(fk * Math.PI)) : 1; // buttery ease-in-out S-curve!

    if (!arrived && k >= flightFrac) {
      arrived = true;
      if (onArrive) onArrive();
    }
    if (!trailLayer || trailLayer === layer) drawRibbon(k, t);

    // 2. Leading tip: full-fidelity toast card in flight (k < flightFrac), smoothly foreshortening & banking with ZERO 180° snaps!
    if (k < flightFrac) {
      const tip = evalPt(head);
      const du = 0.005;
      const pA = evalPt(Math.max(0, head - du));
      const pB = evalPt(Math.min(1, head + du));
      const vx = pB[0] - pA[0], vy = pB[1] - pA[1], vl = Math.hypot(vx, vy) || 1;
      const ux = vx / vl, uy = vy / vl;
      const velAng = Math.atan2(vy, vx);

      // C∞ continuous upright banking angle — NEVER wraps or flips by ±180°!
      let ang = clamp(ux * uy * 1.48, -bankScale, bankScale);
      if (alignStart) ang *= out(clamp(fk / 0.28));                // smoothly tilts from 0° horizontal at DOM lift-off!
      if (alignEnd)   ang *= (1 - inn(clamp((fk - 0.56) / 0.44))); // smoothly levels to 0° horizontal right into DOM slot!

      const morph = out(fk);
      const cSc = lerp(startScale, 1, out(clamp(fk / 0.42)));
      const cw = lerp(cardW, targetW, morph) * cSc;
      const ch = lerp(cardH, targetH, morph) * cSc;
      const rr = 12 * cSc;

      // Rocket thruster flame strictly aligned BEHIND true world velocity vector (-ux, -uy) so it NEVER flips to the nose!
      if (flames) {
        const fSc = out(clamp(fk / 0.16));
        const ca = Math.cos(ang), sa = Math.sin(ang);
        // Project card half-extents onto travel axis so flame attaches cleanly to the trailing silhouette edge
        const trailOff = Math.abs(ux * ca + uy * sa) * cw * 0.44 + Math.abs(-ux * sa + uy * ca) * ch * 0.44;
        g.save();
        g.translate(tip[0] - ux * trailOff, tip[1] - uy * trailOff);
        g.rotate(velAng);
        const fLen = 38 * sc * fSc;
        const fl = new Path2D();
        fl.moveTo(4, 0);
        fl.lineTo(-fLen * 0.68, -11.5 * sc * fSc);
        fl.lineTo(-fLen * 0.36, -3.8 * sc * fSc);
        fl.lineTo(-fLen * 1.08, 0);
        fl.lineTo(-fLen * 0.36, 3.8 * sc * fSc);
        fl.lineTo(-fLen * 0.68, 11.5 * sc * fSc);
        fl.closePath();
        g.fillStyle = P.accent; g.fill(fl);
        g.restore();
      }

      // Pixel-matched .toast card (exact border, shadow, left-aligned text + × close icon!)
      g.save();
      g.translate(tip[0], tip[1]);
      g.rotate(ang);
      g.beginPath(); g.roundRect(-cw * 0.5 + 4, -ch * 0.5 + 5, cw, ch, rr);
      g.fillStyle = P.shade; g.fill();
      g.beginPath(); g.roundRect(-cw * 0.5, -ch * 0.5, cw, ch, rr);
      g.fillStyle = P.fill; g.fill();
      g.strokeStyle = P.ink; g.lineWidth = 3.2; g.stroke();
      if (cardLabel && cw > 56) {
        g.save();
        g.beginPath(); g.roundRect(-cw * 0.5 + 4, -ch * 0.5 + 2, cw - 8, ch - 4, Math.max(4, rr - 3)); g.clip();
        g.font = `800 ${(13.5 * cSc).toFixed(1)}px -apple-system, "Segoe UI", system-ui, sans-serif`;
        g.fillStyle = P.ink; g.textAlign = 'left'; g.textBaseline = 'middle';
        g.fillText(cardLabel, -cw * 0.5 + 14 * cSc, 0.5);
        if (cw > 145) {
          g.font = `800 ${(13 * cSc).toFixed(1)}px -apple-system, "Segoe UI", system-ui, sans-serif`;
          g.fillStyle = '#7e79a8'; g.textAlign = 'right';
          g.fillText('×', cw * 0.5 - 14 * cSc, 0.5);
        }
        g.restore();
      }
      g.restore();
    }
  }, layer);
}

// 23. NINJA-SCROLL UNFURL & ROLL-UP (silky continuous 60fps lockstep 3D roller + twin wind ribbons + lively pop into expanding hollow O-ring cloud!)
function scrollUnfurl(x, y, w = 164, h = 128, { life = 0.34, startP = 0, onStep, onDone, isAlive, layer } = {}) {
  const sc = tune.fxScale;
  let done = false;
  add(life, (k, t) => {
    if (isAlive && !isAlive()) return;
    // Immediate silky unroll starting on frame 1 (smooth cubic ease-out, gentle settle at bottom!)
    const uk = clamp(k / 0.84);
    const p = lerp(startP, 1, out(uk));
    const tuck = inn(clamp((k - 0.80) / 0.20));
    if (onStep) onStep(p);
    if (!done && k >= 0.94) {
      done = true;
      if (onDone) onDone();
    }

    const ry = y + h * p + tuck * 5 * sc;
    const rSc = back(clamp(t / 0.055)) * (1 - tuck);
    if (rSc > 0.06) {
      // 1. Spinning 3D cylindrical wooden/lavender scroll roller tracking the EXACT bottom lip of the unrolling DOM popover!
      g.save(); g.translate(x, ry);
      const rw = (w + 14) * rSc, rh = (18 - 4.5 * p) * sc * rSc;
      const cyl = new Path2D();
      cyl.roundRect(-rw * 0.5, -rh * 0.5, rw, rh, rh * 0.5);
      g.fillStyle = P.shade; g.fill(cyl);
      g.save(); g.clip(cyl);
      g.fillStyle = P.fill; g.fillRect(-rw * 0.5, -rh * 0.5, rw, rh * 0.44);
      // Animated rolling paper grain band shifting continuously downward as the cylinder rotates!
      const bandY = (((p * 3.4) % 1) - 0.5) * rh * 0.9;
      g.strokeStyle = P.line; g.lineWidth = 1.4 * rSc;
      g.beginPath(); g.moveTo(-rw * 0.42, bandY); g.lineTo(rw * 0.42, bandY); g.stroke();
      g.restore();
      g.strokeStyle = P.ink; g.lineWidth = 2.8 * rSc; g.stroke(cyl);
      // Left & right concentric spiral roller end-caps
      for (const side of [-1, 1]) {
        const cx = side * rw * 0.45;
        g.beginPath(); g.ellipse(cx, 0, 5.2 * sc * rSc, rh * 0.46, 0, 0, TAU);
        g.fillStyle = P.ink; g.fill();
        g.beginPath(); g.arc(cx, 0, 2.0 * sc * rSc, 0, TAU);
        g.fillStyle = P.fill; g.fill();
      }
      g.restore();
    }

    // 2. Twin graceful S-curling cel wind ribbons blooming smoothly outward on left & right of the unrolling scroll!
    const wEnter = out(clamp((k - 0.08) / 0.24));
    const wFade = wEnter * (1 - inn(clamp((k - 0.62) / 0.38)));
    if (wFade > 0.06) {
      const hw = w * 0.5;
      for (const side of [-1, 1]) {
        const wr = new Path2D();
        const bx = x + side * (hw + 2), by = y + h * p * 0.44;
        const reach = (18 + 32 * p) * sc * wFade;
        wr.moveTo(bx, by);
        wr.bezierCurveTo(bx + side * reach * 0.9, by + 10 * sc, bx + side * reach * 0.25, by + 40 * sc, bx + side * reach * 1.12, by + 30 * sc);
        wr.quadraticCurveTo(bx + side * reach * 1.38, by + 20 * sc, bx + side * reach * 1.15, by + 11 * sc);
        wr.quadraticCurveTo(bx + side * reach * 0.92, by + 20 * sc, bx + side * reach * 0.72, by + 24 * sc);
        wr.bezierCurveTo(bx + side * reach * 0.12, by + 28 * sc, bx + side * reach * 0.60, by + 10 * sc, bx, by + 6.5 * sc);
        wr.closePath();
        shape(wr, 1.3, 2.1 * wFade, P.fill, P.ink);
      }
    }
  }, layer);
}

function scrollRollShut(x, y, w = 164, h = 128, { life = 0.40, startP = 1, onStep, onDone, isAlive, layer } = {}) {
  const sc = tune.fxScale;
  const ringLobes = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * TAU;
    return { ox: Math.cos(a) * 34, oy: Math.sin(a) * 21, r: i % 2 ? 18 : 15 };
  });
  let done = false;
  add(life, (k, t) => {
    if (isAlive && !isAlive()) return;
    // Phase 1 (0..0.52): Immediate S-curve roll UP from bottom → top seam (zero bottom stall!)
    // Phase 2 (0.44..1.0): Thick rolled scroll squashes & pops directly into a lively expanding hollow O-ring smoke cloud (zero frozen hang!)
    const rollK = clamp(k / 0.52);
    const easeRoll = 0.5 - 0.5 * Math.cos(rollK * Math.PI); // buttery immediate S-curve!
    const p = lerp(startP, 0, easeRoll);
    if (onStep) onStep(p);
    if (!done && k >= 0.94) {
      done = true;
      if (onDone) onDone();
    }

    const poofK = clamp((k - 0.44) / 0.56);
    const sy0 = y + h * p + 6 * sc;

    // 1. Expanding hollow O-ring ninja smoke cloud blooming continuously outward & drifting smoothly away as cylinder pops!
    if (poofK > 0.01) {
      const bloom = out(clamp(poofK / 0.36));
      const vanish = inn(clamp((poofK - 0.48) / 0.52));
      const cSc = bloom * (1 - vanish);
      if (cSc > 0.06) {
        const expand = 0.50 + 0.72 * out(poofK);
        const cy0 = y + (44 + 14 * out(poofK)) * sc;
        const outer = new Path2D();
        for (const lb of ringLobes) {
          const cx = x + lb.ox * sc * expand;
          const cy = cy0 + lb.oy * sc * expand;
          const rr = lb.r * sc * cSc;
          if (rr > 1.2) { outer.moveTo(cx + rr, cy); outer.arc(cx, cy, rr, 0, TAU); }
        }
        g.save(); g.lineWidth = 4.0 * Math.min(1, cSc + 0.15); g.strokeStyle = P.ink; g.stroke(outer);
        g.save(); g.clip(outer);
        g.fillStyle = P.shade; g.fillRect(-1e4, -1e4, 2e4, 2e4);
        g.save(); g.translate(-4 * sc, -7 * sc); g.fillStyle = P.fill; g.fill(outer); g.restore();
        g.restore();
        const holeExpand = 0.42 + 0.85 * out(poofK);
        g.beginPath(); g.ellipse(x, cy0 - 2 * sc, 21 * sc * holeExpand * Math.min(1, bloom * 1.2), 13 * sc * holeExpand * Math.min(1, bloom * 1.2), 0, 0, TAU);
        g.fillStyle = P.fill; g.fill(); g.strokeStyle = P.ink; g.lineWidth = 2.3 * cSc; g.stroke();
        g.restore();
      }
    }

    // 2. 3D spinning scroll cylinder winding smoothly UP, thickening as paper rolls in, then popping briskly away into the O-ring smoke (k = 0.56..0.78)!
    const popOut = inn(clamp((k - 0.56) / 0.22));
    const popPulse = k > 0.48 && k < 0.62 ? (1 + 0.10 * Math.sin(((k - 0.48) / 0.14) * Math.PI)) : 1;
    const cylSc = back(clamp(t / 0.045)) * popPulse * (1 - popOut);
    const grow = 1 - p;
    const rw = lerp(w + 10, 108, grow) * cylSc;
    const rh = lerp(14, 32, grow) * sc * cylSc;
    if (cylSc > 0.06 && rw > 6 && rh > 3) {
      const cyLift = sy0 - popOut * 10 * sc;
      g.save();
      const cyl = new Path2D();
      cyl.roundRect(x - rw * 0.5, cyLift - rh * 0.5, rw, rh, rh * 0.48);
      g.fillStyle = P.shade; g.fill(cyl);
      g.save(); g.clip(cyl);
      g.fillStyle = P.fill; g.fillRect(x - rw * 0.5, cyLift - rh * 0.5, rw, rh * 0.46);
      // Spinning upward grain stripe inside cylinder
      const bandY = cyLift + (0.5 - ((grow * 3.8) % 1)) * rh * 0.85;
      g.strokeStyle = P.line; g.lineWidth = 1.4 * cylSc;
      g.beginPath(); g.moveTo(x - rw * 0.26, bandY); g.lineTo(x + rw * 0.44, bandY); g.stroke();
      g.restore();
      g.strokeStyle = P.ink; g.lineWidth = 2.8 * cylSc; g.stroke(cyl);

      // Left concentric spiral end-cap showing rolled paper layers
      const capX = x - rw * 0.38;
      g.beginPath(); g.ellipse(capX, cyLift, rh * 0.34, rh * 0.48, 0, 0, TAU);
      g.fillStyle = P.shade; g.fill(); g.strokeStyle = P.ink; g.lineWidth = 2.4 * cylSc; g.stroke();
      g.beginPath(); g.ellipse(capX, cyLift, rh * 0.20, rh * 0.28, 0, 0, TAU);
      g.fillStyle = P.ink; g.fill();
      g.beginPath(); g.ellipse(capX, cyLift, rh * 0.08, rh * 0.11, 0, 0, TAU);
      g.fillStyle = P.fill; g.fill();

      // Spin motion arcs flanking cylinder while rolling
      if (grow > 0.14) {
        g.strokeStyle = P.ink; g.lineWidth = 2.0 * cylSc; g.lineCap = 'round';
        g.beginPath(); g.arc(x - rw * 0.5 - 5 * sc, cyLift, rh * 0.70, 2.55, 3.70); g.stroke();
        g.beginPath(); g.arc(x + rw * 0.5 + 5 * sc, cyLift, rh * 0.66, -0.55, 0.55); g.stroke();
      }
      g.restore();
    }
  }, layer);
}

// 24. MECHA-LOCK SYMMETRICAL SIDE EXHAUST STEAM JETS + CORNER PINK SPARKS (Sortable List Beat 4 matching concept-q!)
function mechaExhaust(x, y, halfW = 108, { life = 0.34, layer } = {}) {
  const sc = tune.fxScale;
  const lobes = [
    { ox: 0.0, oy: 0.0, r: 1.0 },
    { ox: 0.46, oy: -0.40, r: 0.72 },
    { ox: 0.54, oy:  0.34, r: 0.68 },
    { ox: -0.25, oy: -0.32, r: 0.58 },
  ];
  add(life, (k, t) => {
    const shoot = out(clamp(k / 0.28)), exit = inn(clamp((k - 0.50) / 0.50));
    const s = back(clamp(t / 0.06)) * (1 - exit);
    if (s < 0.08) return;

    // 1. Bold hot-pink diagonal corner impact starburst wedges at all 4 corners of the locked row!
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const bx = x + sx * (halfW - 6), by = y + sy * 20;
        const baseA = Math.atan2(sy * 0.85, sx * 0.9);
        for (const [da, L, W] of [[-0.22, 42, 11], [0.16, 30, 8.5]]) {
          const a = baseA + da, ca = Math.cos(a), sa = Math.sin(a), nx = -sa, ny = ca;
          const x1 = bx + ca * L * sc * s, y1 = by + sa * L * sc * s;
          g.beginPath();
          g.moveTo(bx, by); g.lineTo(x1 + nx * W * 0.5 * sc * s, y1 + ny * W * 0.5 * sc * s); g.lineTo(x1 - nx * W * 0.5 * sc * s, y1 - ny * W * 0.5 * sc * s);
          g.closePath(); g.fillStyle = P.accent; g.fill();
        }
      }
    }

    // 2. Symmetrical twin horizontal exhaust steam jets shooting straight left & right from the locked seam!
    for (const side of [-1, 1]) {
      for (const oy of [-10, 12]) {
        const x0 = x + side * (halfW - 2), y0 = y + oy * sc;
        const jetLen = (34 + 30 * shoot) * sc;
        const hx = x0 + side * jetLen;
        // Flared cel exhaust nozzle cone
        const cone = new Path2D();
        cone.moveTo(x0, y0 - 4 * sc * s);
        cone.lineTo(hx, y0 - 11 * sc * s);
        cone.lineTo(hx, y0 + 11 * sc * s);
        cone.lineTo(x0, y0 + 4 * sc * s);
        cone.closePath();
        shape(cone, 1.3, 2.2, P.fill, P.ink);
        // Billowing puff head at end of exhaust stream
        const baseR = 13 * sc * (0.55 + 0.52 * shoot) * (1 - exit * 0.85);
        const cu = new Path2D();
        for (const lb of lobes) {
          const cx = hx + side * lb.ox * baseR * 0.72, cy = y0 + lb.oy * baseR * 0.72, rr = baseR * lb.r;
          cu.moveTo(cx + rr, cy); cu.arc(cx, cy, rr, 0, TAU);
        }
        g.save(); g.lineWidth = 3.2 * Math.min(1, s + 0.2); g.strokeStyle = P.ink; g.stroke(cu); g.restore();
        g.save(); g.clip(cu);
        g.fillStyle = P.shade; g.fillRect(-1e4, -1e4, 2e4, 2e4);
        g.save(); g.translate(-side * 3 * sc, -5 * sc); g.fillStyle = P.fill; g.fill(cu); g.restore();
        g.restore();
      }
    }
  }, layer);
}

// 25. OVERDRIVE DIAL BIG BACKFIRE BURST (massive symmetrical Yoshinari exhaust plumes + roaring hot-pink flames + radial anime lightning + shockwave ring!)
function dialBackfire(x, y, rx = 74, { life = 0.42, big = true, layer } = {}) {
  const sc = tune.fxScale * (big ? 1.18 : 1.0);
  // Twin towering symmetrical Yoshinari exhaust smoke clouds erupting UP-LEFT & UP-RIGHT out of the dial!
  smokePlume(x - rx * 0.28, y - 6, { ang: -2.26, startR: 16, len: 142 * (big ? 1.1 : 1), headR: 34 * (big ? 1.12 : 1), life });
  smokePlume(x + rx * 0.28, y - 6, { ang: -0.88, startR: 16, len: 142 * (big ? 1.1 : 1), headR: 34 * (big ? 1.12 : 1), life });
  if (big) {
    // Secondary lower-flank steam bursts blasting wide left & right!
    smokePlume(x - rx * 0.62, y + 18, { ang: 2.86, startR: 10, len: 92, headR: 22, life: life * 0.88 });
    smokePlume(x + rx * 0.62, y + 18, { ang: 0.28, startR: 10, len: 92, headR: 22, life: life * 0.88 });
    // Crisp expanding hot-pink & navy overdrive shockwave ring blasting outward from the bezel rim!
    add(life * 0.80, (k) => {
      const r0 = rx * (0.98 + 1.05 * out(k));
      const lw = 7.5 * (1 - inn(k));
      if (lw < 0.7) return;
      g.save();
      g.beginPath(); g.arc(x, y, r0, 0, TAU);
      g.strokeStyle = P.accent; g.lineWidth = lw + 2.4; g.stroke();
      g.beginPath(); g.arc(x, y, r0 * 0.92, 0, TAU);
      g.strokeStyle = P.ink; g.lineWidth = Math.max(1.2, lw * 0.45); g.stroke();
      g.restore();
    }, layer);
    // 4 crackling radial anime lightning bolts blasting off the overdrive rim!
    animeBolt(x - rx * 0.72, y - rx * 0.48, x - rx * 1.55, y - rx * 1.18, { width: 13, color: 'pink', life: life * 0.76 });
    animeBolt(x + rx * 0.72, y - rx * 0.48, x + rx * 1.55, y - rx * 1.18, { width: 13, color: 'pink', life: life * 0.76 });
    animeBolt(x - rx * 0.22, y - rx * 0.84, x - rx * 0.54, y - rx * 1.65, { width: 11, color: 'lav',  life: life * 0.72 });
    animeBolt(x + rx * 0.26, y - rx * 0.84, x + rx * 0.60, y - rx * 1.62, { width: 11, color: 'lav',  life: life * 0.72 });
  }
  // Twin fierce jagged hot-pink exhaust flame bursts blasting out BOTH lower-left & lower-right bezel bases!
  add(life * 0.88, (k, t) => {
    const s = back(clamp(t / 0.055)) * (1 - inn(clamp((k - 0.46) / 0.54)));
    if (s < 0.08) return;
    for (const side of [-1, 1]) {
      const bx = x + side * (rx * 0.88), by = y + 18 * tune.fxScale;
      g.save(); g.translate(bx, by); g.scale(side * s * sc, s * sc);
      const fl = new Path2D();
      fl.moveTo(-4, -14); fl.lineTo(44, -36); fl.lineTo(22, -11); fl.lineTo(66, -13);
      fl.lineTo(28, 7); fl.lineTo(56, 25); fl.lineTo(16, 16); fl.lineTo(32, 40);
      fl.lineTo(-4, 18); fl.closePath();
      g.fillStyle = P.accent; g.fill(fl);
      g.strokeStyle = P.ink; g.lineWidth = 2.0; g.lineJoin = 'miter'; g.stroke(fl);
      const fc = new Path2D();
      fc.moveTo(0, -5); fc.lineTo(26, -14); fc.lineTo(14, 2); fc.lineTo(32, 9); fc.lineTo(0, 9); fc.closePath();
      g.fillStyle = P.fill; g.fill(fc);
      g.restore();
    }
  }, layer);
}

// ───────── the lettering ─────────
// Traced vector brush lettering written by trace_v2.py between WORDS markers: [width, height, svgPath].
// (WORDS hoisted to top for per-component registration)
const shapes = {}, baked = new Map();
const word = (name) => shapes[name] || (WORDS[name] && (shapes[name] = { w: WORDS[name][0], h: WORDS[name][1], p: new Path2D(WORDS[name][2]) }));
function bake(name, fc, oc, dots) {
  const key = name + fc + oc + dots; let c = baked.get(key); if (c) return c;
  const s = word(name), pad = 28, e = s.w * 0.036;
  c = document.createElement('canvas'); c.width = s.w + pad * 2; c.height = s.h + pad * 2;
  const x = c.getContext('2d'); x.translate(pad, pad); x.lineJoin = 'round';
  x.strokeStyle = x.fillStyle = oc; x.lineWidth = e * 2; x.stroke(s.p); x.fill(s.p);
  if (dots) {
    const t = document.createElement('canvas'); t.width = 22; t.height = 44; const y = t.getContext('2d'); y.fillStyle = '#fff'; y.fillRect(0, 0, 22, 44); y.fillStyle = oc; y.beginPath();
    for (const [px, py] of [[0, 0], [22, 0], [0, 44], [22, 44], [11, 22]]) { y.moveTo(px + 5.2, py); y.arc(px, py, 5.2, 0, TAU); } y.fill(); x.fillStyle = x.createPattern(t, 'repeat');
  } else x.fillStyle = fc;
  x.fill(s.p); baked.set(key, c); return c;
}
function sfx(name, x, y, { size = 68, rot = -0.12, life = 0.95, col, edge, dots } = {}) {
  if (!word(name)) return;
  size *= tune.sfxSize * tune.fxScale;
  const s = new Spring(0.2, 520, 17); s.to = 1; let lastT = 0;
  const c = bake(name, col || P.sfx[0], edge || P.sfx[1], !!dots), k0 = size / WORDS[name][0];
  add(life, (k, t) => {
    const sc = s.step(t - lastT) * (1 - inn(clamp((k - 0.85) / 0.15))) * k0; lastT = t;
    if (sc <= 0.001) return;
    g.translate(x + Math.sin(t * 31) * 0.8, y + Math.cos(t * 27) * 0.8); g.rotate(rot + Math.sin(t * 6) * 0.03);
    g.drawImage(c, -c.width / 2 * sc, -c.height / 2 * sc, c.width * sc, c.height * sc);
  });
}
const hollow = () => ({ col: '#ffffff', edge: P.ink }), dotted = () => ({ dots: true, edge: P.ink });

// ───────── for components ─────────
const at = (el, fx = 0.5, fy = 0.5) => { const b = el.getBoundingClientRect(); return { x: b.left + scrollX + b.width * fx, y: b.top + scrollY + b.height * fy, w: b.width, h: b.height }; };
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
function squashy(el, { low = 0.82, k = 520, d = 15, wide = 0.55 } = {}) {
  const s = new Spring(1, k, d), pop = new Spring(1, 300, 12), tilt = new Spring(0, 260, 10);
  el.addEventListener('pointerdown', () => { if (!el.disabled) s.to = low; });
  for (const e of ['pointerup', 'pointerleave', 'pointercancel', 'blur']) el.addEventListener(e, () => { s.to = 1; });
  return { s, pop, tilt, step(dt) { const y = s.step(dt), p = pop.step(dt), r = tilt.step(dt), still = Math.abs(y - 1) < 0.001 && Math.abs(s.v) < 0.01 && Math.abs(p - 1) < 0.001 && Math.abs(r) < 0.02;
    el.style.transform = still ? '' : `rotate(${r}deg) scale(${(1 + (1 - y) * wide) * p}, ${y * p})`; } };
}
const BASE_CSS = `:host{display:inline-block;position:relative;isolation:isolate;vertical-align:middle;color:var(--sk-ink);font:500 15px/1.4 -apple-system,BlinkMacSystemFont,"Inter","Segoe UI",system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
:host([hidden]){display:none}*{box-sizing:border-box}button,input{font:inherit;color:inherit;-webkit-tap-highlight-color:transparent}
:focus-visible{outline:2.5px solid var(--sk-acc);outline-offset:3px}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
canvas.back{position:absolute;left:-200px;top:-200px;width:calc(100% + 400px);height:calc(100% + 400px);pointer-events:none;z-index:-1}`;
class Base extends HTMLElement {
  constructor() { super(); this.root = this.attachShadow({ mode: 'open', delegatesFocus: !!this.constructor.delegates }); if (this.constructor.formAssociated) this.internals = this.attachInternals(); }
  connectedCallback() {
    if (!this.ready && this.constructor.fromChildren && document.readyState === 'loading') { if (!this.waiting) { this.waiting = true; document.addEventListener('DOMContentLoaded', () => { this.waiting = false; if (this.isConnected) this.connectedCallback(); }, { once: true }); } return; }
    if (!this.ready) { this.ready = true; this.root.innerHTML = `<style>${BASE_CSS}${this.constructor.css || ''}</style>${this.render()}`; this.setup(); }
    this.tickFn ||= (dt) => this.frame(dt); frames.add(this.tickFn); start();
  }
  disconnectedCallback() { frames.delete(this.tickFn); }
  $(s) { return this.root.querySelector(s); }
  $$(s) { return [...this.root.querySelectorAll(s)]; }
  render() { return ''; } setup() {} frame() {}
  backLayer() { const c = document.createElement('canvas'); c.className = 'back'; c.setAttribute('aria-hidden', 'true'); this.root.prepend(c); return backLayer(c); }
  emit(type, detail) { this.dispatchEvent(new CustomEvent(type, { bubbles: true, composed: true, detail })); }
}
const define = (tag, cls) => { if (!customElements.get(tag)) customElements.define(tag, cls); };

const api = window.SakugaFX = {
  version: 2, paused: false, tune, applyTune,
  get P() { return P; }, get calm() { return calm; }, get now() { return now; },
  TAU, clamp, lerp, rnd, out, inn, back, Spring,
  advance, later, persist, add, blob, shape, get g() { return g; },
  // v1 effects
  puff, burst, shards, ring, splash, slash, lines, ticks, donut, wob, kira, sfx, hollow, dotted,
  // v2 new effects
  yutaponCubes, smokePlume, impactRays, kutsunaBolt, focusLines, windRibbon, smearTrail, splashCrown, liquidBurst, pebble, afterimageRoll,
  impactFlash, afterimageDash, capeVortex, windSpear, brakeDust, ignitionFlare, beamJet, smokeRingWisp, groundSlamSmoke, zipTail,
  dialogZipDismiss, slashWrap, inkBurst, animeBolt, auraSwirl, seamSlash, dryBrushFangs,
  suctionLines, zSlash, starNova, itanoContrail, scrollUnfurl, scrollRollShut, mechaExhaust, dialBackfire,
  at, esc, squashy, Base, define,
  words: WORDS, registerWords: (dict) => { if (dict) Object.assign(WORDS, dict); }, paint: (name, { col, edge, dots } = {}) => word(name) && bake(name, col || P.sfx[0], edge || P.sfx[1], !!dots),
};
})();
// <<< sakuga core
component(window.SakugaFX);
})();
