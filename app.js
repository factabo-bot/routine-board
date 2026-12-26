'use strict';

// ========== 定数 ==========
const APP_VERSION = '4.1';
const STORAGE_KEY = 'routine-board-data';
const COLOR_VALUES = {
  white: '#FFFFFF',
  yellow: '#FBEFC3',
  green: '#DCF2D0',
  blue: '#D9E8F8',
  pink: '#F9DEE7',
  purple: '#EADFF7',
  gray: '#EAEAE6',
};
const DAY_LABELS = ['日', '月', '火', '水', '木', '金', '土'];
const DATE_STRIP_DAYS = 14;

// ルーティンアイコンのライブラリ（assets/icons/<key>.png）
const ICON_LIB = {
  office: '会社', calendar: 'カレンダー', stretch: 'ストレッチ', toilet: 'トイレ',
  broom: 'そうじ', bottle: '水分', bath: 'おふろ', bed: 'ベッド',
  clock: '時計', pill: 'くすり', coffee: 'コーヒー', book: '本',
  shoes: 'くつ', tooth: '歯みがき', laundry: 'せんたく', tomato: 'トマト',
};

// どうぶつずかん（assets/zoo/<key>.png）。ルーティンチェック1つ=1pt、10ptで1匹
const ZOO_COST = 10;
const ZOO_ANIMALS = [
  { key: 'dog', label: 'いぬ' },
  { key: 'cat', label: 'ねこ' },
  { key: 'rabbit', label: 'うさぎ' },
  { key: 'bear', label: 'くま' },
  { key: 'panda', label: 'ぱんだ' },
  { key: 'fox', label: 'きつね' },
  { key: 'tanuki', label: 'たぬき' },
  { key: 'squirrel', label: 'りす' },
  { key: 'hedgehog', label: 'はりねずみ' },
  { key: 'penguin', label: 'ぺんぎん' },
  { key: 'bird', label: 'ことり' },
  { key: 'owl', label: 'ふくろう' },
  { key: 'frog', label: 'かえる' },
  { key: 'turtle', label: 'かめ' },
  { key: 'sheep', label: 'ひつじ' },
  { key: 'goat', label: 'やぎ' },
  { key: 'cow', label: 'うし' },
  { key: 'chicken', label: 'にわとり' },
  { key: 'duck', label: 'あひる' },
  { key: 'mouse', label: 'ねずみ' },
  // 12/25 新しい動物（本人「ベースが違うやつ」）
  { key: 'capybara', label: 'カピバラ' },
  { key: 'seal', label: 'あざらし' },
  { key: 'koala', label: 'コアラ' },
  { key: 'otter', label: 'らっこ' },
  { key: 'redpanda', label: 'レッサーパンダ' },
  { key: 'elephant', label: 'ぞう' },
  { key: 'alpaca', label: 'アルパカ' },
  { key: 'axolotl', label: 'ウーパールーパー' },
];

// どらごんずかん（assets/dragon/<key>.png）。動物より少し高め
// 12/16 本人：全部のドラゴンを25pt→15ptに。もう持っているドラゴンは25ptで引き続ける（残りを増やさない）
const DRAGON_COST = 15;
const DRAGON_COST_BEFORE = 25; // 値下げ前（買った値段の記録がないドラゴンはこの値段で買った）
const DRAGONS = [
  { key: 'fire', label: 'ほのお' },
  { key: 'water', label: 'みず' },
  { key: 'leaf', label: 'このは' },
  { key: 'wind', label: 'かぜ' },
  { key: 'thunder', label: 'かみなり' },
  { key: 'ice', label: 'こおり' },
  { key: 'moon', label: 'つき' },
  { key: 'sun', label: 'たいよう' },
  { key: 'flowerd', label: 'はな' },
  { key: 'star', label: 'ほし' },
  { key: 'rainbow', label: 'にじ' },
  { key: 'tomatod', label: 'トマト' },
];

// トマトどうぶつ（assets/tomato-zoo/<key>.png）。どうぶつタブに続けて並ぶ特別版
const TOMATO_ZOO_COST = 15;
const TOMATO_ZOO = [
  { key: 't_dog', label: 'トマトいぬ' },
  { key: 't_cat', label: 'トマトねこ' },
  { key: 't_rabbit', label: 'トマトうさぎ' },
  { key: 't_bear', label: 'トマトくま' },
  { key: 't_panda', label: 'トマトぱんだ' },
  { key: 't_penguin', label: 'トマトぺんぎん' },
  { key: 't_squirrel', label: 'トマトりす' },
  { key: 't_hedgehog', label: 'トマトはりねずみ' },
  { key: 't_frog', label: 'トマトかえる' },
  { key: 't_sheep', label: 'トマトひつじ' },
  { key: 't_bird', label: 'トマトことり' },
  { key: 't_mouse', label: 'トマトねずみ' },
];

// 野菜ドラゴン（assets/veggie/<key>.png）。ドラゴンタブに続けて並ぶ
const VEGGIE_DRAGONS = [
  { key: 'cucumber', label: 'きゅうり' },
  { key: 'eggplant', label: 'なす' },
  { key: 'carrot', label: 'にんじん' },
  { key: 'corn', label: 'とうもろこし' },
  { key: 'pumpkin', label: 'かぼちゃ' },
  { key: 'pepper', label: 'ピーマン' },
  { key: 'radish', label: 'だいこん' },
  { key: 'onion', label: 'たまねぎ' },
  { key: 'broccoli', label: 'ブロッコリー' },
  { key: 'potato', label: 'じゃがいも' },
  { key: 'sweetpotato', label: 'さつまいも' },
  { key: 'lettuce', label: 'レタス' },
];

// ハロウィンのなかま（assets/halloween/<key>.png）。期間外でもむかえられる
const HALLOWEEN_ZOO = [
  { key: 'h_ghost', label: 'おばけ' },
  { key: 'h_blackcat', label: 'くろねこ' },
  { key: 'h_bat', label: 'こうもり' },
  // かぼちゃ単体は画風が合わないので外した（10/23）
  { key: 'h_frog', label: 'かぼちゃがえる' },
  { key: 'h_panda', label: 'ドラキュラぱんだ' },
  { key: 'h_mummy', label: 'ミイラうさぎ' },
  { key: 'h_franken', label: 'フランケンくま' },
  { key: 'h_owl', label: 'まほうつかいフクロウ' },
  // { key: 'h_candy', label: 'おかしバケツ' }, // 物単体は画風が浮くので保留
];
// ハロウィンドラゴンと、同じ仮装のトマトドラゴン
const HALLOWEEN_DRAGONS = [
  { key: 'hd_ghost', label: 'おばけドラゴン' },
  { key: 'htd_ghost', label: 'おばけトマトドラゴン' },
  { key: 'hd_witch', label: 'まじょドラゴン' },
  { key: 'htd_witch', label: 'まじょトマトドラゴン' },
  { key: 'hd_vampire', label: 'ドラキュラドラゴン' },
  { key: 'htd_vampire', label: 'ドラキュラトマトドラゴン' },
  { key: 'hd_mummy', label: 'ミイラドラゴン' },
  { key: 'htd_mummy', label: 'ミイラトマトドラゴン' },
];

// クリスマスのなかま（assets/christmas/<key>.png）。期間なし・いつでもむかえられる（11/24本人）
const CHRISTMAS_ZOO = [
  { key: 'c_bear', label: 'サンタくま' },
  { key: 'c_rabbit', label: 'トナカイうさぎ' },
  { key: 'c_penguin', label: 'マフラーぺんぎん' },
  { key: 'c_cat', label: 'プレゼントねこ' },
  { key: 'c_sheep', label: 'ベルひつじ' },
  { key: 'c_fox', label: 'ニットぼうきつね' },
  { key: 'c_squirrel', label: 'リースりす' },
  { key: 'c_panda', label: 'ゆきだるまぱんだ' },
];
// クリスマスドラゴンと、同じ衣装のトマトドラゴン
// 絵が未生成（Gemini無料枠の上限）。できたものからコメントを外す
const CHRISTMAS_DRAGONS = [
  { key: 'cd_santa', label: 'サンタドラゴン' },
  { key: 'ctd_santa', label: 'サンタトマトドラゴン' },
  { key: 'cd_reindeer', label: 'トナカイドラゴン' },
  { key: 'ctd_reindeer', label: 'トナカイトマトドラゴン' },
];

// ロボットのなかま（assets/robot/<key>.png）。12/16本人：機械仕掛け・先に絵を作って「もうすぐ登場」に
// ROBOT_RELEASE より前は、ずかんで絵と名前は見られるが、まだむかえられない（12/25本人：影だけをやめてオープンに）
const ROBOT_RELEASE = '2027-01-16';
const ROBOT_ZOO = [
  { key: 'r_rabbit', label: 'ぜんまいうさぎ' },
  { key: 'r_cat', label: 'でんきねこ' },
  { key: 'r_bear', label: 'レーザーくま' },
  { key: 'r_dog', label: 'ミサイルいぬ' },
  { key: 'r_penguin', label: 'でんげきぺんぎん' },
  { key: 'r_owl', label: 'はぐるまフクロウ' },
  { key: 'r_turtle', label: 'ぜんまいかめ' },
  { key: 'r_mouse', label: 'ロボねずみ' },
  { key: 'r_tomato', label: 'じしゃくトマト' },
  { key: 'r_pig', label: 'ラジコンぶた' },
];
// ロボットのドラゴン（ドリル・ジェット・じょうききかんしゃ・がったい）。12/16本人。トマト版は作らない（機械にするとトマトと分からない）
// 絵は robot-art/auto_robot.py が Antigravity の枠が戻るたびに作り、できたものからコメントを外して公開する
const ROBOT_DRAGONS = [
  { key: 'rd_drill', label: 'ドリルドラゴン' },
  { key: 'rd_jet', label: 'ジェットドラゴン' },
  { key: 'rd_steam', label: 'きかんしゃドラゴン' },
  { key: 'rd_gattai', label: 'がったいドラゴン' },
];
function robotSoon() {
  return todayStr() < ROBOT_RELEASE;
}
function robotReleaseText() {
  const d = parseDate(ROBOT_RELEASE);
  return (d.getMonth() + 1) + '/' + d.getDate();
}

// マスコットのなかま（12/16本人：トマトとぶたも、季節の姿も全部）。絵はマスコットのものをそのまま使う
// ふだんのぶたは体が透明な線画なので、体を白く塗った assets/mascot-zoo/pig.png を使う
const MASCOT_ZOO = [
  { key: 'm_normal', label: 'トマト（すわる）', src: 'assets/mascot-normal.png' },
  { key: 'm_wave', label: 'トマト（てをふる）', src: 'assets/mascot-wave.png' },
  { key: 'm_cheer', label: 'トマト（ばんざい）', src: 'assets/mascot-cheer.png' },
  { key: 'm_pig', label: 'ぶた', src: 'assets/mascot-zoo/pig.png' },
  { key: 'mh_normal', label: 'ハロウィントマト（すわる）', src: 'assets/halloween/mascot-normal.png' },
  { key: 'mh_wave', label: 'ハロウィントマト（てをふる）', src: 'assets/halloween/mascot-wave.png' },
  { key: 'mh_cheer', label: 'ハロウィントマト（ばんざい）', src: 'assets/halloween/mascot-cheer.png' },
  { key: 'mh_pig', label: 'ハロウィンぶた', src: 'assets/halloween/mascot-pig.png' },
  { key: 'mc_normal', label: 'クリスマストマト（すわる）', src: 'assets/christmas/mascot-normal.png' },
  { key: 'mc_wave', label: 'クリスマストマト（てをふる）', src: 'assets/christmas/mascot-wave.png' },
  { key: 'mc_cheer', label: 'クリスマストマト（ばんざい）', src: 'assets/christmas/mascot-cheer.png' },
  { key: 'mc_pig', label: 'クリスマスぶた', src: 'assets/christmas/mascot-pig.png' },
  { key: 'mn_normal', label: 'お正月トマト（すわる）', src: 'assets/newyear/mascot-normal.png' },
  { key: 'mn_wave', label: 'お正月トマト（てをふる）', src: 'assets/newyear/mascot-wave.png' },
  { key: 'mn_cheer', label: 'お正月トマト（ばんざい）', src: 'assets/newyear/mascot-cheer.png' },
  { key: 'mn_pig', label: 'お正月ぶた', src: 'assets/newyear/mascot-pig.png' },
];

