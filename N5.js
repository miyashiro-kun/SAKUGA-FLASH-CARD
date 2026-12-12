// Sakuga Swipe Card Deck: flicking a card sends the REAL outgoing card whipping off-axis with rounded leading corners,
// while Nakamura-style razor-tapered dry-brush smear wisps & curling two-tone wind ribbons trail cleanly behind it (+ ヒュン!).
(() => {
function component(fx) {
const { Spring, clamp, later, at, esc, dryBrushFangs, windRibbon, lines, ticks, wob, puff, sfx } = fx;

const CARDS = [
  { num: '会う',       tag: 'au',           note: 'あう',           arti: 'bertemu' },
  { num: '青',         tag: 'ao',           note: 'あお',           arti: 'biru' },
  { num: '青い',       tag: 'aoi',          note: 'あおい',         arti: 'biru; hijau (muda/mentah)' },
  { num: '赤い',       tag: 'akai',         note: 'あかい',         arti: 'merah' },
  { num: '明るい',     tag: 'akarui',       note: 'あかるい',       arti: 'terang; cerah; ceria' },
  { num: '秋',         tag: 'aki',          note: 'あき',           arti: 'musim gugur' },
  { num: '開く',       tag: 'aku',          note: 'あく',           arti: 'terbuka; buka' },
  { num: '開ける',     tag: 'akeru',        note: 'あける',         arti: 'membuka' },
  { num: '上げる',     tag: 'ageru',        note: 'あげる',         arti: 'memberi; menaikkan' },
  { num: '朝',         tag: 'asa',          note: 'あさ',           arti: 'pagi' },
  { num: '朝ご飯',     tag: 'asagohan',     note: 'あさごはん',     arti: 'sarapan' },
  { num: '明後日',     tag: 'asatte',       note: 'あさって',       arti: 'lusa' },
  { num: '足',         tag: 'ashi',         note: 'あし',           arti: 'kaki; tungkai' },
  { num: '明日',       tag: 'ashita',       note: 'あした',         arti: 'besok' },
  { num: '遊ぶ',       tag: 'asobu',        note: 'あそぶ',         arti: 'bermain' },
  { num: '暖かい',     tag: 'atatakai',     note: 'あたたかい',     arti: 'hangat' },
  { num: '頭',         tag: 'atama',        note: 'あたま',         arti: 'kepala' },
  { num: '新しい',     tag: 'atarashii',    note: 'あたらしい',     arti: 'baru' },
  { num: 'あちら',     tag: 'achira',       note: 'あちら',         arti: 'di sana; arah sana (sopan)' },
  { num: '暑い',       tag: 'atsui',        note: 'あつい',         arti: 'panas (cuaca/udara)' },
  { num: '熱い',       tag: 'atsui',        note: 'あつい',         arti: 'panas (benda/cairan)' },
  { num: '厚い',       tag: 'atsui',        note: 'あつい',         arti: 'tebal' },
  { num: 'あっち',     tag: 'atchi',        note: 'あっち',         arti: 'di sana; arah sana (kasual)' },
  { num: '後',         tag: 'ato',          note: 'あと',           arti: 'setelah; nanti; sisa' },
  { num: 'あなた',     tag: 'anata',        note: 'あなた',         arti: 'anda; kamu' },
  { num: '兄',         tag: 'ani',          note: 'あに',           arti: 'kakak laki-laki (saya)' },
  { num: '姉',         tag: 'ane',          note: 'あね',           arti: 'kakak perempuan (saya)' },
  { num: 'あの',       tag: 'ano',          note: 'あの',           arti: 'itu (di sana, diikuti kata benda)' },
  { num: 'アパート',     tag: 'apaato',       note: 'アパート',       arti: 'apartemen' },
  { num: '浴びる',     tag: 'abiru',        note: 'あびる',         arti: 'mandi; menyiramkan ke tubuh' },
  { num: '危ない',     tag: 'abunai',       note: 'あぶない',       arti: 'berbahaya' },
  { num: '甘い',       tag: 'amai',         note: 'あまい',         arti: 'manis' },
  { num: '余り',       tag: 'amari',        note: 'あまり',         arti: 'tidak terlalu (dengan bentuk negatif); sisa' },
  { num: '雨',         tag: 'ame',          note: 'あめ',           arti: 'hujan' },
  { num: '洗う',       tag: 'arau',         note: 'あらう',         arti: 'mencuci' },
  { num: 'ある',       tag: 'aru',          note: 'ある',           arti: 'ada (benda mati/tumbuhan)' },
  { num: '歩く',       tag: 'aruku',        note: 'あるく',         arti: 'berjalan kaki' },
  { num: 'あれ',       tag: 'are',          note: 'あれ',           arti: 'itu (di sana)' },
  { num: 'いい',       tag: 'ii',           note: 'いい',           arti: 'bagus; baik; boleh' },
  { num: '言う',       tag: 'iu',           note: 'いう',           arti: 'berkata; mengatakan' },
  { num: '家',         tag: 'ie',           note: 'いえ',           arti: 'rumah' },
  { num: '行く',       tag: 'iku',          note: 'いく',           arti: 'pergi' },
  { num: '幾つ',       tag: 'ikutsu',       note: 'いくつ',         arti: 'berapa (buah/umur)' },
  { num: '幾ら',       tag: 'ikura',        note: 'いくら',         arti: 'berapa (harga)' },
  { num: '池',         tag: 'ike',          note: 'いけ',           arti: 'kolam' },
  { num: '医者',       tag: 'isha',         note: 'いしゃ',         arti: 'dokter' },
  { num: '椅子',       tag: 'isu',          note: 'いす',           arti: 'kursi' },
  { num: '忙しい',     tag: 'isogashii',    note: 'いそがしい',     arti: 'sibuk' },
  { num: '痛い',       tag: 'itai',         note: 'いたい',         arti: 'sakit; nyeri' },
  { num: '一',         tag: 'ichi',         note: 'いち',           arti: 'satu (1)' },
  { num: '一日',       tag: 'ichinichi',    note: 'いちにち',       arti: 'satu hari penuh' },
  { num: 'いつ',       tag: 'itsu',         note: 'いつ',           arti: 'kapan' },
  { num: '五つ',       tag: 'itsutsu',      note: 'いつつ',         arti: 'lima (buah)' },
  { num: 'いつも',     tag: 'itsumo',       note: 'いつも',         arti: 'selalu' },
  { num: '犬',         tag: 'inu',          note: 'いぬ',           arti: 'anjing' },
  { num: '今',         tag: 'ima',          note: 'いま',           arti: 'sekarang' },
  { num: '意味',       tag: 'imi',          note: 'いみ',           arti: 'arti; makna' },
  { num: '妹',         tag: 'imouto',       note: 'いもうと',       arti: 'adik perempuan' },
  { num: '入口',       tag: 'iriguchi',     note: 'いりぐち',       arti: 'pintu masuk' },
  { num: '入れる',     tag: 'ireru',        note: 'いれる',         arti: 'memasukkan' },
  { num: '色',         tag: 'iro',          note: 'いろ',           arti: 'warna' },
  { num: '色々',       tag: 'iroiro',       note: 'いろいろ',       arti: 'bermacam-macam; berbagai' },
  { num: '上',         tag: 'ue',           note: 'うえ',           arti: 'atas; di atas' },
  { num: '後ろ',       tag: 'ushiro',       note: 'うしろ',         arti: 'belakang; di belakang' },
  { num: '薄い',       tag: 'usui',         note: 'うすい',         arti: 'tipis; encer' },
  { num: '歌',         tag: 'uta',          note: 'うた',           arti: 'lagu; nyanyian' },
  { num: '生まれる',   tag: 'umareru',      note: 'うまれる',       arti: 'lahir' },
  { num: '海',         tag: 'umi',          note: 'うみ',           arti: 'laut' },
  { num: '売る',       tag: 'uru',          note: 'うる',           arti: 'menjual' },
  { num: '上着',       tag: 'uwagi',        note: 'うわぎ',         arti: 'jaket; baju luar' },
  { num: '絵',         tag: 'e',            note: 'え',             arti: 'gambar; lukisan' },
  { num: '映画',       tag: 'eiga',         note: 'えいが',         arti: 'film' },
  { num: '駅',         tag: 'eki',          note: 'えき',           arti: 'stasiun' },
  { num: '円',         tag: 'en',           note: 'えん',           arti: 'yen (mata uang Jepang)' },
  { num: '鉛筆',       tag: 'enpitsu',      note: 'えんぴつ',       arti: 'pensil' },
  { num: '美味しい',   tag: 'oishii',       note: 'おいしい',       arti: 'enak; lezat' },
  { num: '多い',       tag: 'ooi',          note: 'おおい',         arti: 'banyak' },
  { num: '大きい',     tag: 'ookii',        note: 'おおきい',       arti: 'besar' },
  { num: '大きな',     tag: 'ookina',       note: 'おおきな',       arti: 'besar (kata sifat sebelum kata benda)' },
  { num: 'お母さん',   tag: 'okaasan',      note: 'おかあさん',     arti: 'ibu (orang lain / sopan)' },
  { num: 'お金',       tag: 'okane',        note: 'おかね',         arti: 'uang' },
  { num: '起きる',     tag: 'okiru',        note: 'おきる',         arti: 'bangun tidur' },
  { num: '置く',       tag: 'oku',          note: 'おく',           arti: 'meletakkan' },
  { num: 'お酒',       tag: 'osake',        note: 'おさけ',         arti: 'minuman beralkohol; sake' },
  { num: 'お皿',       tag: 'osara',        note: 'おさら',         arti: 'piring' },
  { num: 'おじさん',     tag: 'ojisan',       note: 'おじさん',       arti: 'paman' },
  { num: '押す',       tag: 'osu',          note: 'おす',           arti: 'menekan; mendorong' },
  { num: '遅い',       tag: 'osoi',         note: 'おそい',         arti: 'lambat; terlambat' },
  { num: 'お茶',       tag: 'ocha',         note: 'おちゃ',         arti: 'teh (hijau)' },
  { num: 'お手洗い',   tag: 'otearai',      note: 'おてあらい',     arti: 'toilet; kamar kecil' },
  { num: 'お父さん',   tag: 'otousan',      note: 'おとうさん',     arti: 'ayah (orang lain / sopan)' },
  { num: '弟',         tag: 'otouto',       note: 'おとうと',       arti: 'adik laki-laki' },
  { num: '男',         tag: 'otoko',        note: 'おとこ',         arti: 'laki-laki; pria' },
  { num: '男の人',     tag: 'otokonohito',  note: 'おとこのひと',   arti: 'pria; laki-laki' },
  { num: '大人',       tag: 'otona',        note: 'おとな',         arti: 'orang dewasa' },
  { num: 'お腹',       tag: 'onaka',        note: 'おなか',         arti: 'perut' },
  { num: '同じ',       tag: 'onaji',        note: 'おなじ',         arti: 'sama' },
  { num: 'お兄さん',   tag: 'oniisan',      note: 'おにいさん',     arti: 'kakak laki-laki (orang lain / sopan)' },
  { num: 'お姉さん',   tag: 'oneesan',      note: 'おねえさん',     arti: 'kakak perempuan (orang lain / sopan)' },
  { num: 'おばあさん', tag: 'obaasan',      note: 'おばあさん',     arti: 'nenek' },
  { num: 'おばさん',   tag: 'obasan',       note: 'おばさん',       arti: 'bibi; tante' },
  { num: 'お風呂',     tag: 'ofuro',        note: 'おふろ',         arti: 'bak mandi; mandi' },
  { num: 'お弁当',     tag: 'obentou',      note: 'おべんとう',     arti: 'bekal makan siang' },
  { num: '覚える',     tag: 'oboeru',       note: 'おぼえる',       arti: 'mengingat; menghafal' },
  { num: '重い',       tag: 'omoi',         note: 'おもい',         arti: 'berat' },
  { num: '面白い',     tag: 'omoshiroi',    note: 'おもしろい',     arti: 'menarik; lucu; seru' },
  { num: '泳ぐ',       tag: 'oyogu',        note: 'およぐ',         arti: 'berenang' },
  { num: '降りる',     tag: 'oriru',        note: 'おりる',         arti: 'turun (kendaraan/tangga)' },
  { num: '終わる',     tag: 'owaru',        note: 'おわる',         arti: 'selesai; berakhir' },
  { num: '音楽',       tag: 'ongaku',       note: 'おんがく',       arti: 'musik' },
  { num: '女',         tag: 'onna',         note: 'おんな',         arti: 'perempuan; wanita' },
  { num: '女の人',     tag: 'onnanohito',   note: 'おんなのひと',   arti: 'wanita; perempuan' },
  { num: '会社',       tag: 'kaisha',       note: 'かいしゃ',       arti: 'perusahaan; kantor' },
  { num: '階段',       tag: 'kaidan',       note: 'かいだん',       arti: 'tangga' },
  { num: '買い物',     tag: 'kaimono',      note: 'かいもの',       arti: 'belanja' },
  { num: '買う',       tag: 'kau',          note: 'かう',           arti: 'membeli' },
  { num: '返す',       tag: 'kaesu',        note: 'かえす',         arti: 'mengembalikan' },
  { num: '帰る',       tag: 'kaeru',        note: 'かえる',         arti: 'pulang' },
  { num: '顔',         tag: 'kao',          note: 'かお',           arti: 'wajah; muka' },
  { num: 'かかる',     tag: 'kakaru',       note: 'かかる',         arti: 'memakan (waktu/biaya)' },
  { num: '鍵',         tag: 'kagi',         note: 'かぎ',           arti: 'kunci' },
  { num: '書く',       tag: 'kaku',         note: 'かく',           arti: 'menulis' },
  { num: '学生',       tag: 'gakusei',      note: 'がくせい',       arti: 'siswa; mahasiswa' },
  { num: '掛ける',     tag: 'kakeru',       note: 'かける',         arti: 'menggantung; menelepon; memakai (kacamata)' },
  { num: '傘',         tag: 'kasa',         note: 'かさ',           arti: 'payung' },
  { num: '貸す',       tag: 'kasu',         note: 'かす',           arti: 'meminjamkan' },
  { num: '風',         tag: 'kaze',         note: 'かぜ',           arti: 'angin' },
  { num: '風邪',       tag: 'kaze',         note: 'かぜ',           arti: 'masuk angin; pilek' },
  { num: '家族',       tag: 'kazoku',       note: 'かぞく',         arti: 'keluarga' },
  { num: '方',         tag: 'kata',         note: 'かた',           arti: 'orang (sopan); cara' },
  { num: '学校',       tag: 'gakkou',       note: 'がっこう',       arti: 'sekolah' },
  { num: '角',         tag: 'kado',         note: 'かど',           arti: 'sudut; tikungan' },
  { num: '鞄',         tag: 'kaban',        note: 'かばん',         arti: 'tas' },
  { num: '花瓶',       tag: 'kabin',        note: 'かびん',         arti: 'vas bunga' },
  { num: '紙',         tag: 'kami',         note: 'かみ',           arti: 'kertas' },
  { num: 'カメラ',     tag: 'kamera',       note: 'カメラ',         arti: 'kamera' },
  { num: '火曜日',     tag: 'kayoubi',      note: 'かようび',       arti: 'hari Selasa' },
  { num: '辛い',       tag: 'karai',        note: 'からい',         arti: 'pedas; asin/pahit (tergantung konteks)' },
  { num: '体',         tag: 'karada',       note: 'からだ',         arti: 'tubuh; badan' },
  { num: '借りる',     tag: 'kariru',       note: 'かりる',         arti: 'meminjam' },
  { num: '軽い',       tag: 'karui',        note: 'かるい',         arti: 'ringan' },
  { num: 'カレー',     tag: 'karee',        note: 'カレー',         arti: 'kari' },
  { num: 'カレンダー', tag: 'karendaa',     note: 'カレンダー',     arti: 'kalender' },
  { num: '川',         tag: 'kawa',         note: 'かわ',           arti: 'sungai' },
  { num: '可愛い',     tag: 'kawaii',       note: 'かわいい',       arti: 'lucu; imut; manis' },
  { num: '漢字',       tag: 'kanji',        note: 'かんじ',         arti: 'huruf kanji' },
  { num: '木',         tag: 'ki',           note: 'き',             arti: 'pohon; kayu' },
  { num: '黄色',       tag: 'kiiro',        note: 'きいろ',         arti: 'kuning' },
  { num: '黄色い',     tag: 'kiiroi',       note: 'きいろい',       arti: 'kuning' },
  { num: '消える',     tag: 'kieru',        note: 'きえる',         arti: 'padam; menghilang' },
  { num: '聞く',       tag: 'kiku',         note: 'きく',           arti: 'mendengar; bertanya' },
  { num: '北',         tag: 'kita',         note: 'きた',           arti: 'utara' },
  { num: 'ギター',     tag: 'gitaa',        note: 'ギター',         arti: 'gitar' },
  { num: '汚い',       tag: 'kitanai',      note: 'きたない',       arti: 'kotor' },
  { num: '切手',       tag: 'kitte',        note: 'きって',         arti: 'perangko' },
  { num: '切符',       tag: 'kippu',        note: 'きっぷ',         arti: 'tiket' },
  { num: '昨日',       tag: 'kinou',        note: 'きのう',         arti: 'kemarin' },
  { num: '九',         tag: 'kyuu',         note: 'きゅう',         arti: 'sembilan (9)' },
  { num: '牛肉',       tag: 'gyuuniku',     note: 'ぎゅうにく',     arti: 'daging sapi' },
  { num: '牛乳',       tag: 'gyuunyuu',     note: 'ぎゅうにゅう',   arti: 'susu sapi' },
  { num: '今日',       tag: 'kyou',         note: 'きょう',         arti: 'hari ini' },
  { num: '教室',       tag: 'kyoushitsu',   note: 'きょうしつ',     arti: 'ruang kelas' },
  { num: '兄弟',       tag: 'kyoudai',      note: 'きょうだい',     arti: 'saudara kandung' },
  { num: '去年',       tag: 'kyonen',       note: 'きょねん',       arti: 'tahun lalu' },
  { num: '嫌い',       tag: 'kirai',        note: 'きらい',         arti: 'benci; tidak suka' },
  { num: '切る',       tag: 'kiru',         note: 'きる',           arti: 'memotong' },
  { num: '着る',       tag: 'kiru',         note: 'きる',           arti: 'memakai (baju/pakaian atas)' },
  { num: '綺麗',       tag: 'kirei',        note: 'きれい',         arti: 'indah; cantik; bersih; rapi' },
  { num: '銀行',       tag: 'ginkou',       note: 'ぎんこう',       arti: 'bank' },
  { num: '金曜日',     tag: 'kinyoubi',     note: 'きんようび',     arti: 'hari Jumat' },
  { num: '薬',         tag: 'kusuri',       note: 'くすり',         arti: 'obat' },
  { num: '果物',       tag: 'kudamono',     note: 'くだもの',       arti: 'buah-buahan' },
  { num: '口',         tag: 'kuchi',        note: 'くち',           arti: 'mulut' },
  { num: '靴',         tag: 'kutsu',        note: 'くつ',           arti: 'sepatu' },
  { num: '靴下',       tag: 'kutsushita',   note: 'くつした',       arti: 'kaus kaki' },
  { num: '国',         tag: 'kuni',         note: 'くに',           arti: 'negara' },
  { num: '曇り',       tag: 'kumori',       note: 'くもり',         arti: 'mendung; berawan' },
  { num: '暗い',       tag: 'kurai',        note: 'くらい',         arti: 'gelap' },
  { num: 'クラス',     tag: 'kurasu',       note: 'クラス',         arti: 'kelas' },
  { num: '来る',       tag: 'kuru',         note: 'くる',           arti: 'datang' },
  { num: '車',         tag: 'kuruma',       note: 'くるま',         arti: 'mobil' },
  { num: '黒い',       tag: 'kuroi',        note: 'くろい',         arti: 'hitam' },
  { num: '警察',       tag: 'keisatsu',     note: 'けいさつ',       arti: 'polisi' },
  { num: '今朝',       tag: 'kesa',         note: 'けさ',           arti: 'tadi pagi' },
  { num: '消す',       tag: 'kesu',         note: 'けす',           arti: 'mematikan; menghapus' },
  { num: '結婚',       tag: 'kekkon',       note: 'けっこん',       arti: 'menikah; pernikahan' },
  { num: '月曜日',     tag: 'getsuyoubi',   note: 'げつようび',     arti: 'hari Senin' },
  { num: '玄関',       tag: 'genkan',       note: 'げんかん',       arti: 'pintu masuk rumah (ala Jepang)' },
  { num: '元気',       tag: 'genki',        note: 'げんき',         arti: 'sehat; bersemangat' },
  { num: '五',         tag: 'go',           note: 'ご',             arti: 'lima (5)' },
  { num: '公園',       tag: 'kouen',        note: 'こうえん',       arti: 'taman' },
  { num: '交差点',     tag: 'kousaten',     note: 'こうさてん',     arti: 'persimpangan jalan' },
  { num: '紅茶',       tag: 'koucha',       note: 'こうちゃ',       arti: 'teh hitam' },
  { num: '交番',       tag: 'kouban',       note: 'こうばん',       arti: 'pos polisi' },
  { num: '声',         tag: 'koe',          note: 'こえ',           arti: 'suara' },
  { num: 'コート',     tag: 'kooto',        note: 'コート',         arti: 'mantel' },
  { num: 'コーヒー',   tag: 'koohii',       note: 'コーヒー',       arti: 'kopi' },
  { num: 'ここ',       tag: 'koko',         note: 'ここ',           arti: 'di sini' },
  { num: '午後',       tag: 'gogo',         note: 'ごご',           arti: 'siang / sore (PM)' },
  { num: '九つ',       tag: 'kokonotsu',    note: 'ここのつ',       arti: 'sembilan (buah)' },
  { num: '午前',       tag: 'gozen',        note: 'ごぜん',         arti: 'pagi (AM)' },
  { num: '答える',     tag: 'kotaeru',      note: 'こたえる',       arti: 'menjawab' },
  { num: 'こちら',     tag: 'kochira',      note: 'こちら',         arti: 'di sini; sebelah sini (sopan)' },
  { num: 'こっち',     tag: 'kotchi',       note: 'こっち',         arti: 'di sini; sebelah sini (kasual)' },
  { num: 'コップ',     tag: 'koppu',        note: 'コップ',         arti: 'gelas' },
  { num: '今年',       tag: 'kotoshi',      note: 'ことし',         arti: 'tahun ini' },
  { num: '言葉',       tag: 'kotoba',       note: 'ことば',         arti: 'kata; bahasa' },
  { num: '子供',       tag: 'kodomo',       note: 'こども',         arti: 'anak-anak' },
  { num: 'この',       tag: 'kono',         note: 'この',           arti: 'ini (diikuti kata benda)' },
  { num: 'ご飯',       tag: 'gohan',        note: 'ごはん',         arti: 'nasi; makanan' },
  { num: 'コピー',     tag: 'kopii',        note: 'コピー',         arti: 'fotokopi; salinan' },
  { num: '困る',       tag: 'komaru',       note: 'こまる',         arti: 'kesulitan; bingung' },
  { num: '今月',       tag: 'kongetsu',     note: 'こんげつ',       arti: 'bulan ini' },
  { num: '今週',       tag: 'konshuu',      note: 'こんしゅう',     arti: 'minggu ini' },
  { num: 'こんな',     tag: 'konna',        note: 'こんな',         arti: 'seperti ini' },
  { num: '今晩',       tag: 'konban',       note: 'こんばん',       arti: 'malam ini' },
  { num: '財布',       tag: 'saifu',        note: 'さいふ',         arti: 'dompet' },
  { num: '魚',         tag: 'sakana',       note: 'さかな',         arti: 'ikan' },
  { num: '先',         tag: 'saki',         note: 'さき',           arti: 'depan; terdahulu' },
  { num: '咲く',       tag: 'saku',         note: 'さく',           arti: 'mekar (bunga)' },
  { num: '作文',       tag: 'sakubun',      note: 'さくぶん',       arti: 'karangan; esai' },
  { num: '差す',       tag: 'sasu',         note: 'さす',           arti: 'membuka (payung)' },
  { num: '雑誌',       tag: 'zasshi',       note: 'ざっし',         arti: 'majalah' },
  { num: '砂糖',       tag: 'satou',        note: 'さとう',         arti: 'gula' },
  { num: '寒い',       tag: 'samui',        note: 'さむい',         arti: 'dingin (cuaca/udara)' },
  { num: 'さ来年',     tag: 'sarainen',     note: 'さらいねん',     arti: 'dua tahun lagi' },
  { num: '散歩',       tag: 'sanpo',        note: 'さんぽ',         arti: 'jalan-jalan santai' },
  { num: '四',         tag: 'shi',          note: 'し',             arti: 'empat (4)' },
  { num: '塩',         tag: 'shio',         note: 'しお',           arti: 'garam' },
  { num: '時間',       tag: 'jikan',        note: 'じかん',         arti: 'waktu; jam' },
  { num: '仕事',       tag: 'shigoto',      note: 'しごと',         arti: 'pekerjaan' },
  { num: '辞書',       tag: 'jisho',        note: 'じしょ',         arti: 'kamus' },
  { num: '静か',       tag: 'shizuka',      note: 'しずか',         arti: 'tenang; sunyi' },
  { num: '下',         tag: 'shita',        note: 'した',           arti: 'bawah; di bawah' },
  { num: '七',         tag: 'shichi',       note: 'しち',           arti: 'tujuh (7)' },
  { num: '質問',       tag: 'shitsumon',    note: 'しつもん',       arti: 'pertanyaan' },
  { num: '自転車',     tag: 'jitensha',     note: 'じてんしゃ',     arti: 'sepeda' },
  { num: '自動車',     tag: 'jidousha',     note: 'じどうしゃ',     arti: 'mobil; kendaraan bermotor' },
  { num: '死ぬ',       tag: 'shinu',        note: 'しぬ',           arti: 'meninggal; mati' },
  { num: '字引',       tag: 'jibiki',       note: 'じびき',         arti: 'kamus' },
  { num: '自分',       tag: 'jibun',        note: 'じぶん',         arti: 'diri sendiri' },
  { num: '閉まる',     tag: 'shimaru',      note: 'しまる',         arti: 'tertutup; tutup' },
  { num: '閉める',     tag: 'shimeru',      note: 'しめる',         arti: 'menutup' },
  { num: '締める',     tag: 'shimeru',      note: 'しめる',         arti: 'mengikat; mengencangkan (sabuk/dasi)' },
  { num: '写真',       tag: 'shashin',      note: 'しゃしん',       arti: 'foto' },
  { num: 'シャワー',   tag: 'shawaa',       note: 'シャワー',       arti: 'pancuran mandi / shower' },
  { num: '十',         tag: 'juu',          note: 'じゅう',         arti: 'sepuluh (10)' },
  { num: '授業',       tag: 'jugyou',       note: 'じゅぎょう',     arti: 'pelajaran; kelas' },
  { num: '宿題',       tag: 'shukudai',     note: 'しゅくだい',     arti: 'PR (pekerjaan rumah)' },
  { num: '上手',       tag: 'jouzu',        note: 'じょうず',       arti: 'mahir; pandai' },
  { num: '丈夫',       tag: 'joubu',        note: 'じょうぶ',       arti: 'kuat; kokoh; sehat' },
  { num: '醤油',       tag: 'shouyu',       note: 'しょうゆ',       arti: 'kecap asin Jepang' },
  { num: '食堂',       tag: 'shokudou',     note: 'しょくどう',     arti: 'kantin; rumah makan' },
  { num: '知る',       tag: 'shiru',        note: 'しる',           arti: 'tahu; mengenal' },
  { num: '白い',       tag: 'shiroi',       note: 'しろい',         arti: 'putih' },
  { num: '新聞',       tag: 'shinbun',      note: 'しんぶん',       arti: 'koran; surat kabar' },
  { num: '水曜日',     tag: 'suiyoubi',     note: 'すいようび',     arti: 'hari Rabu' },
  { num: '吸う',       tag: 'suu',          note: 'すう',           arti: 'menghirup; merokok' },
  { num: 'スカート',   tag: 'sukaato',      note: 'スカート',       arti: 'rok' },
  { num: '好き',       tag: 'suki',         note: 'すき',           arti: 'suka' },
  { num: '少ない',     tag: 'sukunai',      note: 'すくない',       arti: 'sedikit; jarang' },
  { num: '少し',       tag: 'sukoshi',      note: 'すこし',         arti: 'sedikit' },
  { num: '涼しい',     tag: 'suzushii',     note: 'すずしい',       arti: 'sejuk' },
  { num: '住む',       tag: 'sumu',         note: 'すむ',           arti: 'tinggal; berdomisili' },
  { num: '座る',       tag: 'suwaru',       note: 'すわる',         arti: 'duduk' },
  { num: '背',         tag: 'se',           note: 'せ',             arti: 'punggung; tinggi badan' },
  { num: '背広',       tag: 'sebiro',       note: 'せびろ',         arti: 'jas pria' },
  { num: '狭い',       tag: 'semai',        note: 'せまい',         arti: 'sempit' },
  { num: 'ゼロ',       tag: 'zero',         note: 'ゼロ',           arti: 'nol (0)' },
  { num: '千',         tag: 'sen',          note: 'せん',           arti: 'seribu (1.000)' },
  { num: '先月',       tag: 'sengetsu',     note: 'せんげつ',       arti: 'bulan lalu' },
  { num: '先週',       tag: 'senshuu',      note: 'せんしゅう',     arti: 'minggu lalu' },
  { num: '先生',       tag: 'sensei',       note: 'せんせい',       arti: 'guru; dosen; dokter' },
  { num: '洗濯',       tag: 'sentaku',      note: 'せんたく',       arti: 'mencuci pakaian' },
  { num: '全部',       tag: 'zenbu',        note: 'ぜんぶ',         arti: 'semua; seluruhnya' },
  { num: '掃除',       tag: 'souji',        note: 'そうじ',         arti: 'bersih-bersih' },
  { num: 'そこ',       tag: 'soko',         note: 'そこ',           arti: 'di situ' },
  { num: 'そちら',     tag: 'sochira',      note: 'そちら',         arti: 'di situ; arah situ (sopan)' },
  { num: 'そっち',     tag: 'sotchi',       note: 'そっち',         arti: 'di situ; arah situ (kasual)' },
  { num: '外',         tag: 'soto',         note: 'そと',           arti: 'luar; di luar' },
  { num: 'その',       tag: 'sono',         note: 'その',           arti: 'itu (diikuti kata benda)' },
  { num: 'そば',       tag: 'soba',         note: 'そば',           arti: 'sisi; dekat; mi soba' },
  { num: '空',         tag: 'sora',         note: 'そら',           arti: 'langit' },
  { num: 'それ',       tag: 'sore',         note: 'それ',           arti: 'itu' },
  { num: 'それから',   tag: 'sorekara',     note: 'それから',       arti: 'setelah itu; lalu' },
  { num: 'それでは',   tag: 'soredewa',     note: 'それでは',       arti: 'kalau begitu; baiklah' },
  { num: '大学',       tag: 'daigaku',      note: 'だいがく',       arti: 'universitas' },
  { num: '大使館',     tag: 'taishikan',    note: 'たいしかん',     arti: 'kedutaan besar' },
  { num: '大丈夫',     tag: 'daijoubu',     note: 'だいじょうぶ',   arti: 'tidak apa-apa; aman; baik-baik saja' },
  { num: '大好き',     tag: 'daisuki',      note: 'だいすき',       arti: 'sangat suka' },
  { num: '大切',       tag: 'taisetsu',     note: 'たいせつ',       arti: 'penting; berharga' },
  { num: '台所',       tag: 'daidokoro',    note: 'だいどころ',     arti: 'dapur' },
  { num: '高い',       tag: 'takai',        note: 'たかい',         arti: 'tinggi; mahal' },
  { num: '沢山',       tag: 'takusan',      note: 'たくさん',       arti: 'banyak' },
  { num: 'タクシー',   tag: 'takushii',     note: 'タクシー',       arti: 'taksi' },
  { num: '出す',       tag: 'dasu',         note: 'だす',           arti: 'mengeluarkan; mengirim (surat)' },
  { num: '立つ',       tag: 'tatsu',        note: 'たつ',           arti: 'berdiri' },
  { num: '建物',       tag: 'tatemono',     note: 'たてもの',       arti: 'bangunan; gedung' },
  { num: '楽しい',     tag: 'tanoshii',     note: 'たのしい',       arti: 'menyenangkan; seru' },
  { num: '頼む',       tag: 'tanomu',       note: 'たのむ',         arti: 'meminta tolong; memesan' },
  { num: '食べ物',     tag: 'tabemono',     note: 'たべもの',       arti: 'makanan' },
  { num: '食べる',     tag: 'taberu',       note: 'たべる',         arti: 'makan' },
  { num: '卵',         tag: 'tamago',       note: 'たまご',         arti: 'telur' },
  { num: '誰',         tag: 'dare',         note: 'だれ',           arti: 'siapa' },
  { num: '誕生日',     tag: 'tanjoubi',     note: 'たんじょうび',   arti: 'ulang tahun' },
  { num: 'だんだん',   tag: 'dandan',       note: 'だんだん',       arti: 'lambat laun; berangsur-angsur' },
  { num: '小さい',     tag: 'chiisai',      note: 'ちいさい',       arti: 'kecil' },
  { num: '小さな',     tag: 'chiisana',     note: 'ちいさな',       arti: 'kecil (kata sifat sebelum kata benda)' },
  { num: '近い',       tag: 'chikai',       note: 'ちかい',         arti: 'dekat' },
  { num: '違う',       tag: 'chigau',       note: 'ちがう',         arti: 'berbeda; salah' },
  { num: '父',         tag: 'chichi',       note: 'ちち',           arti: 'ayah (saya)' },
  { num: '茶色',       tag: 'chairo',       note: 'ちゃいろ',       arti: 'warna cokelat' },
  { num: 'ちゃわん',   tag: 'chawan',       note: 'ちゃわん',       arti: 'mangkuk nasi' },
  { num: '調子',       tag: 'choushi',      note: 'ちょうし',       arti: 'kondisi; keadaan' },
  { num: 'ちょっと',   tag: 'chotto',       note: 'ちょっと',       arti: 'sebentar; sedikit' },
  { num: '使う',       tag: 'tsukau',       note: 'つかう',         arti: 'menggunakan; memakai' },
  { num: '疲れる',     tag: 'tsukareru',    note: 'つかれる',       arti: 'lelah; capek' },
  { num: '着く',       tag: 'tsuku',        note: 'つく',           arti: 'tiba; sampai' },
  { num: '作る',       tag: 'tsukuru',      note: 'つくる',         arti: 'membuat' },
  { num: '付ける',     tag: 'tsukeru',      note: 'つける',         arti: 'menyalakan; memasang' },
  { num: '勤める',     tag: 'tsutomeru',    note: 'つとめる',       arti: 'bekerja (di suatu instansi/perusahaan)' },
  { num: '強い',       tag: 'tsuyoi',       note: 'つよい',         arti: 'kuat' },
  { num: '手',         tag: 'te',           note: 'て',             arti: 'tangan' },
  { num: 'テープ',     tag: 'teepu',        note: 'テープ',         arti: 'pita rekat; kaset' },
  { num: 'テーブル',   tag: 'teeburu',      note: 'テーブル',       arti: 'meja' },
  { num: '出かける',   tag: 'dekakeru',     note: 'でかける',       arti: 'pergi keluar' },
  { num: '手紙',       tag: 'tegami',       note: 'てがみ',         arti: 'surat' },
  { num: 'できる',     tag: 'dekiru',       note: 'できる',         arti: 'bisa; dapat; selesai dibuat' },
  { num: '出口',       tag: 'deguchi',      note: 'でぐち',         arti: 'pintu keluar' },
  { num: 'テスト',     tag: 'tesuto',       note: 'テスト',         arti: 'tes; ujian' },
  { num: 'では',       tag: 'dewa',         note: 'では',           arti: 'kalau begitu; maka' },
  { num: 'デパート',   tag: 'depaato',      note: 'デパート',       arti: 'toserba; department store' },
  { num: 'でも',       tag: 'demo',         note: 'でも',           arti: 'tetapi; namun' },
  { num: '出る',       tag: 'deru',         note: 'でる',           arti: 'keluar; berangkat' },
  { num: 'テレビ',     tag: 'terebi',       note: 'テレビ',         arti: 'televisi' },
  { num: '天気',       tag: 'tenki',        note: 'てんき',         arti: 'cuaca' },
  { num: '電気',       tag: 'denki',        note: 'でんき',         arti: 'listrik; lampu' },
  { num: '電車',       tag: 'densha',       note: 'でんしゃ',       arti: 'kereta listrik' },
  { num: '電話',       tag: 'denwa',        note: 'でんわ',         arti: 'telepon' },
  { num: '戸',         tag: 'to',           note: 'と',             arti: 'pintu (geser/kayu)' },
  { num: 'ドア',       tag: 'doa',          note: 'ドア',           arti: 'pintu' },
  { num: 'トイレ',     tag: 'toire',        note: 'トイレ',         arti: 'toilet; WC' },
  { num: 'どう',       tag: 'dou',          note: 'どう',           arti: 'bagaimana' },
  { num: 'どうして',   tag: 'doushite',     note: 'どうして',       arti: 'mengapa; kenapa' },
  { num: 'どうぞ',     tag: 'douzo',        note: 'どうぞ',         arti: 'silakan' },
  { num: '動物',       tag: 'doubutsu',     note: 'どうぶつ',       arti: 'hewan; binatang' },
  { num: 'どうも',     tag: 'doumo',        note: 'どうも',         arti: 'terima kasih; maaf (singkat/sopan)' },
  { num: '遠い',       tag: 'tooi',         note: 'とおい',         arti: 'jauh' },
  { num: '十日',       tag: 'tooka',        note: 'とおか',         arti: 'tanggal 10; 10 hari' },
  { num: '時',         tag: 'toki',         note: 'とき',           arti: 'waktu; saat' },
  { num: '時計',       tag: 'tokei',        note: 'とけい',         arti: 'jam; arloji' },
  { num: 'どこ',       tag: 'doko',         note: 'どこ',           arti: 'di mana' },
  { num: '所',         tag: 'tokoro',       note: 'ところ',         arti: 'tempat' },
  { num: '年',         tag: 'toshi',        note: 'とし',           arti: 'tahun; usia' },
  { num: '図書館',     tag: 'toshokan',     note: 'としょかん',     arti: 'perpustakaan' },
  { num: 'どちら',     tag: 'dochira',      note: 'どちら',         arti: 'di mana; yang mana (sopan)' },
  { num: 'どっち',     tag: 'dotchi',       note: 'どっち',         arti: 'di mana; yang mana (kasual)' },
  { num: 'とても',     tag: 'totemo',       note: 'とても',         arti: 'sangat' },
  { num: 'どなた',     tag: 'donata',       note: 'どなた',         arti: 'siapa (sangat sopan)' },
  { num: '隣',         tag: 'tonari',       note: 'となり',         arti: 'sebelah; samping' },
  { num: 'どの',       tag: 'dono',         note: 'どの',           arti: 'yang mana (diikuti kata benda)' },
  { num: '飛ぶ',       tag: 'tobu',         note: 'とぶ',           arti: 'terbang; melompat' },
  { num: '止まる',     tag: 'tomaru',       note: 'とまる',         arti: 'berhenti; menginap' },
  { num: '友達',       tag: 'tomodachi',    note: 'ともだち',       arti: 'teman' },
  { num: '土曜日',     tag: 'doyoubi',      note: 'どようび',       arti: 'hari Sabtu' },
  { num: '鳥',         tag: 'tori',         note: 'とり',           arti: 'burung' },
  { num: '鶏肉',       tag: 'toriniku',     note: 'とりにく',       arti: 'daging ayam' },
  { num: '取る',       tag: 'toru',         note: 'とる',           arti: 'mengambil' },
  { num: '撮る',       tag: 'toru',         note: 'とる',           arti: 'memotret; merekam' },
  { num: 'どれ',       tag: 'dore',         note: 'どれ',           arti: 'yang mana' },
  { num: 'どんな',     tag: 'donna',        note: 'どんな',         arti: 'yang seperti apa' },
  { num: '中',         tag: 'naka',         note: 'なか',           arti: 'dalam; di dalam' },
  { num: '長い',       tag: 'nagai',        note: 'ながい',         arti: 'panjang' },
  { num: '鳴く',       tag: 'naku',         note: 'なく',           arti: 'bersuara / berkicau (hewan)' },
  { num: '無くす',     tag: 'nakusu',       note: 'なくす',         arti: 'kehilangan; menghilangkan' },
  { num: '夏',         tag: 'natsu',        note: 'なつ',           arti: 'musim panas' },
  { num: '夏休み',     tag: 'natsuyasumi',  note: 'なつやすみ',     arti: 'libur musim panas' },
  { num: '七つ',       tag: 'nanatsu',      note: 'ななつ',         arti: 'tujuh (buah)' },
  { num: '何',         tag: 'nani',         note: 'なに',           arti: 'apa' },
  { num: '七日',       tag: 'nanoka',       note: 'なのか',         arti: 'tanggal 7; 7 hari' },
  { num: '名前',       tag: 'namae',        note: 'なまえ',         arti: 'nama' },
  { num: '習う',       tag: 'narau',        note: 'ならう',         arti: 'belajar' },
  { num: '並ぶ',       tag: 'narabu',       note: 'ならぶ',         arti: 'berbaris; berderet' },
  { num: '並べる',     tag: 'naraberu',     note: 'ならべる',       arti: 'menjajarkan; menata' },
  { num: 'なる',       tag: 'naru',         note: 'なる',           arti: 'menjadi' },
  { num: '二',         tag: 'ni',           note: 'に',             arti: 'dua (2)' },
  { num: '賑やか',     tag: 'nigiyaka',     note: 'にぎやか',       arti: 'ramai; meriah' },
  { num: '肉',         tag: 'niku',         note: 'にく',           arti: 'daging' },
  { num: '西',         tag: 'nishi',        note: 'にし',           arti: 'barat' },
  { num: '日曜日',     tag: 'nichiyoubi',   note: 'にちようび',     arti: 'hari Minggu' },
  { num: '荷物',       tag: 'nimotsu',      note: 'にもつ',         arti: 'barang bawaan; paket' },
  { num: 'ニュース',   tag: 'nyuusu',       note: 'ニュース',       arti: 'berita' },
  { num: '庭',         tag: 'niwa',         note: 'にわ',           arti: 'halaman; pekarangan' },
  { num: '脱ぐ',       tag: 'nugu',         note: 'ぬぐ',           arti: 'melepas (pakaian/sepatu)' },
  { num: '寝る',       tag: 'neru',         note: 'ねる',           arti: 'tidur; berbaring' },
  { num: '猫',         tag: 'neko',         note: 'ねこ',           arti: 'kucing' },
  { num: 'ネクタイ',   tag: 'nekutai',      note: 'ネクタイ',       arti: 'dasi' },
  { num: '乗る',       tag: 'noru',         note: 'のる',           arti: 'naik (kendaraan)' },
  { num: '歯',         tag: 'ha',           note: 'は',             arti: 'gigi' },
  { num: 'パーティー', tag: 'paatii',       note: 'パーティー',     arti: 'pesta' },
  { num: 'はい',       tag: 'hai',          note: 'はい',           arti: 'ya; baik' },
  { num: '灰皿',       tag: 'haizara',      note: 'はいざら',       arti: 'asbak' },
  { num: '入る',       tag: 'hairu',        note: 'はいる',         arti: 'masuk' },
  { num: '葉書',       tag: 'hagaki',       note: 'はがき',         arti: 'kartu pos' },
  { num: '履く',       tag: 'haku',         note: 'はく',           arti: 'memakai (celana/rok/sepatu/kaus kaki)' },
  { num: '箱',         tag: 'hako',         note: 'はこ',           arti: 'kotak' },
  { num: '橋',         tag: 'hashi',        note: 'はし',           arti: 'jembatan' },
  { num: '箸',         tag: 'hashi',        note: 'はし',           arti: 'sumpit' },
  { num: '始まる',     tag: 'hajimaru',     note: 'はじまる',       arti: 'dimulai' },
  { num: '初め',       tag: 'hajime',       note: 'はじめ',         arti: 'awal; permulaan' },
  { num: '初めて',     tag: 'hajimete',     note: 'はじめて',       arti: 'pertama kali' },
  { num: '走る',       tag: 'hashiru',      note: 'はしる',         arti: 'berlari' },
  { num: 'バス',       tag: 'basu',         note: 'バス',           arti: 'bus' },
  { num: 'バター',     tag: 'bataa',        note: 'バター',         arti: 'mentega' },
  { num: '二十歳',     tag: 'hatachi',      note: 'はたち',         arti: 'usia 20 tahun' },
  { num: '働く',       tag: 'hataraku',     note: 'はたらく',       arti: 'bekerja' },
  { num: '八',         tag: 'hachi',        note: 'はち',           arti: 'delapan (8)' },
  { num: '二十日',     tag: 'hatsuka',      note: 'はつか',         arti: 'tanggal 20; 20 hari' },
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
  { num: 'パン',       tag: 'pan',          note: 'パン',           arti: 'roti' },
  { num: 'ハンカチ',   tag: 'hankachi',     note: 'ハンカチ',       arti: 'sapu tangan' },
  { num: '番号',       tag: 'bangou',       note: 'ばんごう',       arti: 'nomor' },
  { num: '晩ご飯',     tag: 'bangohan',     note: 'ばんごはん',     arti: 'makan malam' },
  { num: '半分',       tag: 'hanbun',       note: 'はんぶん',       arti: 'setengah bagian' },
  { num: '東',         tag: 'higashi',      note: 'ひがし',         arti: 'timur' },
  { num: '引く',       tag: 'hiku',         note: 'ひく',           arti: 'menarik' },
  { num: '弾く',       tag: 'hiku',         note: 'ひく',           arti: 'memainkan (alat musik berdawai/piano)' },
  { num: '低い',       tag: 'hikui',        note: 'ひくい',         arti: 'rendah; pendek' },
  { num: '飛行機',     tag: 'hikouki',      note: 'ひこうき',       arti: 'pesawat terbang' },
  { num: '左',         tag: 'hidari',       note: 'ひだり',         arti: 'kiri' },
  { num: '人',         tag: 'hito',         note: 'ひと',           arti: 'orang' },
  { num: '一つ',       tag: 'hitotsu',      note: 'ひとつ',         arti: 'satu (buah)' },
  { num: '一月',       tag: 'tsuitachi',    note: 'ついたち',       arti: 'tanggal 1' },
  { num: '一人',       tag: 'hitori',       note: 'ひとり',         arti: 'satu orang; sendirian' },
  { num: '暇',         tag: 'hima',         note: 'ひま',           arti: 'waktu luang; senggang' },
  { num: '百',         tag: 'hyaku',        note: 'ひゃく',         arti: 'seratus (100)' },
  { num: '病院',       tag: 'byouin',       note: 'びょういん',     arti: 'rumah sakit' },
  { num: '病気',       tag: 'byouki',       note: 'びょうき',       arti: 'penyakit; sakit' },
  { num: '昼',         tag: 'hiru',         note: 'ひる',           arti: 'siang hari' },
  { num: '昼ご飯',     tag: 'hirugohan',    note: 'ひるごはん',     arti: 'makan siang' },
  { num: '古い',       tag: 'furui',        note: 'ふるい',         arti: 'tua; lama; kuno' },
  { num: '降る',       tag: 'furu',         note: 'ふる',           arti: 'turun (hujan/salju)' },
  { num: '風呂',       tag: 'furo',         note: 'ふろ',           arti: 'bak mandi' },
  { num: '文章',       tag: 'bunshou',      note: 'ぶんしょう',     arti: 'kalimat; teks' },
  { num: 'ページ',     tag: 'peeji',        note: 'ページ',         arti: 'halaman' },
  { num: '下手',       tag: 'heta',         note: 'へた',           arti: 'tidak mahir; payah' },
  { num: 'ベッド',     tag: 'beddo',        note: 'ベッド',         arti: 'tempat tidur' },
  { num: '部屋',       tag: 'heya',         note: 'へや',           arti: 'kamar; ruangan' },
  { num: '辺',         tag: 'hen',          note: 'へん',           arti: 'sekitar; daerah' },
  { num: 'ペン',       tag: 'pen',          note: 'ペン',           arti: 'pulpen; pena' },
  { num: '勉強',       tag: 'benkyou',      note: 'べんきょう',     arti: 'belajar' },
  { num: '便利',       tag: 'benri',        note: 'べんり',         arti: 'praktis; memudahkan' },
  { num: '帽子',       tag: 'boushi',       note: 'ぼうし',         arti: 'topi' },
  { num: 'ボールペン', tag: 'boorupen',     note: 'ボールペン',     arti: 'bolpoin' },
  { num: '外',         tag: 'hoka',         note: 'ほか',           arti: 'yang lain; selain itu' },
  { num: '星',         tag: 'hoshi',        note: 'ほし',           arti: 'bintang' },
  { num: '欲しい',     tag: 'hoshii',       note: 'ほしい',         arti: 'ingin' },
  { num: '細い',       tag: 'hosoi',        note: 'ほそい',         arti: 'tipis; ramping; halus' },
  { num: 'ボタン',     tag: 'botan',        note: 'ボタン',         arti: 'kancing; tombol' },
  { num: 'ホテル',     tag: 'hoteru',       note: 'ホテル',         arti: 'hotel' },
  { num: '本',         tag: 'hon',          note: 'ほん',           arti: 'buku' },
  { num: '本棚',       tag: 'hondana',      note: 'ほんだな',       arti: 'rak buku' },
  { num: '毎朝',       tag: 'maiasa',       note: 'まいあさ',       arti: 'setiap pagi' },
  { num: '毎月',       tag: 'maitsuki',     note: 'まいつき',       arti: 'setiap bulan' },
  { num: '毎週',       tag: 'maishuu',      note: 'まいしゅう',     arti: 'setiap minggu' },
  { num: '毎日',       tag: 'mainichi',     note: 'まいにち',       arti: 'setiap hari' },
  { num: '毎年',       tag: 'maitoshi',     note: 'まいとし',       arti: 'setiap tahun' },
  { num: '毎晩',       tag: 'maiban',       note: 'まいばん',       arti: 'setiap malam' },
  { num: '前',         tag: 'mae',          note: 'まえ',           arti: 'depan; sebelumnya' },
  { num: '曲がる',     tag: 'magaru',       note: 'まがる',         arti: 'berbelok' },
  { num: '町',         tag: 'machi',        note: 'まち',           arti: 'kota kecil; lingkungan kota' },
  { num: '待つ',       tag: 'matsu',        note: 'まつ',           arti: 'menunggu' },
  { num: '真っ直ぐ',   tag: 'massugu',      note: 'まっすぐ',       arti: 'lurus' },
  { num: 'マッチ',     tag: 'matchi',       note: 'マッチ',         arti: 'korek api' },
  { num: '窓',         tag: 'mado',         note: 'まど',           arti: 'jendela' },
  { num: '丸い',       tag: 'marui',        note: 'まるい',         arti: 'bulat; bundar' },
  { num: '万',         tag: 'man',          note: 'まん',           arti: 'sepuluh ribu (10.000)' },
  { num: '万年筆',     tag: 'mannenhitsu',  note: 'まんねんひつ',   arti: 'pulpen tinta / fountain pen' },
  { num: '磨く',       tag: 'migaku',       note: 'みがく',         arti: 'menggosok; menyikat (gigi)' },
  { num: '右',         tag: 'migi',         note: 'みぎ',           arti: 'kanan' },
  { num: '短い',       tag: 'mijikai',      note: 'みじかい',       arti: 'pendek' },
  { num: '水',         tag: 'mizu',         note: 'みず',           arti: 'air' },
  { num: '店',         tag: 'mise',         note: 'みせ',           arti: 'toko; kedai' },
  { num: '見せる',     tag: 'miseru',       note: 'みせる',         arti: 'memperlihatkan; menunjukkan' },
  { num: '道',         tag: 'michi',        note: 'みち',           arti: 'jalan' },
  { num: '三つ',       tag: 'mittsu',       note: 'みっつ',         arti: 'tiga (buah)' },
  { num: '緑',         tag: 'midori',       note: 'みどり',         arti: 'hijau' },
  { num: '皆さん',     tag: 'minasan',      note: 'みなさん',       arti: 'semuanya; hadirin sekalian' },
  { num: '南',         tag: 'minami',       note: 'みなみ',         arti: 'selatan' },
  { num: '耳',         tag: 'mimi',         note: 'みみ',           arti: 'telinga' },
  { num: '見る',       tag: 'miru',         note: 'みる',           arti: 'melihat; menonton' },
  { num: 'みんな',     tag: 'minna',        note: 'みんな',         arti: 'semua orang; semua' },
  { num: '六つ',       tag: 'muttsu',       note: 'むっつ',         arti: 'enam (buah)' },
  { num: '難しい',     tag: 'muzukashii',   note: 'むずかしい',     arti: 'sulit; susah' },
  { num: '目',         tag: 'me',           note: 'め',             arti: 'mata' },
  { num: '眼鏡',       tag: 'megane',       note: 'めがね',         arti: 'kacamata' },
  { num: '持つ',       tag: 'motsu',        note: 'もつ',           arti: 'memiliki; membawa' },
  { num: 'もっと',     tag: 'motto',        note: 'もっと',         arti: 'lebih banyak; lagi' },
  { num: '物',         tag: 'mono',         note: 'もの',           arti: 'barang; benda' },
  { num: 'もらう',     tag: 'morau',        note: 'もらう',         arti: 'menerima; mendapatkan' },
  { num: '門',         tag: 'mon',          note: 'もん',           arti: 'gerbang' },
  { num: '問題',       tag: 'mondai',       note: 'もんだい',       arti: 'masalah; soal' },
  { num: '八百屋',     tag: 'yaoya',        note: 'やおや',         arti: 'toko sayur dan buah' },
  { num: '野菜',       tag: 'yasai',        note: 'やさい',         arti: 'sayuran' },
  { num: '優しい',     tag: 'yasashii',     note: 'やさしい',       arti: 'ramah; lembut; mudah (soal)' },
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
  { num: '洋服',       tag: 'youfuku',      note: 'ようふく',       arti: 'pakaian gaya Barat' },
  { num: '横',         tag: 'yoko',         note: 'よこ',           arti: 'samping; lebar' },
  { num: '四つ',       tag: 'yottsu',       note: 'よっつ',         arti: 'empat (buah)' },
  { num: '呼ぶ',       tag: 'yobu',         note: 'よぶ',           arti: 'memanggil' },
  { num: '読む',       tag: 'yomu',         note: 'よむ',           arti: 'membaca' },
  { num: '夜',         tag: 'yoru',         note: 'よる',           arti: 'malam hari' },
  { num: '来月',       tag: 'raigetsu',     note: 'らいげつ',       arti: 'bulan depan' },
  { num: '来週',       tag: 'raishuu',      note: 'らいしゅう',     arti: 'minggu depan' },
  { num: '来年',       tag: 'rainen',       note: 'らいねん',       arti: 'tahun depan' },
  { num: 'ラジオ',     tag: 'rajio',        note: 'ラジオ',         arti: 'radio' },
  { num: '立派',       tag: 'rippa',        note: 'りっぱ',         arti: 'megah; bagus; terhormat' },
  { num: '留学',       tag: 'ryuugaku',     note: 'りゅうがく',     arti: 'kuliah/studi di luar negeri' },
  { num: '両親',       tag: 'ryoushin',     note: 'りょうしん',     arti: 'orang tua' },
  { num: '料理',       tag: 'ryouri',       note: 'りょうり',       arti: 'masakan; memasak' },
  { num: '旅行',       tag: 'ryokou',       note: 'りょこう',       arti: 'perjalanan wisata' },
  { num: '零',         tag: 'rei',          note: 'れい',           arti: 'nol (0)' },
  { num: '冷蔵庫',     tag: 'reizouko',     note: 'れいぞうこ',     arti: 'kulkas' },
  { num: '練習',       tag: 'renshuu',      note: 'れんしゅう',     arti: 'latihan' },
  { num: '廊下',       tag: 'rouka',        note: 'ろうか',         arti: 'lorong; koridor' },
  { num: '六',         tag: 'roku',         note: 'ろく',           arti: 'enam (6)' },
  { num: '若い',       tag: 'wakai',        note: 'わかい',         arti: 'muda' },
  { num: '分かる',     tag: 'wakaru',       note: 'わかる',         arti: 'mengerti; paham' },
  { num: '忘れる',     tag: 'wasureru',     note: 'わすれる',       arti: 'melupakan' },
  { num: '私',         tag: 'watashi',      note: 'わたし',         arti: 'saya; aku' },
  { num: '渡す',       tag: 'watasu',       note: 'わたす',         arti: 'menyerahkan; memberikan' },
  { num: '渡る',       tag: 'wataru',       note: 'わたる',         arti: 'menyeberang' },
  { num: '悪い',       tag: 'warui',        note: 'わるい',         arti: 'buruk; jelek; bersalah' },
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
        <button type="button" data-voice="off"><i class="with with-mic-2 with-glass">Mati</i> </button>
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
    const speaker = isTop ? `<button type="button" class="speak-btn" title="Putar suara" aria-label="Putar suara"> <!-- motion: https://cdn.jsdelivr.net/npm/@withicons/motion@latest/dist/motion.css + icons/music-off.css (data-wm plays Music Off’s own moves, part by part) -->
<span class="wm wm-hover wm-3d" data-wm="music-off">
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><defs><linearGradient id="wg-glass-music-off-0" x1="4.9" y1="2.9" x2="21" y2="24" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="var(--with-glass-back, #7484FF)"/><stop offset="1" stop-color="var(--with-glass-shadow, #6A45D6)"/></linearGradient><radialGradient id="wg-glass-music-off-1" cx="15.22" cy="18.31" r="6.85" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="var(--with-glass-accent, #F2679E)" stop-opacity="0.6"/><stop offset="0.5" stop-color="var(--with-glass-accent, #F2679E)" stop-opacity="0.22"/><stop offset="1" stop-color="var(--with-glass-accent, #F2679E)" stop-opacity="0"/></radialGradient><linearGradient id="wg-glass-music-off-2" x1="3.1" y1="1.7" x2="18.5" y2="21.3" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="var(--with-glass-frost, #FFFFFF)" stop-opacity="0.6"/><stop offset="0.4" stop-color="var(--with-glass-pane, #E4E8FF)" stop-opacity="0.55"/><stop offset="1" stop-color="var(--with-glass-pane, #E4E8FF)" stop-opacity="0.42"/></linearGradient><linearGradient id="wg-glass-music-off-3" x1="1.7" y1="1.7" x2="11.5" y2="21.3" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="var(--with-glass-shine, #FFFFFF)" stop-opacity="0.7"/><stop offset="1" stop-color="var(--with-glass-shine, #FFFFFF)" stop-opacity="0"/></linearGradient></defs><path d="M11.4 2.5l-.9 .55-.5 .95-.06 3.8 .16 .44 1.6 1.43 1-.15 .9-.63 2 1.71 .51 2 .59 .84 1.2 .47 1.2-.34 .72-.87 .16-1.1-.34-1.8-.77-1.5-1.47-1.58-3.1-2.26-1.2-1.64-.8-.35zM8.6 13.1l-1.7 .57-1.77 1.53-1.13 1.58-.35 1.62 .46 2 1.09 1.64 1.6 1.01 2 .34 2.1-.44 1.67-1.15 1.04-1.7 .34-2.1-.26-1.4-3.18-3.2z" fill="var(--with-glass-shadow, #6A45D6)" fill-opacity="0.06" fill-rule="evenodd" class="wm-shadow"/><path d="M11.5 3.08l-.62 .42-.33 .7 .05 3.77 1.3 1.18 .8-.22 .7-.82 .1 .05 1.6 1.13 .89 .91 .45 .9 .19 1.3 .37 .57 .9 .39 .92-.26 .53-.7 .06-1.1-.35-1.5-.72-1.3-1.34-1.4-3.04-2.2-1.16-1.6-.6-.27zM9 13.8l-1.5 .36-1.5 1.09-1.15 1.45-.46 1.5 .25 1.8 .84 1.5 1.22 .94 1.7 .45 1.9-.21 1.6-.86 1.09-1.42 .46-1.8-.03-1.1-.21-.6-2.91-2.91z" fill="var(--with-glass-shadow, #6A45D6)" fill-opacity="0.08" fill-rule="evenodd" class="wm-shadow"/><path d="M11.8 2.89l-.3 .09-.3 .22-.28 .5 .01 3.6 1.07 1.01 .4-.1 .3-.2 .5-.74 .4 .04 1.7 1.19 .98 1 .43 .8 .13 .5 .09 .9 .3 .5 .28 .2 .39 .1 .4-.04 .33-.16 .27-.28 .15-.32-.02-1.1-.33-1.25-.64-1.15-.6-.7-.76-.69-3-2.17-.46-.54-.34-.68-.2-.25-.4-.24zM8.5 13.79l-.8 .25-.66 .36-.64 .5-.66 .7-.44 .65-.3 .65-.16 .7-.02 .8 .14 .8 .26 .7 .41 .7 .57 .61 .7 .46 .7 .27 .8 .14 .9 0 .8-.14 .8-.3 .71-.44 .61-.6 .48-.75 .31-.85 .15-.9-.01-.8-.15-.6-2.8-2.8-.7-.16z" fill="url(#wg-glass-music-off-0)" fill-rule="evenodd"/><path d="M11.8 2.89l-.3 .09-.3 .22-.28 .5 .01 3.6 1.07 1.01 .4-.1 .3-.2 .5-.74 .4 .04 1.7 1.19 .98 1 .43 .8 .13 .5 .09 .9 .3 .5 .28 .2 .39 .1 .4-.04 .33-.16 .27-.28 .15-.32-.02-1.1-.33-1.25-.64-1.15-.6-.7-.76-.69-3-2.17-.46-.54-.34-.68-.2-.25-.4-.24zM8.5 13.79l-.8 .25-.66 .36-.64 .5-.66 .7-.44 .65-.3 .65-.16 .7-.02 .8 .14 .8 .26 .7 .41 .7 .57 .61 .7 .46 .7 .27 .8 .14 .9 0 .8-.14 .8-.3 .71-.44 .61-.6 .48-.75 .31-.85 .15-.9-.01-.8-.15-.6-2.8-2.8-.7-.16z" fill="url(#wg-glass-music-off-1)" fill-rule="evenodd"/><path d="M3.8 2.8l-.55 .2-.39 .5-.05 .6 .29 .55 7.8 7.81 1.46 1.04 .38 .4 .86 1.25 6.45 6.45 .35 .23 .4 .08 .4-.07 .37-.24 .27-.4 .07-.4-.08-.4-.23-.35-11-11.01-.35-.24-.29-.4-5.26-5.26-.4-.27z" fill="var(--with-glass-accent, #F2679E)" fill-opacity="0.85" fill-rule="evenodd" class="wm-s"/><path d="M10.7 1.68l-.4 .17-.3 .24-.22 .31-.13 .4-.02 3.5 .05 .2 1.2 1.2 .12 .03 .5-.08 .4-.22 .3-.33 .2-.48 .1 .02 1.77 1.26 .53 .47 .37 .43 .25 .4 .2 .5 .19 1.3 .14 .3 .25 .3 .4 .25 .5 .11 .44-.06 .41-.2 .31-.3 .21-.4 .07-.4-.03-.7-.12-.7-.22-.7-.27-.6-.43-.7-.59-.7-.78-.72-2.4-1.72-.7-.57-.44-.49-.34-.7-.32-.36-.3-.18-.3-.09zM7.4 11.99l-.9 .16-.9 .35-.7 .44-.7 .66-.56 .8-.34 .76-.21 .94-.03 .9 .16 .9 .29 .8 .49 .8 .65 .7 .85 .59 .8 .34 .9 .2 .9 .02 .9-.16 .9-.36 .7-.44 .72-.69 .49-.7 .36-.8 .23-1 .01-.9-.08-.6-.11-.3-3.22-3.22-.7-.16z" fill="url(#wg-glass-music-off-2)" stroke="currentColor" stroke-opacity="0.2" stroke-width="0.5" fill-rule="evenodd"/><path d="M2.7 1.68l-.3 .11-.3 .21-.25 .3-.15 .34-.06 .36 .05 .4 .12 .3 .21 .3 7.88 7.88 1.3 .88 .44 .44 .88 1.3 6.5 6.5 .48 .28 .5 .08 .5-.11 .4-.25 .35-.5 .11-.5-.08-.5-.3-.5-11.08-11.08-.3-.18-.04-.14-.18-.2-5.38-5.38-.3-.21-.3-.12-.3-.05z" fill="var(--with-glass-accent, #F2679E)" fill-rule="evenodd" stroke="currentColor" stroke-opacity="0.12" stroke-width="0.4" class="wm-s"/><path d="M2.7 1.68l-.3 .11-.3 .21-.25 .3-.15 .34-.06 .36 .05 .4 .12 .3 .21 .3 7.88 7.88 1.3 .88 .44 .44 .88 1.3 6.5 6.5 .48 .28 .5 .08 .5-.11 .4-.25 .35-.5 .11-.5-.08-.5-.3-.5-11.08-11.08-.3-.18-.04-.14-.18-.2-5.38-5.38-.3-.21-.3-.12-.3-.05z" fill="url(#wg-glass-music-off-3)" fill-rule="evenodd" class="wm-s"/><path d="M2.8 1.8l-.5 .2-.37 .4-.13 .33 0 .62 .1-.07 .3-.75 .3-.31 .4-.15 .8 0 .08-.07-.43-.2z" fill="var(--with-glass-shine, #FFFFFF)" fill-opacity="0.9" class="wm-s"/><path d="M10.7 1.8l-.3 .1-.36 .3-.19 .3-.11 .4-.01 3.4 .13 0 .11-.1 .01-3.1 .19-.5 .25-.3 .38-.19 1.1-.01-.2-.17-.28-.13-.42-.06zM14.3 4.6l-.1 .1 .28 .2 1.02 .68 .09-.08zM15.8 9.64l-.05 .06 .15 1.24 .18-.44-.12-.5zM7.4 12.1l-1.06 .2-.9 .4-.81 .6-.62 .7-.5 .9-.29 1-.02 1.43 .1 .5 .07-.03 .07-1.4 .31-1.2 .45-.88 .6-.72 .7-.54 .5-.27 .5-.18 1-.18 1.2 .05 .2-.14 0-.1-.4-.1z" fill="var(--with-glass-shine, #FFFFFF)" fill-opacity="0.85" class="wm-shine"/></svg>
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
fx.define('n5-deck', SakugaSwipeDeck);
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