// お正月のなかま（assets/newyear/<key>.png）。期間なし・いつでもむかえられる（12/13本人）
const NEWYEAR_ZOO = [
  { key: 'n_rabbit', label: 'はれぎうさぎ' },
  { key: 'n_dog', label: 'ししまいいぬ' },
  { key: 'n_fox', label: 'たこあげきつね' },
  { key: 'n_cat', label: 'こままわしねこ' },
  { key: 'n_bear', label: 'もちつきくま' },
  { key: 'n_penguin', label: 'はごいたぺんぎん' },
  { key: 'n_panda', label: 'かがみもちぱんだ' },
  { key: 'n_sheep', label: 'えとのひつじ' },
  { key: 'n_tanuki', label: 'だるまたぬき' },
  { key: 'n_frog', label: 'かどまつかえる' },
  { key: 'n_mouse', label: 'まねきねずみ' },
  { key: 'n_squirrel', label: 'ふくぶくろりす' },
  { key: 'n_bird', label: 'つるのことり' },
  { key: 'n_turtle', label: 'ちょうじゅかめ' },
  { key: 'n_owl', label: 'おとしだまふくろう' },
  { key: 'n_hedgehog', label: 'おせちはりねずみ' },
];
// お正月ドラゴンと、同じ衣装のトマトドラゴン（かがみもちは本人の希望）
const NEWYEAR_DRAGONS = [
  { key: 'nd_haregi', label: 'はれぎドラゴン' },
  { key: 'ntd_haregi', label: 'はれぎトマトドラゴン' },
  { key: 'nd_shishimai', label: 'ししまいドラゴン' },
  { key: 'ntd_shishimai', label: 'ししまいトマトドラゴン' },
  { key: 'nd_kagami', label: 'かがみもちドラゴン' },
  { key: 'ntd_kagami', label: 'かがみもちトマトドラゴン' },
  { key: 'nd_daruma', label: 'だるまドラゴン' },
  { key: 'nd_takara', label: 'たからぶねドラゴン' },
  { key: 'nd_tako', label: 'たつのたこドラゴン' },
];

// 季節の見た目。設定で「自動・いつもハロウィン・いつもクリスマス・いつもお正月・なし」から選ぶ
// mascot: その季節のマスコットの絵があるか（assets/<季節>/mascot-*.png）
// ※ christmas の mascot は、絵の自動生成（christmas-art/auto_xmas.py）が4枚そろったら true にする
const SEASONS = {
  halloween: { label: 'ハロウィン', period: '10/15〜10/31', mascot: true },
  christmas: { label: 'クリスマス', period: '12/1〜12/25', mascot: true },
  newyear: { label: 'お正月', period: '12/26〜1/15', mascot: true },
};
// 古いデータ（seasonOff だけ持っている）も読めるようにする
function seasonLook() {
  const m = state && state.meta;
  if (!m) return 'auto';
  if (m.seasonLook) return m.seasonLook;
  return m.seasonOff ? 'off' : 'auto';
}
function currentSeason() {
  const look = seasonLook();
  if (look === 'off') return null;
  if (SEASONS[look]) return look;
  const d = new Date();
  if (d.getMonth() === 9 && d.getDate() >= 15) return 'halloween';
  if (d.getMonth() === 11 && d.getDate() <= 25) return 'christmas';
  if ((d.getMonth() === 11 && d.getDate() >= 26) || (d.getMonth() === 0 && d.getDate() <= 15)) return 'newyear';
  return null;
}

// 飾りエリアに置けるもの（動物とドラゴン）をkeyから引く
function decoItem(key) {
  const r = ROBOT_ZOO.find(function (x) { return x.key === key; });
  if (r) return { key: key, label: r.label, src: 'assets/robot/' + key + '.png', cost: ZOO_COST, soon: robotSoon() };
  const rd = ROBOT_DRAGONS.find(function (x) { return x.key === key; });
  if (rd) return { key: key, label: rd.label, src: 'assets/robot/' + key + '.png', cost: DRAGON_COST, dragon: true, soon: robotSoon() };
  const m = MASCOT_ZOO.find(function (x) { return x.key === key; });
  if (m) return { key: key, label: m.label, src: m.src, cost: ZOO_COST };
  const n = NEWYEAR_ZOO.find(function (x) { return x.key === key; });
  if (n) return { key: key, label: n.label, src: 'assets/newyear/' + key + '.png', cost: ZOO_COST };
  const nd = NEWYEAR_DRAGONS.find(function (x) { return x.key === key; });
  if (nd) return { key: key, label: nd.label, src: 'assets/newyear/' + key + '.png', cost: DRAGON_COST, dragon: true };
  const c = CHRISTMAS_ZOO.find(function (x) { return x.key === key; });
  if (c) return { key: key, label: c.label, src: 'assets/christmas/' + key + '.png', cost: ZOO_COST };
  const cd = CHRISTMAS_DRAGONS.find(function (x) { return x.key === key; });
  if (cd) return { key: key, label: cd.label, src: 'assets/christmas/' + key + '.png', cost: DRAGON_COST, dragon: true };
  const h = HALLOWEEN_ZOO.find(function (x) { return x.key === key; });
  if (h) return { key: key, label: h.label, src: 'assets/halloween/' + key + '.png', cost: ZOO_COST };
  const hd = HALLOWEEN_DRAGONS.find(function (x) { return x.key === key; });
  if (hd) return { key: key, label: hd.label, src: 'assets/halloween/' + key + '.png', cost: DRAGON_COST, dragon: true };
  const a = ZOO_ANIMALS.find(function (x) { return x.key === key; });
  if (a) return { key: key, label: a.label, src: 'assets/zoo/' + key + '.png', cost: ZOO_COST };
  const t = TOMATO_ZOO.find(function (x) { return x.key === key; });
  if (t) return { key: key, label: t.label, src: 'assets/tomato-zoo/' + key + '.png', cost: TOMATO_ZOO_COST };
  const d = DRAGONS.find(function (x) { return x.key === key; });
  if (d) return { key: key, label: d.label + 'ドラゴン', src: 'assets/dragon/' + key + '.png', cost: DRAGON_COST, dragon: true };
  const v = VEGGIE_DRAGONS.find(function (x) { return x.key === key; });
  if (v) return { key: key, label: v.label + 'ドラゴン', src: 'assets/veggie/' + key + '.png', cost: DRAGON_COST, dragon: true };
  return null;
}

// かざり背景（assets/bg/<key>.png）。1枚目の「くさはら」は最初から持っている
const BG_COST = 15;
const BG_LIST = [
  { key: 'meadow', label: 'くさはら', free: true },
  { key: 'flower', label: 'はなばたけ' },
  { key: 'forest', label: 'もり' },
  { key: 'beach', label: 'うみべ' },
  { key: 'river', label: 'かわべ' },
  { key: 'hill', label: 'おかのうえ' },
  { key: 'garden', label: 'にわ' },
  { key: 'farm', label: 'はたけ' },
  { key: 'night', label: 'よぞら' },
  { key: 'sunset', label: 'ゆうやけ' },
  { key: 'rain', label: 'あめのひ' },
  { key: 'snow', label: 'ゆきのひ' },
  { key: 'sakura', label: 'さくら' },
  { key: 'autumn', label: 'こうよう' },
  { key: 'room', label: 'おへや' },
  // ハロウィンの期間に開くと無料でもらえる
  { key: 'halloween', label: 'ハロウィンのよる', free: true, season: 'halloween' },
  // クリスマスの見た目のときに開くと無料でもらえる（絵ができたら自動生成スクリプトがコメントを外す）
  { key: 'christmas', label: 'クリスマスのよる', free: true, season: 'christmas' },
  // お正月の見た目のときに開くと無料でもらえる
  { key: 'newyear', label: 'おしょうがつ', free: true, season: 'newyear' },
  { key: 'hatsumode', label: 'はつもうで' },
  { key: 'kotatsu', label: 'こたつのおへや' },
  // ロボットのなかまと同じ日（ROBOT_RELEASE）から手に入る。それまでは見るだけ
  { key: 'robot_day', label: 'ロボットのまち（ひる）', robot: true },
  { key: 'robot_night', label: 'ロボットのまち（よる）', robot: true },
];

// ToDoファームの発展段階（assets/farm/<key>.png）。needは累計完了数
const FARM_STAGES = [
  { key: 'balcony', label: 'ベランダ菜園', need: 0 },
  { key: 'garden', label: '貸農園', need: 6 },
  { key: 'field', label: '露地栽培', need: 14 },
  { key: 'rainshelter', label: '雨よけ栽培', need: 24 },
  { key: 'greenhouse', label: 'ビニールハウス', need: 36 },
  { key: 'multihouse', label: '連棟ハウス', need: 50 },
  { key: 'smart', label: 'スマート農業', need: 70 },
  { key: 'stand', label: '直売所オープン', need: 95 },
  { key: 'bighouse', label: '大型温室', need: 125 },
  { key: 'tourism', label: '観光農園', need: 160 },
  // ここから夢の農園（2026-10-25追加。1日4ほど進むペースで、1段階が2〜5週間）
  { key: 'castle', label: 'トマトのおしろ', need: 300 },
  { key: 'cloud', label: 'くものうえの農園', need: 360 },
  { key: 'balloon', label: 'ききゅうの農園', need: 430 },
  { key: 'sea', label: 'うみのそこの農園', need: 510 },
  { key: 'treehouse', label: 'ツリーハウス農園', need: 600 },
  { key: 'bigtomato', label: 'おおきなトマトのいえ', need: 700 },
  { key: 'rainbow', label: 'にじのはしの農園', need: 810 },
  { key: 'moon', label: 'つきの農園', need: 930 },
  { key: 'station', label: 'うちゅうステーション農園', need: 1060 },
  { key: 'planet', label: 'トマトのほし', need: 1200 },
];

// マスコット（トマトのキャラ・生成画像を背景透過に加工したもの）
const MASCOT_SRC = {
  normal: 'assets/mascot-normal.png',
  wave: 'assets/mascot-wave.png',
  cheer: 'assets/mascot-cheer.png',
  pig: 'assets/mascot-pig.png',
};

function mascotImg(pose) {
  const img = el('img');
  img.src = MASCOT_SRC[pose] || MASCOT_SRC.normal;
  // 季節の期間は仮装した姿に（ファイル名は同じで置き場だけ違う）
  const season = currentSeason();
  if (season && SEASONS[season].mascot) img.src = img.src.replace('assets/', 'assets/' + season + '/');
  img.alt = '';
  return img;
}

function mascotEl(extraClass, pose) {
  const m = el('span', 'mascot' + (extraClass ? ' ' + extraClass : ''));
  m.appendChild(mascotImg(pose));
  return m;
}

// お祝いの並び。トマトとぶたは固定で、手持ちの動物から最大3匹がランダムで加わる。
// seedを渡すと同じ日は同じ顔ぶれになる（開くたびに入れ替わるのを防ぐ）
function celebrationRow(seed) {
  const row = el('div', 'board-done-chars');
  const guests = pickGuests(seed, 3);
  const half = Math.ceil(guests.length / 2);

  guests.slice(0, half).forEach(function (g, i) {
    row.appendChild(guestEl(g, i));
  });
  row.appendChild(mascotEl('mascot-cheer', 'cheer'));
  row.appendChild(mascotEl('mascot-cheer-pig', 'pig'));
  guests.slice(half).forEach(function (g, i) {
    row.appendChild(guestEl(g, half + i));
  });
  return row;
}

function guestEl(item, i) {
  const span = el('span', 'mascot mascot-guest');
  // 少しずつ跳ねるタイミングをずらす
  span.style.animationDelay = (0.1 + i * 0.15) + 's';
  const img = el('img');
  img.src = item.src;
  img.alt = item.label;
  span.appendChild(img);
  return span;
}

function pickGuests(seed, max) {
  const owned = (state.zoo && state.zoo.owned) ? state.zoo.owned.slice() : [];
  if (owned.length === 0) return [];
  // seedから決まる並びで選ぶ（同じ日なら同じ結果）
  let h = 0;
  const s = String(seed || '');
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  const picked = [];
  const pool = owned.slice();
  const n = Math.min(max, pool.length);
  for (let i = 0; i < n; i++) {
    h = (h * 1103515245 + 12345) >>> 0;
    const idx = h % pool.length;
    const key = pool.splice(idx, 1)[0];
    const item = decoItem(key);
    if (item) picked.push(item);
  }
  return picked;
}

// ========== ユーティリティ ==========
const $ = (id) => document.getElementById(id);

function el(tag, className, text) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (text !== undefined) e.textContent = text;
  return e;
}

function fmtDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return y + '-' + m + '-' + day;
}

function todayStr() {
  return fmtDate(new Date());
}

function parseDate(s) {
  const parts = s.split('-').map(Number);
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

function addDays(dateStr, n) {
  const d = parseDate(dateStr);
  d.setDate(d.getDate() + n);
  return fmtDate(d);
}

// その日を含む週の月曜日
function mondayOf(dateStr) {
  const d = parseDate(dateStr);
  d.setDate(d.getDate() - (d.getDay() + 6) % 7);
  return fmtDate(d);
}

// offset週分ずらした週の7日分（月〜日）。0=今週、-1=先週
function weekDatesFor(offset) {
  const start = addDays(mondayOf(todayStr()), offset * 7);
  const out = [];
  for (let i = 0; i < 7; i++) out.push(addDays(start, i));
  return out;
}

function fmtMD(dateStr) {
  const d = parseDate(dateStr);
  return (d.getMonth() + 1) + '/' + d.getDate();
}

function jpDateLabel(d) {
  return (d.getMonth() + 1) + '月' + d.getDate() + '日（' + DAY_LABELS[d.getDay()] + '）';
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

// ========== データ ==========
function defaultState() {
  return {
    version: 1,
    routines: [],
    checks: {},
    todos: [],
    memos: {},   // 日付 → その日のメモ
    todoLog: {}, // 日付 → その日に完了したToDo数（統計用）
    // どうぶつ（獲得済みkeyと飾り位置）＋背景（獲得済みkeyと選択中）
    // paid: key → むかえたときの値段（12/16から記録。値段を変えても使ったポイントが変わらないように）
    zoo: { owned: [], pos: {}, bgOwned: ['meadow'], bg: 'meadow', paid: {} },
    // ケーキチャレンジ（初期課題入り。「編集」でいつでも変更可能）
    challenge: {
      tasks: [
        { id: 'c1', title: '会社に水筒を持っていき、帰ってからそれを洗う' },
        { id: 'c2', title: '髪の毛を乾かす' },
        { id: 'c3', title: 'ストレッチ' },
      ],
      checks: {},
      used: 0,
    },
    meta: { lastExport: null, farmDone: 0, seasonOff: false },
  };
}

function mergeState(data) {
  const merged = Object.assign(defaultState(), data);
  merged.meta = Object.assign(defaultState().meta, data.meta || {});
  merged.challenge = Object.assign(defaultState().challenge, data.challenge || {});
  merged.zoo = Object.assign(defaultState().zoo, data.zoo || {});
  return merged;
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return defaultState();
  try {
    const data = JSON.parse(raw);
    if (!data || data.version !== 1) throw new Error('unsupported version');
    return mergeState(data);
  } catch (e) {
    // 壊れたデータを黙って上書きしないよう退避してから初期化する
    localStorage.setItem(STORAGE_KEY + '-broken', raw);
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  if (typeof scheduleCloudSave === 'function') scheduleCloudSave();
}

let state = loadState();
let selectedDate = todayStr();
let lastToday = todayStr();
let editingId = null; // 編集中のルーティンID（nullなら新規追加）
let dlgColor = 'yellow';
let dlgDays = [];
let dlgIcon = null;

// ========== タブ切替 ==========
const VIEWS = ['board', 'farm', 'challenge', 'stats', 'settings'];

function showView(name) {
  VIEWS.forEach(function (v) {
    $('view-' + v).classList.toggle('hidden', v !== name);
  });
  document.querySelectorAll('.tab-btn').forEach(function (b) {
    b.classList.toggle('active', b.dataset.view === name);
  });
  if (name === 'board') renderBoard();
  if (name === 'farm') renderFarm();
  if (name === 'challenge') renderChallenge();
  if (name === 'stats') renderStats();
  if (name === 'settings') renderSettings();
}

// ルーティンアイコン（ライブラリ画像。旧データの絵文字はそのまま文字表示）
function routineIconEl(r, cls) {
  if (ICON_LIB[r.icon]) {
    const img = el('img', cls);
    img.src = 'assets/icons/' + r.icon + '.png';
    img.alt = ICON_LIB[r.icon];
    return img;
  }
  return el('span', cls, r.icon || '・');
}

// ========== ルーティンの動画 ==========
// 動画リンクつきのマスは「押す＝YouTubeを開く」「長押し＝チェックを付け外し」。
// 動画を開いたことは端末に控えておき、アプリに戻ってきたらチェックするか聞く。
// 再生中にAndroidがアプリを閉じても聞けるよう、メモリではなくlocalStorageに置く
const VIDEO_PENDING_KEY = 'routine-board-video';
const VIDEO_ASK_MS = 24 * 60 * 60 * 1000; // これより前に開いた動画のことは聞かない
const YOUTUBE_HOSTS = ['youtube.com', 'www.youtube.com', 'm.youtube.com', 'music.youtube.com', 'youtu.be'];

// YouTubeのリンクだけを受け付けて整える。共有でタイトルごと貼られた文からも取り出す。違えばnull
function youtubeUrl(text) {
  const s = String(text || '').trim();
  const found = s.match(/https?:\/\/[^\s"'<>「」（）]+/i);
  let u;
  try { u = new URL(found ? found[0] : 'https://' + s); } catch (e) { return null; }
  if (!YOUTUBE_HOSTS.includes(u.hostname) || u.pathname === '/') return null;
  u.protocol = 'https:';
  return u.href;
}

function openVideo(dateStr, r) {
  // もうチェック済みなら見返すだけなので、戻ってきても聞かない
  if (checksFor(dateStr).includes(r.id)) {
    localStorage.removeItem(VIDEO_PENDING_KEY);
  } else {
    localStorage.setItem(VIDEO_PENDING_KEY, JSON.stringify({ id: r.id, date: dateStr, at: Date.now() }));
  }
  window.open(youtubeUrl(r.link), '_blank', 'noopener');
}

// 聞く必要のある控えだけを返す（古い・消えたルーティン・チェック済みなら控えを捨てる）
function pendingVideo() {
  let p = null;
  try { p = JSON.parse(localStorage.getItem(VIDEO_PENDING_KEY)); } catch (e) {}
  if (!p) return null;
  const r = state.routines.find(function (x) { return x.id === p.id; });
  if (!r || Date.now() - p.at > VIDEO_ASK_MS || checksFor(p.date).includes(p.id)) {
    localStorage.removeItem(VIDEO_PENDING_KEY);
    return null;
  }
  return { id: p.id, date: p.date, title: r.title };
}

function askVideoCheck() {
  const p = pendingVideo();
  const d = $('video-dialog');
  if (!p) { if (d.open) d.close(); return; }
  $('video-dialog-name').textContent = '「' + p.title + '」' +
    (p.date === todayStr() ? '' : ' ' + jpDateLabel(parseDate(p.date)) + 'の分');
  if (!d.open) d.showModal();
}

$('video-yes').addEventListener('click', function () {
  const p = pendingVideo();
  if (p) toggleCheck(p.date, p.id);
  $('video-dialog').close();
});
$('video-no').addEventListener('click', function () { $('video-dialog').close(); });
// 「いいえ」でも端末の戻る操作でも、答えたものとして控えを消す
$('video-dialog').addEventListener('close', function () { localStorage.removeItem(VIDEO_PENDING_KEY); });

// マスの長押し。指が動いたらスクロールとみなしてやめる
const LONG_PRESS_MS = 500;
let pressTimer = null;
let longPressed = false; // 長押しのあとに続くclickで動画を開かないための印

function enableLongPress(cell, onLongPress) {
  let sx = 0, sy = 0;
  const cancel = function () { clearTimeout(pressTimer); };
  cell.addEventListener('pointerdown', function (e) {
    if (e.button !== 0) return;
    sx = e.clientX;
    sy = e.clientY;
    pressTimer = setTimeout(function () {
      longPressed = true;
      onLongPress();
    }, LONG_PRESS_MS);
  });
  cell.addEventListener('pointermove', function (e) {
    if (Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) > 10) cancel();
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (t) { cell.addEventListener(t, cancel); });
}

// 長押しで盤面を描き直すとマスが入れ替わるので、盤面全体で受ける
$('board-grid').addEventListener('pointerdown', function () {
  clearTimeout(pressTimer);
  longPressed = false;
}, true);
$('board-grid').addEventListener('click', function (e) {
  if (!longPressed) return;
  longPressed = false;
  e.stopPropagation();
}, true);
$('board-grid').addEventListener('contextmenu', function (e) {
  if (e.target.closest('.has-video')) e.preventDefault();
});

// ========== 盤面 ==========
function routinesForDate(dateStr) {
  const wd = parseDate(dateStr).getDay();
  return state.routines.filter(function (r) { return r.days.includes(wd); });
}

function checksFor(dateStr) {
  return state.checks[dateStr] || [];
}

function toggleCheck(dateStr, id) {
  const list = checksFor(dateStr).slice();
  const i = list.indexOf(id);
  if (i >= 0) list.splice(i, 1); else list.push(id);
  if (list.length) state.checks[dateStr] = list; else delete state.checks[dateStr];
  saveState();
  renderGrid();
}

function renderDateStrip() {
  const strip = $('date-strip');
  strip.textContent = '';
  const today = parseDate(todayStr());
  for (let i = DATE_STRIP_DAYS - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const ds = fmtDate(d);
    const btn = el('button', 'date-item');
    if (ds === selectedDate) btn.classList.add('selected');
    if (i === 0) btn.classList.add('today');
    btn.appendChild(el('span', 'dow', i === 0 ? 'きょう' : DAY_LABELS[d.getDay()]));
    btn.appendChild(el('span', 'num', String(d.getDate())));
    btn.addEventListener('click', function () {
      selectedDate = ds;
      renderBoard();
    });
    strip.appendChild(btn);
  }
  // 選択日をストリップ中央へ（scrollIntoViewはページ全体まで動かすことがあるため使わない）
  const sel = strip.querySelector('.selected');
  if (sel) strip.scrollLeft = sel.offsetLeft - (strip.clientWidth - sel.offsetWidth) / 2;
}

function renderGrid() {
  const grid = $('board-grid');
  grid.textContent = '';
  const routines = routinesForDate(selectedDate);
  const checked = checksFor(selectedDate);
  const doneCount = routines.filter(function (r) { return checked.includes(r.id); }).length;

  const counter = $('board-counter');
  counter.textContent = '✓ ' + doneCount + ' / ' + routines.length;
  counter.classList.toggle('done', routines.length > 0 && doneCount === routines.length);

  $('board-date-label').textContent = jpDateLabel(parseDate(selectedDate));
  $('board-empty').classList.toggle('hidden', state.routines.length > 0);

  if (state.routines.length > 0 && routines.length === 0) {
    grid.appendChild(el('p', 'empty-note grid-note', 'この曜日のルーティンはありません'));
  }

  routines.forEach(function (r) {
    const cell = el('button', 'cell');
    cell.style.background = COLOR_VALUES[r.color] || COLOR_VALUES.white;
    if (checked.includes(r.id)) cell.classList.add('checked');
    if (r.time) cell.appendChild(el('span', 'time', r.time));
    cell.appendChild(routineIconEl(r, 'icon'));
    cell.appendChild(el('span', 'title', r.title));
    cell.appendChild(el('span', 'check', '✓'));
    if (youtubeUrl(r.link)) {
      const date = selectedDate;
      cell.classList.add('has-video');
      cell.appendChild(el('span', 'play'));
      cell.addEventListener('click', function () { openVideo(date, r); });
      enableLongPress(cell, function () { toggleCheck(date, r.id); });
    } else {
      cell.addEventListener('click', function () { toggleCheck(selectedDate, r.id); });
    }
    grid.appendChild(cell);
  });

  // 次にやるマス（最初の未チェック）にトマトを乗せる
  const next = routines.findIndex(function (r) { return !checked.includes(r.id); });
  if (next >= 0) {
    grid.children[next].appendChild(mascotEl('mascot-turn', 'wave'));
  }

  // 全マス達成のお祝い
  if (routines.length > 0 && doneCount === routines.length) {
    const box = el('div', 'board-done grid-note');
    box.appendChild(celebrationRow('board-' + selectedDate));
    box.appendChild(el('p', undefined, 'ぜんぶ達成！'));
    grid.appendChild(box);
  }
}

function renderBoard() {
  renderDateStrip();
  renderGrid();
  renderMemoBox();
  renderDeco();
}

// ========== どうぶつ（ポイント・飾りエリア・ずかん） ==========
function zooEarnedPoints() {
  let n = 0;
  Object.keys(state.checks).forEach(function (ds) { n += state.checks[ds].length; });
  return n;
}

function zooAvailablePoints() {
  // 持っているもの（動物・ドラゴン）の値段を合算して引く。むかえたときの値段の記録があればそれを使う
  let spent = 0;
  const paid = state.zoo.paid || {};
  state.zoo.owned.forEach(function (k) {
    const item = decoItem(k);
    if (!item) return;
    if (typeof paid[k] === 'number') spent += paid[k];
    else if (item.dragon) spent += DRAGON_COST_BEFORE;
    else spent += item.cost;
  });
  // 無料の1枚目を除いた背景の購入分も差し引く
  const paidBg = (state.zoo.bgOwned || []).filter(function (k) {
    const bg = BG_LIST.find(function (b) { return b.key === k; });
    return bg && !bg.free;
  }).length;
  return Math.max(0, zooEarnedPoints() - spent - paidBg * BG_COST);
}

// ===== 飾りエリアのページ =====
// 仲間ごとの位置 pos[key] = { x, y, page }。page が無い古いデータは1ページ目。
// 背景は1ページ目が state.zoo.bg、2ページ目以降は state.zoo.pageBg[i]
const DECO_MAX_PAGES = 6;
let decoPage = 0; // 表示中のページ

function zooRandomPos(page) {
  return { x: 10 + Math.random() * 80, y: 20 + Math.random() * 60, page: page || 0 };
}

function decoPageOf(key) {
  const p = state.zoo.pos[key];
  return (p && p.page) ? p.page : 0;
}

function decoPageCount() {
  let n = 1;
  state.zoo.owned.forEach(function (k) {
    if (decoItem(k)) n = Math.max(n, decoPageOf(k) + 1);
  });
  return n;
}

function decoPageBg(i) {
  if (i === 0) return state.zoo.bg;
  return (state.zoo.pageBg && state.zoo.pageBg[i]) || state.zoo.bg;
}

function setDecoPageBg(i, key) {
  if (i === 0) { state.zoo.bg = key; return; }
  if (!state.zoo.pageBg) state.zoo.pageBg = {};
  state.zoo.pageBg[i] = key;
}

// 仲間がいなくなったページを詰める（背景もいっしょに詰める）
function compactDecoPages() {
  const n = decoPageCount();
  const used = [];
  for (let i = 0; i < n; i++) {
    const has = state.zoo.owned.some(function (k) { return decoItem(k) && decoPageOf(k) === i; });
    if (i === 0 || has) used.push(i);
  }
  const map = {};
  used.forEach(function (oldIdx, newIdx) { map[oldIdx] = newIdx; });
  const newBg = {};
  used.forEach(function (oldIdx, newIdx) { if (newIdx > 0) newBg[newIdx] = decoPageBg(oldIdx); });
  state.zoo.owned.forEach(function (k) {
    const p = state.zoo.pos[k];
    if (p && p.page) p.page = map[p.page] || 0;
  });
  state.zoo.pageBg = newBg;
  return map;
}

function renderDeco() {
  $('zoo-pts').textContent = 'ルーティンポイント ' + zooAvailablePoints() + ' pt';
  const area = $('deco-area');
  const hasBg = (state.zoo.bgOwned || []).length > 1 || state.zoo.owned.length > 0;
  area.classList.toggle('hidden', !hasBg);
  const pages = decoPageCount();
  decoPage = Math.max(0, Math.min(decoPage, pages - 1));
  const bg = decoPageBg(decoPage);
  area.style.backgroundImage = bg ? "url('assets/bg/" + bg + ".png')" : '';
  area.textContent = '';
  let dirty = false;
  state.zoo.owned.forEach(function (key) {
    const item = decoItem(key);
    if (!item) return;
    if (!state.zoo.pos[key]) {
      state.zoo.pos[key] = zooRandomPos(0);
      dirty = true;
    }
    if (decoPageOf(key) !== decoPage) return;
    const p = state.zoo.pos[key];
    const elm = el('span', 'deco-animal');
    const img = el('img');
    img.src = item.src;
    img.alt = item.label;
    img.draggable = false;
    elm.appendChild(img);
    elm.style.left = p.x + '%';
    elm.style.top = p.y + '%';
    enableDecoDrag(elm, key);
    area.appendChild(elm);
  });

  // ページが2つ以上あるときだけ、矢印とページ番号を出す
  if (pages > 1) {
    const prev = el('button', 'farm-nav farm-nav-l deco-nav', '‹');
    prev.type = 'button';
    prev.disabled = decoPage <= 0;
    prev.addEventListener('click', function () { decoPage--; renderDeco(); });
    const next = el('button', 'farm-nav farm-nav-r deco-nav', '›');
    next.type = 'button';
    next.disabled = decoPage >= pages - 1;
    next.addEventListener('click', function () { decoPage++; renderDeco(); });
    area.appendChild(prev);
    area.appendChild(next);
    area.appendChild(el('span', 'deco-page-no', (decoPage + 1) + ' / ' + pages));
  }
  if (dirty) saveState();
}

// 何もないところを左右にスワイプしてもページを移れる
(function () {
  const area = $('deco-area');
  let sx = null, sy = 0;
  area.addEventListener('pointerdown', function (e) {
    sx = (e.target === area) ? e.clientX : null;
    sy = e.clientY;
  });
  area.addEventListener('pointerup', function (e) {
    if (sx === null) return;
    const dx = e.clientX - sx, dy = Math.abs(e.clientY - sy);
    sx = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) < dy * 1.5) return;
    const pages = decoPageCount();
    const to = decoPage + (dx < 0 ? 1 : -1);
    if (to < 0 || to >= pages) return;
    decoPage = to;
    renderDeco();
  });
})();

// 仲間をタップしたら、置くページを選ぶ
function openDecoMove(key) {
  const item = decoItem(key);
  const pages = decoPageCount();
  const cur = decoPageOf(key);
  $('deco-move-title').textContent = '「' + item.label + '」をどのページに置きますか？';
  const box = $('deco-move-pages');
  box.textContent = '';
  const choices = [];
  for (let i = 0; i < pages; i++) choices.push(i);
  if (pages < DECO_MAX_PAGES) choices.push(pages); // 新しいページ
  choices.forEach(function (i) {
    const label = (i === pages) ? '新しいページ' : (i + 1) + 'ページ' + (i === cur ? '（いまここ）' : '');
    const b = el('button', 'btn' + (i === cur ? '' : ' btn-primary'), label);
    b.type = 'button';
    b.disabled = i === cur;
    b.addEventListener('click', function () {
      if (i === pages) setDecoPageBg(i, decoPageBg(cur));
      state.zoo.pos[key] = zooRandomPos(i);
      const map = compactDecoPages();
      decoPage = map[i] !== undefined ? map[i] : 0;
      saveState();
      $('deco-move-dialog').close();
      renderDeco();
    });
    box.appendChild(b);
  });
  $('deco-move-dialog').showModal();
}

$('deco-move-cancel').addEventListener('click', function () { $('deco-move-dialog').close(); });

// キャラを大きく見る。from: 'zukan'（ずかんから）/ 'deco'（飾りエリアから）
let zoomAction = null;
function openZoom(key, from) {
  const item = decoItem(key);
  if (!item) return;
  const owned = state.zoo.owned.includes(key);
  $('zoom-img').classList.remove('bg');
  $('zoom-img').src = item.src;
  $('zoom-img').alt = item.label;
  $('zoom-name').textContent = item.label;
  const act = $('zoom-action');
  act.hidden = true;
  act.disabled = false;
  zoomAction = null;
  if (item.soon) {
    $('zoom-info').textContent = 'Coming soon...　' + robotReleaseText() + ' から ' + item.cost + 'pt でむかえられます';
  } else if (from === 'deco') {
    $('zoom-info').textContent = (decoPageOf(key) + 1) + 'ページにいます';
    act.textContent = 'ページを移す';
    act.hidden = false;
    zoomAction = function () { $('zoom-dialog').close(); openDecoMove(key); };
  } else if (owned) {
    $('zoom-info').textContent = 'なかまになっています';
  } else {
    const pts = zooAvailablePoints();
    act.textContent = 'むかえる（' + item.cost + 'pt）';
    act.hidden = false;
    if (pts < item.cost) {
      $('zoom-info').textContent = 'あと ' + (item.cost - pts) + 'pt でむかえられます（いま ' + pts + 'pt）';
      act.disabled = true;
    } else {
      $('zoom-info').textContent = item.cost + 'pt でむかえられます（いま ' + pts + 'pt）';
      zoomAction = function () {
        state.zoo.owned.push(key);
        state.zoo.paid = state.zoo.paid || {};
        state.zoo.paid[key] = item.cost;
        state.zoo.pos[key] = zooRandomPos(decoPage);
        saveState();
        $('zoom-dialog').close();
        renderZoo();
        renderDeco();
      };
    }
  }
  $('zoom-dialog').showModal();
}

// 背景を大きく見る（はいけいずかんから）
function openBgZoom(b) {
  const has = (state.zoo.bgOwned || []).includes(b.key);
  const pts = zooAvailablePoints();
  const act = $('zoom-action');
  $('zoom-img').classList.add('bg');
  $('zoom-img').src = 'assets/bg/' + b.key + '.png';
  $('zoom-img').alt = b.label;
  $('zoom-name').textContent = b.label;
  act.hidden = true;
  act.disabled = false;
  zoomAction = null;
  const wear = function () {
    setDecoPageBg(decoPage, b.key);
    saveState();
    $('zoom-dialog').close();
    renderZoo();
    renderDeco();
  };
  if (has && decoPageBg(decoPage) === b.key) {
    $('zoom-info').textContent = 'いま飾っています';
  } else if (has) {
    $('zoom-info').textContent = decoPageCount() > 1 ? (decoPage + 1) + 'ページ目の背景が変わります' : '持っています';
    act.textContent = '着せかえる';
    act.hidden = false;
    zoomAction = wear;
  } else if (b.robot && robotSoon()) {
    $('zoom-info').textContent = 'Coming soon...　' + robotReleaseText() + ' から ' + BG_COST + 'pt で手に入ります';
  } else if (b.season) {
    const s = SEASONS[b.season];
    $('zoom-info').textContent = s.label + 'の時期（' + s.period + '）にアプリを開くか、設定の「季節のかざり」で' + s.label + 'を選ぶともらえます';
  } else {
    act.textContent = '手に入れる（' + BG_COST + 'pt）';
    act.hidden = false;
    if (pts < BG_COST) {
      $('zoom-info').textContent = 'あと ' + (BG_COST - pts) + 'pt で手に入ります（いま ' + pts + 'pt）';
      act.disabled = true;
    } else {
      $('zoom-info').textContent = BG_COST + 'pt で手に入ります（いま ' + pts + 'pt）';
      zoomAction = function () { state.zoo.bgOwned.push(b.key); wear(); };
    }
  }
  $('zoom-dialog').showModal();
}
$('zoom-action').addEventListener('click', function () { if (zoomAction) zoomAction(); });
$('zoom-close').addEventListener('click', function () { $('zoom-dialog').close(); });
// 絵の外（暗いところ）を押しても閉じる
$('zoom-dialog').addEventListener('click', function (e) { if (e.target === $('zoom-dialog')) $('zoom-dialog').close(); });

// 指でドラッグして好きな位置へ（位置は%で保存）。動かさずに離したらタップ扱い
function enableDecoDrag(elm, key) {
  elm.addEventListener('pointerdown', function (e) {
    e.preventDefault();
    elm.setPointerCapture(e.pointerId);
    const rect = $('deco-area').getBoundingClientRect();
    const sx = e.clientX, sy = e.clientY;
    let moved = false;
    const move = function (ev) {
      if (!moved && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 6) return;
      moved = true;
      const x = Math.max(7, Math.min(93, (ev.clientX - rect.left) / rect.width * 100));
      const y = Math.max(15, Math.min(85, (ev.clientY - rect.top) / rect.height * 100));
      elm.style.left = x + '%';
      elm.style.top = y + '%';
      state.zoo.pos[key] = { x: x, y: y, page: decoPageOf(key) };
    };
    const up = function () {
      elm.removeEventListener('pointermove', move);
      elm.removeEventListener('pointerup', up);
      elm.removeEventListener('pointercancel', up);
      if (moved) saveState();
      else openZoom(key, 'deco');
    };
    elm.addEventListener('pointermove', move);
    elm.addEventListener('pointerup', up);
    elm.addEventListener('pointercancel', up);
  });
}

let zooTab = 'animal';

function renderZoo() {
  $('zoo-tab-animal').classList.toggle('active', zooTab === 'animal');
  $('zoo-tab-dragon').classList.toggle('active', zooTab === 'dragon');
  $('zoo-tab-bg').classList.toggle('active', zooTab === 'bg');
  // いまの季節のシリーズは先頭。それ以外は、ふだんの仲間のあとにお正月→クリスマス→ハロウィン
  const season = currentSeason();
  function withSeason(base, hw, xm, ny) {
    const sets = { newyear: ny, christmas: xm, halloween: hw };
    let list = sets[season] ? sets[season].concat(base) : base;
    ['newyear', 'christmas', 'halloween'].forEach(function (k) { if (k !== season) list = list.concat(sets[k]); });
    return list;
  }
  if (zooTab === 'animal') {
    renderZooCollection(withSeason(ROBOT_ZOO.concat(ZOO_ANIMALS, TOMATO_ZOO, MASCOT_ZOO), HALLOWEEN_ZOO, CHRISTMAS_ZOO, NEWYEAR_ZOO), 'どうぶつ');
  } else if (zooTab === 'dragon') {
    renderZooCollection(withSeason(ROBOT_DRAGONS.concat(DRAGONS, VEGGIE_DRAGONS), HALLOWEEN_DRAGONS, CHRISTMAS_DRAGONS, NEWYEAR_DRAGONS), 'ドラゴン');
  }
  else renderZooBackgrounds();
}

// 動物とドラゴンは同じ作り（値段と絵の置き場だけ違う）
function renderZooCollection(list, kindLabel) {
  const pts = zooAvailablePoints();
  const ownedCount = list.filter(function (x) { return state.zoo.owned.includes(x.key); }).length;
  const ready = list.filter(function (x) { return !decoItem(x.key).soon; });
  // シリーズごとに値段が違うので、幅がある場合は範囲で示す
  const costs = ready.map(function (x) { return decoItem(x.key).cost; });
  const lo = Math.min.apply(null, costs);
  const hi = Math.max.apply(null, costs);
  const costText = (lo === hi) ? (lo + 'pt') : (lo + '〜' + hi + 'pt');
  $('zoo-status').textContent =
    'ポイント ' + pts + ' pt ・ なかま ' + ownedCount + ' / ' + ready.length +
    '\nルーティン1つ達成で1pt。' + costText + 'で好きな' + kindLabel + 'をタップしてむかえられます。';
  const grid = $('zoo-grid');
  grid.className = 'zoo-grid';
  grid.textContent = '';
  list.forEach(function (x) {
    const item = decoItem(x.key);
    const owned = state.zoo.owned.includes(x.key);
    const cell = el('button', 'zoo-cell' + (owned ? ' owned' : ''));
    cell.type = 'button';
    cell.title = item.label;
    const img = el('img');
    img.src = item.src;
    img.alt = item.label;
    cell.appendChild(img);
    // もうすぐ登場：絵は見せて、いつからかを下に出す
    if (item.soon) {
      cell.classList.add('soon');
      cell.dataset.from = robotReleaseText() + 'から';
    }
    // 押したら大きく見せる。持っていなければ、その画面からむかえられる
    cell.addEventListener('click', function () { openZoom(x.key, 'zukan'); });
    grid.appendChild(cell);
  });
}

function renderZooBackgrounds() {
  const pts = zooAvailablePoints();
  const owned = state.zoo.bgOwned || [];
  $('zoo-status').textContent =
    'ポイント ' + pts + ' pt ・ はいけい ' + owned.length + ' / ' + BG_LIST.filter(function (b) { return !(b.robot && robotSoon()); }).length +
    '\n' + BG_COST + 'ptで手に入ります。タップで大きく見て、持っている背景は着せかえできます' +
    (decoPageCount() > 1 ? '（いま見ている' + (decoPage + 1) + 'ページ目の背景が変わります）。' : '。');
  const grid = $('zoo-grid');
  grid.className = 'zoo-grid bg-grid';
  grid.textContent = '';
  BG_LIST.forEach(function (b) {
    const has = owned.includes(b.key);
    const using = decoPageBg(decoPage) === b.key;
    const cell = el('button', 'bg-cell' + (has ? ' owned' : '') + (using ? ' using' : ''));
    cell.type = 'button';
    const img = el('img');
    img.src = 'assets/bg/' + b.key + '.png';
    img.alt = b.label;
    cell.appendChild(img);
    const soon = b.robot && robotSoon() && !has;
    if (soon) {
      cell.classList.add('soon');
      cell.dataset.from = robotReleaseText() + 'から';
    }
    cell.appendChild(el('span', 'bg-label', b.label));
    // 押したら大きく見せる。着せかえも、手に入れるのも、その画面から
    cell.addEventListener('click', function () { openBgZoom(b); });
    grid.appendChild(cell);
  });
}

$('zoo-tab-animal').addEventListener('click', function () { zooTab = 'animal'; renderZoo(); });
$('zoo-tab-dragon').addEventListener('click', function () { zooTab = 'dragon'; renderZoo(); });
$('zoo-tab-bg').addEventListener('click', function () { zooTab = 'bg'; renderZoo(); });

$('zoo-open').addEventListener('click', function () {
  renderZoo();
  $('zoo-dialog').showModal();
});
$('zoo-close').addEventListener('click', function () {
  $('zoo-dialog').close();
  renderDeco();
});

// ========== 1日メモ ==========
function renderMemoBox() {
  const m = state.memos[selectedDate];
  $('memo-box').classList.toggle('empty', !m);
  $('memo-text').textContent = m || 'タップしてこの日のメモを書く';
}

$('memo-box').addEventListener('click', function () {
  $('memo-dialog-title').textContent = jpDateLabel(parseDate(selectedDate)) + ' のメモ';
  $('memo-input').value = state.memos[selectedDate] || '';
  $('memo-dialog').showModal();
});
$('memo-cancel').addEventListener('click', function () { $('memo-dialog').close(); });
$('memo-delete').addEventListener('click', function () {
  delete state.memos[selectedDate];
  saveState();
  $('memo-dialog').close();
  renderMemoBox();
});
$('memo-form').addEventListener('submit', function (e) {
  e.preventDefault();
  const text = $('memo-input').value.trim();
  if (text) state.memos[selectedDate] = text; else delete state.memos[selectedDate];
  saveState();
  $('memo-dialog').close();
  renderMemoBox();
});

// ========== ToDoファーム ==========
// ToDo完了の累計（meta.farmDone）＋ルーティンチェックの累計で畑が発展していく
let lastFarmStage = null;
let farmViewIdx = 0;      // 今表示している段階（過去へさかのぼれる。未来は見れない）
let prevFarmCurIdx = null; // 直前の到達段階（新しい段階に進んだ判定用）

function farmProgress() {
  return state.meta.farmDone + zooEarnedPoints();
}

function renderFarm() {
  const pts = farmProgress();
  let cur = FARM_STAGES[0];
  let curIdx = 0;
  let next = null;
  for (let i = 0; i < FARM_STAGES.length; i++) {
    if (pts >= FARM_STAGES[i].need) {
      cur = FARM_STAGES[i];
      curIdx = i;
    } else {
      next = FARM_STAGES[i];
      break;
    }
  }

  // 初回表示、または新しい段階に到達した瞬間は最新の姿を表示。それ以外は見ていた位置を保つ
  if (prevFarmCurIdx === null || curIdx > prevFarmCurIdx) farmViewIdx = curIdx;
  farmViewIdx = Math.max(0, Math.min(farmViewIdx, curIdx));
  prevFarmCurIdx = curIdx;

  const viewStage = FARM_STAGES[farmViewIdx];

  // ぶたさんは露地栽培（3段階目）から畑の住人になる。過去にさかのぼるとまだいない
  $('farm-pig').classList.toggle('hidden', farmViewIdx < 2);

  const img = $('farm-stage-img');
  img.src = 'assets/farm/' + viewStage.key + '.png';
  img.alt = viewStage.label;
  // 表示する姿が切り替わった瞬間だけ演出
  if (lastFarmStage && lastFarmStage !== viewStage.key) {
    img.classList.remove('farm-pop');
    void img.offsetWidth;
    img.classList.add('farm-pop');
  }
  lastFarmStage = viewStage.key;

  $('farm-stage-name').textContent = viewStage.label;
  $('farm-prev').disabled = farmViewIdx <= 0;
  $('farm-next').disabled = farmViewIdx >= curIdx;

  let ratio = 1;
  let status;
  if (next) {
    ratio = (pts - cur.need) / (next.need - cur.need);
    status = 'つぎの「' + next.label + '」まで あと ' + (next.need - pts) + '（累計 ' + pts + '）\nルーティンのチェックとToDoの完了で育ちます';
  } else {
    status = cur.label + 'まで到達！（累計 ' + pts + '）';
  }
  $('farm-bar').style.width = Math.round(ratio * 100) + '%';
  $('farm-status').textContent = status;

  const steps = $('farm-steps');
  steps.textContent = '';
  FARM_STAGES.forEach(function (s, i) {
    const reached = pts >= s.need;
    const dot = el('span', 'farm-step' + (reached ? ' reached' : '') + (i === farmViewIdx ? ' viewing' : ''));
    if (reached) {
      dot.addEventListener('click', function () { farmViewIdx = i; renderFarm(); });
    }
    steps.appendChild(dot);
  });

  const list = $('todo-list');
  list.textContent = '';
  state.todos.forEach(function (t) {
    const li = el('li', 'todo-item' + (t.done ? ' done' : ''));
    const label = el('label');
    const cb = el('input');
    cb.type = 'checkbox';
    cb.checked = t.done;
    cb.addEventListener('change', function () {
      t.done = cb.checked;
      state.meta.farmDone = Math.max(0, state.meta.farmDone + (cb.checked ? 1 : -1));
      const day = todayStr();
      if (cb.checked) {
        state.todoLog[day] = (state.todoLog[day] || 0) + 1;
      } else {
        state.todoLog[day] = Math.max(0, (state.todoLog[day] || 0) - 1);
        if (!state.todoLog[day]) delete state.todoLog[day];
      }
      saveState();
      renderFarm();
    });
    label.appendChild(cb);
    label.appendChild(el('span', 'todo-title', t.title));
    const del = el('button', 'todo-del', '✕');
    del.addEventListener('click', function () {
      state.todos = state.todos.filter(function (x) { return x.id !== t.id; });
      saveState();
      renderFarm();
    });
    li.appendChild(label);
    li.appendChild(del);
    list.appendChild(li);
  });
}

$('farm-prev').addEventListener('click', function () {
  if (farmViewIdx <= 0) return;
  farmViewIdx--;
  renderFarm();
});
$('farm-next').addEventListener('click', function () {
  if (farmViewIdx >= prevFarmCurIdx) return;
  farmViewIdx++;
  renderFarm();
});

// 左右スワイプでも過去の姿をめくれるように（縦スクロールと区別するため終了時の移動量で判定）
(function setupFarmSwipe() {
  const scene = $('farm-scene');
  let sx = 0, sy = 0, tracking = false;
  scene.addEventListener('pointerdown', function (e) {
    sx = e.clientX; sy = e.clientY; tracking = true;
  });
  scene.addEventListener('pointerup', function (e) {
    if (!tracking) return;
    tracking = false;
    const dx = e.clientX - sx;
    const dy = e.clientY - sy;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) $('farm-next').click(); else $('farm-prev').click();
    }
  });
  scene.addEventListener('pointercancel', function () { tracking = false; });
})();

$('todo-form').addEventListener('submit', function (e) {
  e.preventDefault();
  const input = $('todo-input');
  const title = input.value.trim();
  if (!title) return;
  state.todos.push({ id: uid(), title: title, done: false, createdAt: todayStr() });
  input.value = '';
  saveState();
  renderFarm();
});

$('todo-clear').addEventListener('click', function () {
  const done = state.todos.filter(function (t) { return t.done; }).length;
  if (!done) { alert('完了済みのToDoはありません'); return; }
  if (!confirm('完了済みの ' + done + ' 件を削除します。よろしいですか？（畑の発展は減りません）')) return;
  state.todos = state.todos.filter(function (t) { return !t.done; });
  saveState();
  renderFarm();
});

// ========== 統計 ==========
let statsTab = 'routine';
let statsWeekOffset = 0;  // 0=今週、-1=先週…
let statsMonthOffset = 0; // 0=今月

function dayAchieve(ds) {
  const rs = routinesForDate(ds);
  const checked = checksFor(ds);
  return {
    scheduled: rs.length,
    done: rs.filter(function (r) { return checked.includes(r.id); }).length,
  };
}

// 週の達成集計（当日までの分だけ数える）
function weekAchieve(dates) {
  const today = todayStr();
  let scheduled = 0;
  let done = 0;
  dates.forEach(function (ds) {
    if (ds > today) return;
    const s = dayAchieve(ds);
    scheduled += s.scheduled;
    done += s.done;
  });
  return { scheduled: scheduled, done: done, pct: scheduled ? Math.round(done / scheduled * 100) : null };
}

function renderStats() {
  $('stats-tab-routine').classList.toggle('active', statsTab === 'routine');
  $('stats-tab-todo').classList.toggle('active', statsTab === 'todo');
  $('stats-routine').classList.toggle('hidden', statsTab !== 'routine');
  $('stats-todo').classList.toggle('hidden', statsTab !== 'todo');
  if (statsTab === 'routine') {
    renderWeekCard();
    renderRoutineBreakdown();
    renderMonthCard();
  } else {
    renderTodoStats();
  }
}

function renderWeekCard() {
  const dates = weekDatesFor(statsWeekOffset);
  const prevDates = weekDatesFor(statsWeekOffset - 1);
  $('week-label').textContent = fmtMD(dates[0]) + '〜' + fmtMD(dates[6]);
  $('week-next').disabled = statsWeekOffset >= 0;

  const cur = weekAchieve(dates);
  const prev = weekAchieve(prevDates);

  const big = $('week-big');
  big.textContent = '';
  if (cur.scheduled) {
    big.appendChild(document.createTextNode(cur.done + ' '));
    big.appendChild(el('span', 'stats-big-sub', '/ ' + cur.scheduled + ' 回達成'));
  } else {
    big.appendChild(el('span', 'stats-big-sub', 'この週の記録はありません'));
  }

  $('tube-prev-pct').textContent = prev.pct === null ? '—' : prev.pct + '%';
  $('tube-cur-pct').textContent = cur.pct === null ? '—' : cur.pct + '%';
  $('tube-prev').style.height = (prev.pct || 0) + '%';
  $('tube-cur').style.height = (cur.pct || 0) + '%';

  const memoCount = dates.filter(function (ds) { return state.memos[ds]; }).length;
  $('week-memo-count').textContent = 'この週のメモ ' + memoCount + ' 件';
}

function renderRoutineBreakdown() {
  const dates = weekDatesFor(statsWeekOffset);
  const today = todayStr();

  const head = $('sr-days-head');
  head.textContent = '';
  [1, 2, 3, 4, 5, 6, 0].forEach(function (d) { head.appendChild(el('span', undefined, DAY_LABELS[d])); });

  const list = $('stats-routine-list');
  list.textContent = '';
  if (state.routines.length === 0) {
    list.appendChild(el('li', 'stats-note', 'ルーティンがまだありません'));
    return;
  }
  state.routines.forEach(function (r) {
    const li = el('li', 'sr-item');
    li.appendChild(routineIconEl(r, 'sr-icon'));
    li.appendChild(el('span', 'sr-name', r.title));
    const dots = el('span', 'sr-dots');
    dates.forEach(function (ds) {
      const wd = parseDate(ds).getDay();
      let cls;
      if (!r.days.includes(wd)) cls = 'off';
      else if (ds > today) cls = 'future';
      else cls = checksFor(ds).includes(r.id) ? 'done' : 'miss';
      dots.appendChild(el('span', 'rdot ' + cls));
    });
    li.appendChild(dots);
    list.appendChild(li);
  });
}

function renderMonthCard() {
  const t = parseDate(todayStr());
  const base = new Date(t.getFullYear(), t.getMonth() + statsMonthOffset, 1);
  const y = base.getFullYear();
  const mo = base.getMonth();
  $('month-label').textContent = y + '年' + (mo + 1) + '月';
  $('month-next').disabled = statsMonthOffset >= 0;

  const grid = $('month-grid');
  grid.textContent = '';
  [1, 2, 3, 4, 5, 6, 0].forEach(function (d) { grid.appendChild(el('span', 'mhead', DAY_LABELS[d])); });

  const startPad = (base.getDay() + 6) % 7;
  for (let i = 0; i < startPad; i++) grid.appendChild(el('span'));

  const today = todayStr();
  const daysInMonth = new Date(y, mo + 1, 0).getDate();
  for (let day = 1; day <= daysInMonth; day++) {
    const ds = fmtDate(new Date(y, mo, day));
    let cls = 'plain';
    if (ds <= today) {
      const s = dayAchieve(ds);
      if (s.scheduled === 0) cls = 'plain';
      else if (s.done === s.scheduled) cls = 'full';
      else if (s.done > 0) cls = 'partial';
      else cls = 'none';
    }
    grid.appendChild(el('span', 'mday ' + cls, String(day)));
  }
}

function renderTodoStats() {
  const weeks = [];
  for (let o = -7; o <= 0; o++) {
    const ds = weekDatesFor(o);
    let n = 0;
    ds.forEach(function (d) { n += state.todoLog[d] || 0; });
    weeks.push({ label: fmtMD(ds[0]), n: n });
  }
  $('todo-week-cur').textContent = String(weeks[7].n);
  $('todo-week-prev').textContent = String(weeks[6].n);
  $('todo-total').textContent = String(state.meta.farmDone);

  const bars = $('todo-bars');
  bars.textContent = '';
  let max = 1;
  weeks.forEach(function (w) { if (w.n > max) max = w.n; });
  weeks.forEach(function (w) {
    const item = el('span', 'tbar');
    item.appendChild(el('span', 'tbar-val', w.n > 0 ? String(w.n) : ''));
    const fill = el('span', 'tbar-fill' + (w.n === 0 ? ' zero' : ''));
    fill.style.height = w.n > 0 ? Math.round(6 + (w.n / max) * 84) + 'px' : '3px';
    item.appendChild(fill);
    item.appendChild(el('span', 'tbar-label', w.label));
    bars.appendChild(item);
  });
}

// ========== ケーキチャレンジ ==========
// 1つ達成=1pt・3つ全部達成でボーナス+2（計5pt）・累計50ptごとにケーキ券1枚
const CHALLENGE_GOAL = 50;
const CHALLENGE_BONUS = 2;

function challengeChecksFor(ds) {
  return state.challenge.checks[ds] || [];
}

function challengeDayPoints(n) {
  const capped = Math.min(n, 3);
  return capped + (capped >= 3 ? CHALLENGE_BONUS : 0);
}

function challengeTotalPoints() {
  let total = 0;
  Object.keys(state.challenge.checks).forEach(function (ds) {
    total += challengeDayPoints(state.challenge.checks[ds].length);
  });
  return total;
}

function renderChallenge() {
  const tasks = state.challenge.tasks.filter(function (t) { return t.title; });
  const today = todayStr();
  const checked = challengeChecksFor(today);
  const total = challengeTotalPoints();
  const tickets = Math.floor(total / CHALLENGE_GOAL) - state.challenge.used;
  const progress = total % CHALLENGE_GOAL;

  $('challenge-bar').style.width = Math.round(progress / CHALLENGE_GOAL * 100) + '%';
  $('challenge-status').textContent =
    'ケーキまで あと ' + (CHALLENGE_GOAL - progress) + ' ポイント（累計 ' + total + ' pt）';

  $('challenge-tickets').classList.toggle('hidden', tickets <= 0);
  $('ticket-count').textContent = 'ケーキ券を ' + tickets + ' 枚もっています';

  const list = $('challenge-list');
  list.textContent = '';
  if (tasks.length === 0) {
    list.appendChild(el('li', 'stats-note', '右上の「編集」から3つのチャレンジを設定してください'));
  }
  tasks.forEach(function (t) {
    const li = el('li', 'todo-item' + (checked.includes(t.id) ? ' done' : ''));
    const label = el('label');
    const cb = el('input');
    cb.type = 'checkbox';
    cb.checked = checked.includes(t.id);
    cb.addEventListener('change', function () {
      const cl = challengeChecksFor(today).slice();
      const i = cl.indexOf(t.id);
      if (cb.checked && i < 0) cl.push(t.id);
      if (!cb.checked && i >= 0) cl.splice(i, 1);
      if (cl.length) state.challenge.checks[today] = cl; else delete state.challenge.checks[today];
      saveState();
      renderChallenge();
    });
    label.appendChild(cb);
    label.appendChild(el('span', 'todo-title', t.title));
    li.appendChild(label);
    list.appendChild(li);
  });

  const n = Math.min(checked.length, 3);
  const box = $('challenge-today');
  box.textContent = '';
  if (tasks.length > 0 && n >= tasks.length && n >= 3) {
    box.appendChild(celebrationRow('challenge-' + todayStr()));
    box.appendChild(el('p', undefined, '今日は全部達成！ +' + challengeDayPoints(n) + ' ポイント'));
  } else if (n > 0) {
    box.appendChild(el('p', undefined, '今日 +' + n + ' ポイント（全部達成で +' + (3 + CHALLENGE_BONUS) + '）'));
  } else if (tasks.length > 0) {
    box.appendChild(el('p', undefined, '1つ達成で +1、全部達成で +' + (3 + CHALLENGE_BONUS) + ' ポイント'));
  }
}

$('ticket-use').addEventListener('click', function () {
  const tickets = Math.floor(challengeTotalPoints() / CHALLENGE_GOAL) - state.challenge.used;
  if (tickets <= 0) return;
  if (!confirm('ケーキ券を1枚使います。ケーキ屋さんでケーキをどうぞ！')) return;
  state.challenge.used++;
  saveState();
  renderChallenge();
});

$('challenge-edit').addEventListener('click', function () {
  const t = state.challenge.tasks;
  $('ch-t1').value = t[0] ? t[0].title : '';
  $('ch-t2').value = t[1] ? t[1].title : '';
  $('ch-t3').value = t[2] ? t[2].title : '';
  $('challenge-dialog').showModal();
});
$('ch-cancel').addEventListener('click', function () { $('challenge-dialog').close(); });
$('challenge-form').addEventListener('submit', function (e) {
  e.preventDefault();
  state.challenge.tasks = [
    { id: 'c1', title: $('ch-t1').value.trim() },
    { id: 'c2', title: $('ch-t2').value.trim() },
    { id: 'c3', title: $('ch-t3').value.trim() },
  ];
  saveState();
  $('challenge-dialog').close();
  renderChallenge();
});

$('stats-tab-routine').addEventListener('click', function () { statsTab = 'routine'; renderStats(); });
$('stats-tab-todo').addEventListener('click', function () { statsTab = 'todo'; renderStats(); });
$('week-prev').addEventListener('click', function () { statsWeekOffset--; renderStats(); });
$('week-next').addEventListener('click', function () { if (statsWeekOffset < 0) statsWeekOffset++; renderStats(); });
$('month-prev').addEventListener('click', function () { statsMonthOffset--; renderStats(); });
$('month-next').addEventListener('click', function () { if (statsMonthOffset < 0) statsMonthOffset++; renderStats(); });

// ========== 設定: ルーティン一覧 ==========
function daysSummary(days) {
  if (days.length === 7) return '毎日';
  const weekdays = [1, 2, 3, 4, 5];
  if (days.length === 5 && weekdays.every(function (d) { return days.includes(d); })) return '平日';
  if (days.length === 2 && days.includes(0) && days.includes(6)) return '土日';
  return [1, 2, 3, 4, 5, 6, 0]
    .filter(function (d) { return days.includes(d); })
    .map(function (d) { return DAY_LABELS[d]; })
    .join('・');
}

function moveRoutine(idx, dir) {
  const j = idx + dir;
  if (j < 0 || j >= state.routines.length) return;
  const a = state.routines;
  const tmp = a[idx];
  a[idx] = a[j];
  a[j] = tmp;
  saveState();
  renderSettings();
}

function renderRoutineList() {
  const list = $('routine-list');
  list.textContent = '';
  state.routines.forEach(function (r, idx) {
    const li = el('li', 'routine-item');
    li.appendChild(routineIconEl(r, 'routine-icon'));
    const info = el('div', 'routine-info');
    info.appendChild(el('div', 'routine-title', r.title));
    info.appendChild(el('div', 'routine-meta', (r.time ? r.time + '　' : '') + daysSummary(r.days) +
      (youtubeUrl(r.link) ? '　動画あり' : '')));
    li.appendChild(info);

    const btns = el('div', 'routine-btns');
    const up = el('button', 'icon-btn', '↑');
    up.disabled = idx === 0;
    up.addEventListener('click', function () { moveRoutine(idx, -1); });
    const down = el('button', 'icon-btn', '↓');
    down.disabled = idx === state.routines.length - 1;
    down.addEventListener('click', function () { moveRoutine(idx, 1); });
    const edit = el('button', 'icon-btn', '✎');
    edit.addEventListener('click', function () { openRoutineDialog(r.id); });
    const del = el('button', 'icon-btn', '✕');
    del.addEventListener('click', function () {
      if (!confirm('「' + r.title + '」を削除します。よろしいですか？')) return;
      state.routines = state.routines.filter(function (x) { return x.id !== r.id; });
      saveState();
      renderSettings();
    });
    btns.appendChild(up);
    btns.appendChild(down);
    btns.appendChild(edit);
    btns.appendChild(del);
    li.appendChild(btns);
    list.appendChild(li);
  });
}

// 季節の期間に初めて開いたら、背景をプレゼントして着せかえる（1回だけ）
function grantSeasonGift() {
  const season = currentSeason();
  if (!season) return;
  if (!BG_LIST.some(function (b) { return b.key === season; })) return;
  if (state.zoo.bgOwned.includes(season)) return;
  state.zoo.bgOwned.push(season);
  state.zoo.bg = season;
  saveState();
}

$('season-select').addEventListener('change', function () {
  state.meta.seasonLook = $('season-select').value;
  state.meta.seasonOff = (state.meta.seasonLook === 'off');
  saveState();
  // マスコットは起動時に置いているので、開き直して反映する
  location.reload();
});

function renderSettings() {
  $('season-select').value = seasonLook();
  renderRoutineList();
  renderBackupStatus();
  renderStorageStatus();
}

// ========== 設定: ルーティン編集ダイアログ ==========
const dlg = $('routine-dialog');

function openRoutineDialog(id) {
  editingId = id || null;
  const r = id ? state.routines.find(function (x) { return x.id === id; }) : null;
  $('routine-dialog-title').textContent = r ? 'ルーティンを編集' : 'ルーティンを追加';
  $('rf-title').value = r ? r.title : '';
  $('rf-time').value = r && r.time ? r.time : '';
  $('rf-link').value = r && r.link ? r.link : '';
  dlgColor = r ? r.color : 'yellow';
  dlgDays = r ? r.days.slice() : [0, 1, 2, 3, 4, 5, 6];
  // 旧絵文字アイコンの編集時は未選択のまま＝保存しても元の絵文字を維持
  dlgIcon = (r && ICON_LIB[r.icon]) ? r.icon : (r ? null : 'calendar');
  renderDialogIconGrid();
  renderDialogColorPicks();
  renderDialogDayPicks();
  dlg.showModal();
}

function renderDialogIconGrid() {
  const box = $('rf-icon-grid');
  box.textContent = '';
  Object.keys(ICON_LIB).forEach(function (key) {
    const b = el('button', 'icon-cell' + (dlgIcon === key ? ' selected' : ''));
    b.type = 'button';
    b.title = ICON_LIB[key];
    const img = el('img');
    img.src = 'assets/icons/' + key + '.png';
    img.alt = ICON_LIB[key];
    b.appendChild(img);
    b.addEventListener('click', function () {
      dlgIcon = key;
      renderDialogIconGrid();
    });
    box.appendChild(b);
  });
}

function renderDialogColorPicks() {
  const box = $('rf-colors');
  box.textContent = '';
  Object.keys(COLOR_VALUES).forEach(function (name) {
    const b = el('button', 'swatch' + (dlgColor === name ? ' selected' : ''));
    b.type = 'button';
    b.style.background = COLOR_VALUES[name];
    b.addEventListener('click', function () {
      dlgColor = name;
      renderDialogColorPicks();
    });
    box.appendChild(b);
  });
}

function renderDialogDayPicks() {
  const box = $('rf-days');
  box.textContent = '';
  // 表示は月曜始まり
  [1, 2, 3, 4, 5, 6, 0].forEach(function (d) {
    const b = el('button', 'day-btn' + (dlgDays.includes(d) ? ' active' : ''), DAY_LABELS[d]);
    b.type = 'button';
    b.addEventListener('click', function () {
      const i = dlgDays.indexOf(d);
      if (i >= 0) dlgDays.splice(i, 1); else dlgDays.push(d);
      renderDialogDayPicks();
    });
    box.appendChild(b);
  });
}

$('routine-add').addEventListener('click', function () { openRoutineDialog(null); });
$('rf-cancel').addEventListener('click', function () { dlg.close(); });

$('routine-form').addEventListener('submit', function (e) {
  e.preventDefault();
  const title = $('rf-title').value.trim();
  if (!title) return;
  if (dlgDays.length === 0) { alert('曜日を1つ以上選んでください'); return; }
  const linkText = $('rf-link').value.trim();
  const link = linkText ? youtubeUrl(linkText) : null;
  if (linkText && !link) {
    alert('YouTubeの動画のリンクではないようです。\nYouTubeの「共有」→「リンクをコピー」で貼ってください。');
    return;
  }
  const existing = editingId ? state.routines.find(function (x) { return x.id === editingId; }) : null;
  const data = {
    title: title,
    icon: dlgIcon || (existing ? existing.icon : 'calendar'),
    color: dlgColor,
    time: $('rf-time').value || null,
    link: link,
    days: dlgDays.slice().sort(function (a, b) { return a - b; }),
  };
  if (existing) {
    Object.assign(existing, data);
  } else {
    state.routines.push(Object.assign({ id: uid() }, data));
  }
  saveState();
  dlg.close();
  renderSettings();
});

// ========== 設定: バックアップ ==========
function renderBackupStatus() {
  const last = state.meta.lastExport;
  let msg;
  if (!last) {
    msg = 'まだ一度もエクスポートしていません。';
  } else {
    const diff = Math.floor((parseDate(todayStr()) - parseDate(last)) / 86400000);
    msg = '最終エクスポート: ' + last + '（' + (diff === 0 ? 'きょう' : diff + '日前') + '）';
    if (diff >= 30) msg += '\nそろそろバックアップをおすすめします。';
  }
  $('backup-status').textContent = msg;
}

function doExport() {
  state.meta.lastExport = todayStr();
  saveState();
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'routine-board-backup-' + todayStr().replace(/-/g, '') + '.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(function () { URL.revokeObjectURL(a.href); }, 10000);
  renderBackupStatus();
  renderBackupBanner();
}

$('export-btn').addEventListener('click', doExport);

// ========== バックアップの催促バナー ==========
// エクスポートはダウンロードフォルダに残るため、アプリのキャッシュ／ストレージを
// 消す操作をしても失われない。それが唯一の保存領域の外側にあるコピーになる
const BACKUP_NAG_DAYS = 7;

function renderBackupBanner() {
  const banner = $('backup-banner');
  if (state.routines.length === 0) {
    banner.classList.add('hidden');
    return;
  }

  // 自動バックアップ設定済みなら、そちらの状況だけを見る（手動エクスポートの催促と混在させない）
  const cloudCfg = (typeof loadCloudConfig === 'function') ? loadCloudConfig() : {};
  if (cloudCfg.url && cloudCfg.user) {
    const diff = cloudCfg.lastSync
      ? Math.floor((Date.now() - new Date(cloudCfg.lastSync).getTime()) / 86400000)
      : Infinity;
    if (diff < BACKUP_NAG_DAYS) { banner.classList.add('hidden'); return; }
    $('backup-banner-text').textContent = cloudCfg.lastSync
      ? '自動バックアップが ' + diff + ' 日止まっています。設定を確認してください。'
      : '自動バックアップの設定後、まだ一度も保存できていません。';
    banner.classList.remove('hidden');
    return;
  }

  const last = state.meta.lastExport;
  let msg = null;
  if (!last) {
    msg = '自動バックアップが未設定です。このままだと消えたときに戻せません。';
  } else {
    const diff = Math.floor((parseDate(todayStr()) - parseDate(last)) / 86400000);
    if (diff >= BACKUP_NAG_DAYS) msg = '最後のバックアップから ' + diff + ' 日経っています。';
  }
  banner.classList.toggle('hidden', !msg);
  if (msg) $('backup-banner-text').textContent = msg;
}

$('backup-banner-btn').addEventListener('click', doExport);

$('import-btn').addEventListener('click', function () { $('import-file').click(); });

$('import-file').addEventListener('change', function (e) {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  file.text().then(function (text) {
    let data;
    try {
      data = JSON.parse(text);
      if (!data || data.version !== 1 ||
          !Array.isArray(data.routines) || !Array.isArray(data.todos) ||
          typeof data.checks !== 'object' || data.checks === null) {
        throw new Error('bad format');
      }
    } catch (err) {
      alert('このファイルは読み込めません（バックアップJSONではないようです）');
      return;
    }
    if (!confirm('現在のデータをファイルの内容で置き換えます。よろしいですか？')) return;
    state = mergeState(data);
    saveState();
    renderSettings();
    alert('インポートしました');
  });
});

// ========== 設定: 保存状態 ==========
function renderStorageStatus() {
  const lines = [];
  lines.push('ルーティン ' + state.routines.length + ' 件 ／ 記録日数 ' +
    Object.keys(state.checks).length + ' 日 ／ ToDo ' + state.todos.length + ' 件');

  // データが消える原因を切り分けるための手がかりをまとめて出す
  const installed = window.matchMedia && window.matchMedia('(display-mode: standalone)').matches;
  lines.push('起動元: ' + (installed ? 'ホーム画面のアイコン（正しい使い方）' : 'ブラウザのタブ（アイコンから開いてください）'));

  // 非同期で分かる情報は後から足す。取得できなくても表示自体は必ず出す
  let persistLine = '保存領域: 確認中…';
  let quotaLine = null;
  const paint = function () {
    const out = lines.concat([persistLine]);
    if (quotaLine) out.push(quotaLine);
    out.push('アプリのバージョン: ' + APP_VERSION);
    $('storage-status').textContent = out.join('\n');
  };
  paint();

  if (navigator.storage && navigator.storage.persisted) {
    navigator.storage.persisted().then(function (p) {
      persistLine = p
        ? '保存領域: 保護あり（容量逼迫による自動削除の対象外）'
        : '保存領域: 保護なし ← データが消える原因になります';
      paint();
    }).catch(function () { persistLine = '保存領域: 状態を確認できませんでした'; paint(); });
  } else {
    persistLine = '保存領域: このブラウザでは確認できません';
    paint();
  }

  if (navigator.storage && navigator.storage.estimate) {
    navigator.storage.estimate().then(function (e) {
      if (e && e.quota) {
        const usedMB = Math.round((e.usage || 0) / 1048576 * 10) / 10;
        const quotaMB = Math.round(e.quota / 1048576);
        quotaLine = '使用量: ' + usedMB + ' MB ／ 上限 ' + quotaMB + ' MB';
        paint();
      }
    }).catch(function () {});
  }
}

// ========== 起動 ==========
document.querySelectorAll('.tab-btn').forEach(function (b) {
  b.addEventListener('click', function () { showView(b.dataset.view); });
});

// アプリに戻ってきたら保存データを読み直す。
// 古いタブが古いメモリ内容のまま上書き保存してデータを消す事故（v2.4以前で発生）を防ぐため、
// 表示のたびに localStorage を正とする
document.addEventListener('visibilitychange', function () {
  if (document.visibilityState !== 'visible') return;
  state = loadState();
  if (lastToday !== todayStr()) {
    lastToday = todayStr();
    selectedDate = lastToday;
    $('header-sub').textContent = jpDateLabel(new Date());
  }
  const active = document.querySelector('.tab-btn.active');
  showView(active ? active.dataset.view : 'board');
  renderBackupBanner();
  askVideoCheck();
});

// 日次自動バックアップ（直近2世代を端末内に保存）
// 端末内の控えは日付ごとに30日分。1日だけでなく「2週間前に戻す」のような
// さかのぼりにも対応できるようにしている
const SNAP_PREFIX = STORAGE_KEY + '-snap-';
const SNAP_KEEP_DAYS = 30;

function snapshotKeys() {
  const keys = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.indexOf(SNAP_PREFIX) === 0) keys.push(k);
  }
  return keys.sort(); // 日付順（古い→新しい）
}

function takeSnapshot() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (!data) return;
    // 何かしら中身があるときだけ残す（空データでバックアップを潰さない）
    const hasContent =
      (data.routines && data.routines.length > 0) ||
      (data.checks && Object.keys(data.checks).length > 0) ||
      (data.challenge && data.challenge.checks && Object.keys(data.challenge.checks).length > 0) ||
      (data.zoo && data.zoo.owned && data.zoo.owned.length > 0) ||
      (data.todos && data.todos.length > 0) ||
      (data.memos && Object.keys(data.memos).length > 0);
    if (!hasContent) return;

    const key = SNAP_PREFIX + todayStr();
    if (localStorage.getItem(key)) return; // その日はもう取ってある

    const save = function () { localStorage.setItem(key, raw); };
    try {
      save();
    } catch (e) {
      // 容量が足りなければ古い控えから捨てて空ける
      const keys = snapshotKeys();
      for (let i = 0; i < keys.length; i++) {
        localStorage.removeItem(keys[i]);
        try { save(); return; } catch (e2) { /* まだ足りない */ }
      }
      return;
    }

    // 古い控えを片付ける
    const keys = snapshotKeys();
    for (let i = 0; i < keys.length - SNAP_KEEP_DAYS; i++) localStorage.removeItem(keys[i]);
  } catch (e) {}
}

// 旧方式（-bak1/-bak2）の控えを日付ごとの控えに引き継ぐ。
// 消えたデータが残っている可能性があるため、元は決して消さない
function migrateOldBackups() {
  ['-bak1', '-bak2'].forEach(function (k) {
    try {
      const raw = localStorage.getItem(STORAGE_KEY + k);
      if (!raw) return;
      const v = JSON.parse(raw);
      if (!v || !v.date || !v.data) return;
      const key = SNAP_PREFIX + v.date;
      if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(v.data));
    } catch (e) {}
  });
}

$('restore-btn').addEventListener('click', function () {
  const cands = [];
  // 新方式（日付ごと）と旧方式の両方から拾う
  snapshotKeys().forEach(function (k) {
    try {
      const d = JSON.parse(localStorage.getItem(k));
      if (d) cands.push({ date: k.slice(SNAP_PREFIX.length), data: d });
    } catch (e) {}
  });
  ['-bak1', '-bak2'].forEach(function (k) {
    try {
      const v = JSON.parse(localStorage.getItem(STORAGE_KEY + k) || 'null');
      if (v && v.data && v.date) cands.push(v);
    } catch (e) {}
  });
  if (cands.length === 0) {
    alert('端末内のバックアップが見つかりませんでした。\n\n' +
      'ダウンロードフォルダに routine-board-backup-????????.json があれば、\n' +
      '「インポート」から戻せます。');
    return;
  }
  // 新しい順・同じ日付は1つだけ
  cands.sort(function (a, b) { return a.date < b.date ? 1 : -1; });
  const seen = {};
  const list = cands.filter(function (c) {
    if (seen[c.date]) return false;
    seen[c.date] = true;
    return true;
  });

  const lines = list.map(function (c, i) {
    return (i + 1) + '. ' + c.date + '（ルーティン ' + (c.data.routines || []).length +
      '件・記録 ' + Object.keys(c.data.checks || {}).length + '日）';
  });
  const ans = prompt('どの日の状態に戻しますか？番号を入れてください。\n' +
    '（新しい順。現在のデータは置き換わります）\n\n' + lines.join('\n'), '1');
  if (ans === null) return;
  const idx = parseInt(ans, 10) - 1;
  if (isNaN(idx) || idx < 0 || idx >= list.length) { alert('番号が正しくありません'); return; }
  const c = list[idx];
  if (!confirm(c.date + ' の状態に戻します。よろしいですか？')) return;
  state = mergeState(c.data);
  saveState();
  renderSettings();
  showView('board');
  alert(c.date + ' の状態に復元しました');
});

if (navigator.storage && navigator.storage.persist) {
  navigator.storage.persist().catch(function () {});
}
migrateOldBackups();
takeSnapshot();
if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
  navigator.serviceWorker.register('sw.js').catch(function () {});
}

grantSeasonGift();
document.querySelectorAll('.mascot-slot').forEach(function (s) { s.appendChild(mascotImg('normal')); });
$('farm-pig').appendChild(mascotImg('pig'));
$('header-sub').textContent = jpDateLabel(new Date());
showView('board');
renderBackupBanner();
askVideoCheck();
