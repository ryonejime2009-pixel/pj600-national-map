/* 47都道府県の県内地域ブロック定義（地理的配置グリッド＆市区町村マッピング） */
window.PREF_REGIONS_MAP = {
  n01_hokkaido: {
    cols: 2,
    regions: [
      { id: "dohoku", name: "道北", col: "1", row: "1", color: "#dbeafe", keywords: ["旭川", "稚内", "名寄", "士別", "留萌", "富良野", "枝幸", "礼文", "利尻"] },
      { id: "doto", name: "道東", col: "2", row: "1", color: "#dcfce7", keywords: ["帯広", "釧路", "北見", "網走", "紋別", "根室", "中標津", "音更", "幕別", "芽室", "十勝", "オホーツク"] },
      { id: "doo", name: "道央", col: "1", row: "2", color: "#fee2e2", keywords: ["札幌", "小樽", "江別", "千歳", "恵庭", "北広島", "石狩", "岩見沢", "滝川", "苫小牧", "室蘭", "登別", "伊達", "余市", "倶知安", "当別", "日高", "胆振", "空知", "後志"] },
      { id: "donan", name: "道南", col: "1", row: "3", color: "#fef3c7", keywords: ["函館", "北斗", "七飯", "森", "八雲", "江差", "松前", "渡島", "檜山"] },
    ],
  },
  n02_aomori: {
    cols: 2,
    regions: [
      { id: "tsugaru", name: "津軽・西北五", col: "1", row: "1", color: "#dbeafe", keywords: ["青森", "弘前", "五所川原", "つがる", "黒石", "平川", "板柳", "鶴田", "鰺ヶ沢", "深浦", "中泊", "蓬田", "平内", "外ヶ浜"] },
      { id: "nanbu", name: "八戸・上十三・下北", col: "2", row: "1", color: "#dcfce7", keywords: ["八戸", "十和田", "三沢", "むつ", "おいらせ", "野辺地", "七戸", "東北", "六ヶ所", "三戸", "五戸", "南部", "階上", "大間"] },
    ],
  },
  n03_iwate: {
    cols: 2,
    regions: [
      { id: "kenpoku", name: "県北", col: "1", row: "1", color: "#dbeafe", keywords: ["二戸", "久慈", "八幡平", "岩手", "葛巻", "軽米", "洋野"] },
      { id: "engan", name: "沿岸（宮古・釜石）", col: "2", row: "1 / 3", color: "#dcfce7", keywords: ["宮古", "山田", "釜石", "大船渡", "陸前高田", "大槌", "岩泉", "田野畑"] },
      { id: "keno", name: "県央（盛岡）", col: "1", row: "2", color: "#fee2e2", keywords: ["盛岡", "滝沢", "紫波", "矢巾", "雫石"] },
      { id: "kennan", name: "県南", col: "1", row: "3", color: "#fef3c7", keywords: ["花巻", "北上", "奥州", "一関", "遠野", "平泉", "金ケ崎", "西和賀"] },
    ],
  },
  n04_miyagi: {
    cols: 2,
    regions: [
      { id: "kenpoku", name: "県北・大崎・登米・栗原", col: "1", row: "1", color: "#dbeafe", keywords: ["大崎", "登米", "栗原", "色麻", "加美", "涌谷", "美里"] },
      { id: "ishinomaki", name: "石巻・気仙沼", col: "2", row: "1", color: "#dcfce7", keywords: ["石巻", "気仙沼", "東松島", "女川", "南三陸"] },
      { id: "sendai", name: "仙台圏", col: "1 / 3", row: "2", color: "#fee2e2", keywords: ["仙台", "塩竈", "多賀城", "名取", "岩沼", "富谷", "利府", "松島", "七ヶ浜", "大和"] },
      { id: "kennan", name: "仙南", col: "1 / 3", row: "3", color: "#fef3c7", keywords: ["白石", "角田", "蔵王", "大河原", "柴田", "村田", "亘理", "山元", "丸森"] },
    ],
  },
  n05_akita: {
    cols: 2,
    regions: [
      { id: "kenpoku", name: "県北（大館・能代・鹿角）", col: "1 / 3", row: "1", color: "#dbeafe", keywords: ["大館", "能代", "鹿角", "北秋田", "三種", "小坂"] },
      { id: "chuo", name: "県央（秋田・由利本荘）", col: "1", row: "2", color: "#fee2e2", keywords: ["秋田", "男鹿", "潟上", "由利本荘", "にかほ", "五城目", "八郎潟"] },
      { id: "kennan", name: "県南（横手・大仙・湯沢）", col: "2", row: "2", color: "#fef3c7", keywords: ["横手", "大仙", "湯沢", "仙北", "美郷", "羽後"] },
    ],
  },
  n06_yamagata: {
    cols: 2,
    regions: [
      { id: "shonai", name: "庄内", col: "1", row: "1", color: "#dbeafe", keywords: ["鶴岡", "酒田", "三川", "庄内", "遊佐"] },
      { id: "mogami", name: "最上", col: "2", row: "1", color: "#dcfce7", keywords: ["新庄", "金山", "最上", "舟形", "真室川"] },
      { id: "murayama", name: "村山（山形・天童）", col: "2", row: "2", color: "#fee2e2", keywords: ["山形", "天童", "寒河江", "上山", "村山", "東根", "尾花沢", "山辺", "中山", "河北"] },
      { id: "okitama", name: "置賜（米沢）", col: "1 / 3", row: "3", color: "#fef3c7", keywords: ["米沢", "南陽", "長井", "高畠", "川西", "白鷹"] },
    ],
  },
  n07_fukushima: {
    cols: 3,
    regions: [
      { id: "aizu", name: "会津", col: "1", row: "1 / 3", color: "#dbeafe", keywords: ["会津若松", "喜多方", "南会津", "猪苗代", "会津坂下", "会津美里"] },
      { id: "kenpoku", name: "県北（福島・二本松）", col: "2", row: "1", color: "#fee2e2", keywords: ["福島", "二本松", "伊達", "本宮", "桑折", "国見", "川俣"] },
      { id: "kenchu_nan", name: "県中・県南（郡山・白河）", col: "2", row: "2", color: "#fef3c7", keywords: ["郡山", "須賀川", "白河", "田村", "三春", "鏡石", "矢吹", "棚倉"] },
      { id: "hamadori", name: "浜通り（いわき・相双）", col: "3", row: "1 / 3", color: "#dcfce7", keywords: ["いわき", "相馬", "南相馬", "浪江", "双葉", "広野", "富岡"] },
    ],
  },
  n08_ibaraki: {
    cols: 2,
    regions: [
      { id: "kenpoku", name: "県北（日立・高萩）", col: "2", row: "1", color: "#dbeafe", keywords: ["日立", "常陸太田", "高萩", "北茨城", "常陸大宮", "東海", "大子"] },
      { id: "keno", name: "県央（水戸・笠間）", col: "1", row: "1", color: "#fee2e2", keywords: ["水戸", "笠間", "ひたちなか", "小美玉", "茨城", "大洗", "城里", "那珂"] },
      { id: "rokkou", name: "鹿行（鹿嶋・行方）", col: "2", row: "2", color: "#dcfce7", keywords: ["鹿嶋", "潮来", "神栖", "行方", "鉾田"] },
      { id: "kennan_sei", name: "県南・県西（つくば・取手・古河）", col: "1", row: "2", color: "#fef3c7", keywords: ["つくば", "土浦", "取手", "牛久", "龍ケ崎", "守谷", "美浦", "阿見", "稲敷", "石岡", "古河", "結城", "筑西", "常総", "坂東", "下妻", "桜川"] },
    ],
  },
  n09_totigi: {
    cols: 2,
    regions: [
      { id: "kenpoku", name: "県北（那須・大田原・日光）", col: "1 / 3", row: "1", color: "#dbeafe", keywords: ["大田原", "那須塩原", "矢板", "さくら", "日光", "那須烏山", "那須"] },
      { id: "keno", name: "県央（宇都宮・真岡・鹿沼）", col: "1 / 3", row: "2", color: "#fee2e2", keywords: ["宇都宮", "鹿沼", "真岡", "下野", "上三川", "芳賀", "益子", "壬生"] },
      { id: "kennan", name: "県南（小山・足利・栃木・佐野）", col: "1 / 3", row: "3", color: "#fef3c7", keywords: ["小山", "足利", "栃木", "佐野", "野木"] },
    ],
  },
  n10_gunma: {
    cols: 2,
    regions: [
      { id: "hokubu", name: "吾妻・利根沼田", col: "1 / 3", row: "1", color: "#dbeafe", keywords: ["沼田", "渋川", "中之条", "草津", "みなかみ", "吉岡", "榛東"] },
      { id: "seibu", name: "西部（高崎・藤岡・富岡）", col: "1", row: "2", color: "#fef3c7", keywords: ["高崎", "藤岡", "富岡", "安中", "甘楽", "下仁田"] },
      { id: "chubu_tobu", name: "中央・東部（前橋・太田・桐生）", col: "2", row: "2", color: "#fee2e2", keywords: ["前橋", "伊勢崎", "太田", "館林", "桐生", "みどり", "玉村", "大泉", "邑楽", "板倉", "明和", "千代田"] },
    ],
  },
  n11_saitama: {
    cols: 3,
    regions: [
      { id: "chichibu_hokubu", name: "秩父・北部（熊谷・深谷・本庄）", col: "1", row: "1", color: "#dbeafe", keywords: ["熊谷", "深谷", "本庄", "行田", "羽生", "加須", "秩父", "寄居", "上里", "美里"] },
      { id: "chuo", name: "中央・県央（さいたま・川口・上尾）", col: "2", row: "2", color: "#fee2e2", keywords: ["さいたま", "大宮", "浦和", "岩槻", "川口", "上尾", "桶川", "北本", "鴻巣", "蕨", "戸田", "伊奈"] },
      { id: "tobu", name: "東部（越谷・春日部・草加・三郷）", col: "3", row: "2", color: "#dcfce7", keywords: ["越谷", "春日部", "草加", "三郷", "八潮", "吉川", "久喜", "蓮田", "白岡", "幸手", "杉戸", "宮代", "松伏"] },
      { id: "seibu", name: "西部（川越・所沢・狭山・朝霞）", col: "1", row: "2", color: "#fef3c7", keywords: ["川越", "所沢", "狭山", "入間", "飯能", "日高", "坂戸", "鶴ヶ島", "東松山", "ふじみ野", "富士見", "朝霞", "志木", "和光", "新座", "三芳", "毛呂山", "小川"] },
    ],
  },
  n12_chiba: {
    cols: 2,
    regions: [
      { id: "tokatsu", name: "東葛飾（船橋・柏・松戸・市川）", col: "1", row: "1", color: "#fee2e2", keywords: ["船橋", "柏", "松戸", "市川", "浦安", "習志野", "八千代", "流山", "我孫子", "野田", "鎌ケ谷"] },
      { id: "hokuso", name: "北総・香取・海匝（成田・佐倉・銚子）", col: "2", row: "1", color: "#dbeafe", keywords: ["成田", "佐倉", "印西", "白井", "四街道", "富里", "八街", "酒々井", "香取", "銚子", "旭", "匝瑳", "東金", "山武"] },
      { id: "chiba_chuo", name: "千葉・市原", col: "1", row: "2", color: "#fef3c7", keywords: ["千葉", "市原"] },
      { id: "nanbo", name: "南房総・夷隅・君津（木更津・茂原・館山）", col: "2", row: "2", color: "#dcfce7", keywords: ["木更津", "君津", "富津", "袖ケ浦", "茂原", "いすみ", "勝浦", "館山", "鴨川", "南房総", "大網白里"] },
    ],
  },
  n13_tokyo: {
    cols: 3,
    regions: [
      { id: "toshin_josai", name: "都心・城西（千代田・新宿・渋谷・杉並・練馬）", col: "2", row: "1", color: "#fee2e2", keywords: ["千代田", "中央", "港", "新宿", "文京", "渋谷", "中野", "杉並", "豊島", "練馬", "板橋"] },
      { id: "joto_johoku", name: "城東・城北（江東・墨田・足立・葛飾・江戸川）", col: "3", row: "1", color: "#dbeafe", keywords: ["台東", "墨田", "江東", "荒川", "足立", "葛飾", "江戸川", "北"] },
      { id: "jonan", name: "城南（品川・目黒・大田・世田谷）", col: "2 / 4", row: "2", color: "#fef3c7", keywords: ["品川", "目黒", "大田", "世田谷"] },
      { id: "tama", name: "多摩地域（八王子・立川・町田・武蔵野）", col: "1", row: "1 / 3", color: "#dcfce7", keywords: ["八王子", "立川", "武蔵野", "三鷹", "府中", "調布", "町田", "小金井", "小平", "日野", "東村山", "国分寺", "国立", "福生", "狛江", "東大和", "清瀬", "東久留米", "武蔵村山", "多摩", "稲城", "羽村", "あきる野", "西東京", "青梅", "昭島"] },
    ],
  },
  n14_kanagawa: {
    cols: 2,
    regions: [
      { id: "kawasaki", name: "川崎エリア", col: "2", row: "1", color: "#dbeafe", keywords: ["川崎"] },
      { id: "yokohama", name: "横浜エリア", col: "2", row: "2", color: "#fee2e2", keywords: ["横浜"] },
      { id: "keno_sagamihara", name: "相模原・県央（厚木・大和・海老名）", col: "1", row: "1", color: "#dcfce7", keywords: ["相模原", "厚木", "大和", "海老名", "座間", "綾瀬", "愛川", "秦野", "伊勢原"] },
      { id: "shonan_miura_seisho", name: "湘南・横須賀三浦・県西（藤沢・鎌倉・小田原）", col: "1", row: "2", color: "#fef3c7", keywords: ["藤沢", "茅ヶ崎", "平塚", "鎌倉", "逗子", "葉山", "横須賀", "三浦", "寒川", "大磯", "二宮", "小田原", "南足柄", "開成", "湯河原", "箱根", "山北", "松田", "大井", "中井", "真鶴"] },
    ],
  },
  n15_nigata: {
    cols: 2,
    regions: [
      { id: "kaetsu", name: "下越（新潟・新発田・村上）", col: "2", row: "1", color: "#fee2e2", keywords: ["新潟", "新発田", "村上", "燕", "五泉", "阿賀野", "胎内", "聖籠", "佐渡"] },
      { id: "chuetsu", name: "中越（長岡・三条・柏崎・魚沼）", col: "1 / 3", row: "2", color: "#dbeafe", keywords: ["長岡", "三条", "柏崎", "小千谷", "加茂", "十日町", "見附", "魚沼", "南魚沼", "田上"] },
      { id: "joetsu", name: "上越（上越・糸魚川・妙高）", col: "1", row: "3", color: "#dcfce7", keywords: ["上越", "糸魚川", "妙高"] },
    ],
  },
  n16_toyama: {
    cols: 2,
    regions: [
      { id: "seibu", name: "呉西（高岡・射水・砺波・氷見）", col: "1", row: "1", color: "#dbeafe", keywords: ["高岡", "射水", "砺波", "氷見", "小矢部", "南砺"] },
      { id: "tobu", name: "呉東（富山・魚津・滑川・黒部）", col: "2", row: "1", color: "#fee2e2", keywords: ["富山", "魚津", "滑川", "黒部", "上市", "立山", "入善"] },
    ],
  },
  n17_ishikawa: {
    cols: 2,
    regions: [
      { id: "noto", name: "能登（七尾・輪島・羽咋）", col: "1 / 3", row: "1", color: "#dbeafe", keywords: ["七尾", "輪島", "珠洲", "羽咋", "志賀", "宝達志水", "中能登", "穴水", "能登"] },
      { id: "kanazawa", name: "金沢・石川中央（金沢・野々市・津幡・内灘）", col: "1 / 3", row: "2", color: "#fee2e2", keywords: ["金沢", "かほく", "津幡", "内灘", "野々市", "白山"] },
      { id: "kaga", name: "南加賀（小松・加賀・能美）", col: "1 / 3", row: "3", color: "#fef3c7", keywords: ["小松", "加賀", "能美", "川北"] },
    ],
  },
  n18_fukui: {
    cols: 2,
    regions: [
      { id: "reihoku", name: "嶺北（福井・坂井・鯖江・越前）", col: "1 / 3", row: "1", color: "#fee2e2", keywords: ["福井", "あわら", "坂井", "永平寺", "大野", "勝山", "鯖江", "越前", "池田"] },
      { id: "reinan", name: "嶺南（敦賀・小浜）", col: "1 / 3", row: "2", color: "#dbeafe", keywords: ["敦賀", "小浜", "美浜", "若狭", "おおい", "高浜"] },
    ],
  },
  n19_yamanashi: {
    cols: 2,
    regions: [
      { id: "kuninaka", name: "国中（甲府・甲斐・南アルプス・峡東/峡南）", col: "1", row: "1", color: "#fee2e2", keywords: ["甲府", "甲斐", "南アルプス", "笛吹", "山梨", "甲州", "中央", "昭和", "韮崎", "北杜", "身延"] },
      { id: "gunnai", name: "郡内（富士吉田・都留・大月）", col: "2", row: "1", color: "#dbeafe", keywords: ["富士吉田", "都留", "大月", "上野原", "富士河口湖", "忍野"] },
    ],
  },
  n20_nagano: {
    cols: 2,
    regions: [
      { id: "hokushin", name: "北信（長野・須坂・中野・飯山）", col: "2", row: "1", color: "#dbeafe", keywords: ["長野", "須坂", "千曲", "中野", "飯山", "坂城", "小布施", "信濃"] },
      { id: "toshin", name: "東信（上田・佐久・小諸・軽井沢）", col: "2", row: "2", color: "#dcfce7", keywords: ["上田", "佐久", "小諸", "東御", "軽井沢", "御代田", "立科"] },
      { id: "chushin", name: "中信（松本・塩尻・安曇野・大町）", col: "1", row: "1 / 3", color: "#fee2e2", keywords: ["松本", "塩尻", "安曇野", "大町", "白馬", "木曽"] },
      { id: "nanshin", name: "南信（諏訪・岡谷・伊那・飯田）", col: "1 / 3", row: "3", color: "#fef3c7", keywords: ["諏訪", "岡谷", "茅野", "下諏訪", "富士見", "伊那", "駒ヶ根", "飯田", "辰野", "箕輪"] },
    ],
  },
  n21_gifu: {
    cols: 2,
    regions: [
      { id: "hida", name: "飛騨（高山・飛騨・下呂）", col: "1 / 3", row: "1", color: "#dbeafe", keywords: ["高山", "飛騨", "下呂", "白川"] },
      { id: "chuno_tono", name: "中濃・東濃（関・可児・多治見・土岐・中津川）", col: "2", row: "2", color: "#dcfce7", keywords: ["関", "美濃", "美濃加茂", "可児", "郡上", "多治見", "土岐", "瑞浪", "恵那", "中津川", "御嵩"] },
      { id: "gifu_seino", name: "岐阜・西濃（岐阜・各務原・大垣・羽島）", col: "1", row: "2", color: "#fee2e2", keywords: ["岐阜", "各務原", "羽島", "瑞穂", "本巣", "山県", "岐南", "笠松", "大垣", "海津", "養老", "垂井", "大野", "池田", "安八"] },
    ],
  },
  n22_shizuoka: {
    cols: 3,
    regions: [
      { id: "seibu", name: "西部（浜松・磐田・掛川・湖西）", col: "1", row: "1", color: "#fef3c7", keywords: ["浜松", "磐田", "掛川", "袋井", "湖西", "御前崎", "菊川", "森"] },
      { id: "chubu", name: "中部（静岡・焼津・藤枝・島田）", col: "2", row: "1", color: "#fee2e2", keywords: ["静岡", "焼津", "藤枝", "島田", "牧之原", "吉田"] },
      { id: "tobu", name: "東部・伊豆（沼津・富士・三島・熱海）", col: "3", row: "1", color: "#dbeafe", keywords: ["沼津", "富士", "富士宮", "三島", "御殿場", "裾野", "伊東", "熱海", "下田", "伊豆", "清水町", "長泉", "函南"] },
    ],
  },
  n23_aichi: {
    cols: 3,
    regions: [
      { id: "owari_hokusei", name: "尾張（一宮・春日井・稲沢・津島・半田）", col: "1", row: "1", color: "#dbeafe", keywords: ["一宮", "春日井", "小牧", "犬山", "江南", "岩倉", "北名古屋", "稲沢", "津島", "愛西", "あま", "清須", "瀬戸", "尾張旭", "長久手", "日進", "東郷", "豊明", "東海", "大府", "知多", "半田", "常滑", "東浦", "武豊", "阿久比", "豊山", "大口", "扶桑", "大治", "蟹江"] },
      { id: "nagoya", name: "名古屋市", col: "1", row: "2", color: "#fee2e2", keywords: ["名古屋"] },
      { id: "nishimikawa", name: "西三河（豊田・岡崎・刈谷・安城・西尾）", col: "2", row: "1 / 3", color: "#dcfce7", keywords: ["豊田", "岡崎", "刈谷", "安城", "西尾", "知立", "高浜", "碧南", "みよし", "幸田"] },
      { id: "higashimikawa", name: "東三河（豊橋・豊川・蒲郡・新城）", col: "3", row: "1 / 3", color: "#fef3c7", keywords: ["豊橋", "豊川", "蒲郡", "田原", "新城"] },
    ],
  },
  n24_mie: {
    cols: 2,
    regions: [
      { id: "hokusei", name: "北勢（四日市・桑名・鈴鹿・亀山）", col: "1 / 3", row: "1", color: "#fee2e2", keywords: ["四日市", "桑名", "鈴鹿", "亀山", "いなべ", "菰野", "東員", "川越", "朝日"] },
      { id: "chusei_iga", name: "中勢・伊賀（津・松阪・伊賀・名張）", col: "1", row: "2", color: "#dbeafe", keywords: ["津", "松阪", "伊賀", "名張", "明和", "多気"] },
      { id: "ise_higashikishu", name: "伊勢志摩・東紀州（伊勢・志摩・尾鷲・熊野）", col: "2", row: "2", color: "#dcfce7", keywords: ["伊勢", "鳥羽", "志摩", "玉城", "尾鷲", "熊野"] },
    ],
  },
  n25_shiga: {
    cols: 2,
    regions: [
      { id: "kohoku_koto", name: "湖北・湖東（長浜・彦根・東近江・近江八幡）", col: "2", row: "1", color: "#dbeafe", keywords: ["長浜", "米原", "彦根", "東近江", "近江八幡", "愛荘", "豊郷", "甲良", "多賀", "竜王", "日野"] },
      { id: "kosei_otsu", name: "大津・湖西（大津・高島）", col: "1", row: "1", color: "#fee2e2", keywords: ["大津", "高島"] },
      { id: "konan_koka", name: "湖南・甲賀（草津・守山・栗東・甲賀）", col: "1 / 3", row: "2", color: "#dcfce7", keywords: ["草津", "守山", "栗東", "野洲", "甲賀", "湖南"] },
    ],
  },
  n26_kyoto: {
    cols: 2,
    regions: [
      { id: "hokubu", name: "北部（舞鶴・福知山・宮津）", col: "1 / 3", row: "1", color: "#dbeafe", keywords: ["舞鶴", "福知山", "綾部", "宮津", "京丹後", "与謝野"] },
      { id: "chubu_kyoto", name: "京都市・中部（京都市・亀岡・南丹）", col: "1", row: "2", color: "#fee2e2", keywords: ["京都", "亀岡", "南丹", "京丹波"] },
      { id: "yamashiro", name: "山城・南部（宇治・城陽・長岡京・八幡・木津川）", col: "2", row: "2", color: "#dcfce7", keywords: ["宇治", "城陽", "向日", "長岡京", "八幡", "京田辺", "木津川", "久御山", "大山崎", "精華"] },
    ],
  },
  n27_osaka: {
    cols: 2,
    regions: [
      { id: "hokusetsu", name: "北摂（豊中・吹田・高槻・茨木・箕面）", col: "1", row: "1", color: "#dbeafe", keywords: ["豊中", "吹田", "高槻", "茨木", "箕面", "摂津", "池田", "島本", "豊能"] },
      { id: "keihan_higashi", name: "京阪・東大阪（枚方・寝屋川・守口・東大阪・八尾）", col: "2", row: "1", color: "#dcfce7", keywords: ["枚方", "寝屋川", "守口", "門真", "大東", "四條畷", "交野", "東大阪", "八尾", "柏原"] },
      { id: "osakashi", name: "大阪市", col: "1 / 3", row: "2", color: "#fee2e2", keywords: ["大阪市", "都島", "福島", "此花", "大正", "天王寺", "浪速", "西淀川", "東淀川", "東成", "生野", "城東", "阿倍野", "住吉", "東住吉", "西成", "淀川", "鶴見", "住之江", "平野"] },
      { id: "minamikawachi_senshu", name: "堺・南河内・泉州（堺・岸和田・羽曳野・泉佐野）", col: "1 / 3", row: "3", color: "#fef3c7", keywords: ["堺", "岸和田", "泉大津", "貝塚", "泉佐野", "和泉", "高石", "泉南", "阪南", "忠岡", "熊取", "田尻", "岬", "富田林", "河内長野", "松原", "羽曳野", "藤井寺", "大阪狭山"] },
    ],
  },
  n28_hyogo: {
    cols: 2,
    regions: [
      { id: "tajima_tamba", name: "但馬・丹波（豊岡・丹波・丹波篠山）", col: "1 / 3", row: "1", color: "#dbeafe", keywords: ["豊岡", "養父", "朝来", "丹波", "篠山", "香美", "新温泉"] },
      { id: "harima", name: "播磨（姫路・明石・加古川・三木・相生）", col: "1", row: "2", color: "#fef3c7", keywords: ["姫路", "明石", "加古川", "高砂", "三木", "小野", "加西", "加東", "西脇", "相生", "たつの", "赤穂", "宍粟", "稲美", "播磨", "太子", "福崎"] },
      { id: "kobe_hanshin", name: "神戸・阪神（神戸・西宮・尼崎・芦屋・伊丹・宝塚）", col: "2", row: "2", color: "#fee2e2", keywords: ["神戸", "西宮", "尼崎", "芦屋", "伊丹", "宝塚", "川西", "三田", "猪名川"] },
      { id: "awaji", name: "淡路（洲本・淡路・南あわじ）", col: "1 / 3", row: "3", color: "#dcfce7", keywords: ["洲本", "淡路", "南あわじ"] },
    ],
  },
  n29_nara: {
    cols: 2,
    regions: [
      { id: "hokubu", name: "北部・奈良（奈良・生駒・大和郡山・天理）", col: "1 / 3", row: "1", color: "#fee2e2", keywords: ["奈良", "生駒", "大和郡山", "天理", "平群", "斑鳩", "三郷", "安堵"] },
      { id: "chuwada", name: "中和（橿原・大和高田・桜井・香芝・王寺）", col: "1 / 3", row: "2", color: "#fef3c7", keywords: ["橿原", "大和高田", "桜井", "香芝", "葛城", "御所", "王寺", "広陵", "河合", "上牧", "田原本", "宇陀"] },
      { id: "nanbu", name: "南部（五條・吉野）", col: "1 / 3", row: "3", color: "#dcfce7", keywords: ["五條", "吉野", "大淀", "下市"] },
    ],
  },
  n30_wakayama: {
    cols: 2,
    regions: [
      { id: "kihoku", name: "紀北（和歌山市・海南・橋本・岩出）", col: "1 / 3", row: "1", color: "#fee2e2", keywords: ["和歌山", "海南", "橋本", "紀の川", "岩出", "紀美野", "かつらぎ"] },
      { id: "kichu_kinan", name: "紀中・紀南（有田・御坊・田辺・新宮）", col: "1 / 3", row: "2", color: "#dcfce7", keywords: ["有田", "御坊", "田辺", "新宮", "白浜", "串本", "みなべ"] },
    ],
  },
  n31_totori: {
    cols: 2,
    regions: [
      { id: "seibu", name: "西部（米子・境港）", col: "1", row: "1", color: "#dbeafe", keywords: ["米子", "境港", "日吉津", "大山", "南部", "伯耆"] },
      { id: "chubu_tobu", name: "東部・中部（鳥取・倉吉）", col: "2", row: "1", color: "#fee2e2", keywords: ["鳥取", "倉吉", "岩美", "八頭", "智頭", "湯梨浜", "琴浦", "北栄"] },
    ],
  },
  n32_shimane: {
    cols: 2,
    regions: [
      { id: "seibu", name: "石見（浜田・益田・大田・江津）", col: "1", row: "2", color: "#fef3c7", keywords: ["浜田", "益田", "大田", "江津", "津和野", "川本"] },
      { id: "tobu", name: "出雲（松江・出雲・安来・雲南）", col: "2", row: "2", color: "#fee2e2", keywords: ["松江", "出雲", "安来", "雲南", "奥出雲", "飯南"] },
      { id: "oki", name: "隠岐（海士・隠岐の島）", col: "2", row: "1", color: "#dbeafe", keywords: ["海士", "西ノ島", "知夫", "隠岐"] },
    ],
  },
  n33_okayama: {
    cols: 2,
    regions: [
      { id: "hokubu", name: "県北（津山・真庭・美作・新見）", col: "1 / 3", row: "1", color: "#dbeafe", keywords: ["津山", "真庭", "美作", "新見", "鏡野", "勝央"] },
      { id: "seibu", name: "備中（倉敷・総社・笠岡・井原・早島）", col: "1", row: "2", color: "#fef3c7", keywords: ["倉敷", "総社", "高梁", "笠岡", "井原", "浅口", "早島", "矢掛"] },
      { id: "tobu", name: "備前（岡山・玉野・瀬戸内・赤磐・備前）", col: "2", row: "2", color: "#fee2e2", keywords: ["岡山", "玉野", "瀬戸内", "赤磐", "備前", "和気"] },
    ],
  },
  n34_hiroshima: {
    cols: 2,
    regions: [
      { id: "seibu", name: "西部・広島（広島・廿日市・呉・東広島）", col: "1", row: "1", color: "#fee2e2", keywords: ["広島", "廿日市", "大竹", "安芸高田", "北広島", "府中町", "海田", "坂町", "熊野", "呉", "江田島", "東広島", "竹原"] },
      { id: "tobu", name: "東部・備後（福山・尾道・三原・三次）", col: "2", row: "1", color: "#dcfce7", keywords: ["福山", "尾道", "三原", "府中市", "三次", "庄原", "世羅"] },
    ],
  },
  n35_yamaguchi: {
    cols: 2,
    regions: [
      { id: "seibu", name: "西部（下関・宇部・山陽小野田・長門）", col: "1", row: "1", color: "#fee2e2", keywords: ["下関", "宇部", "山陽小野田", "美祢", "長門"] },
      { id: "chubu_tobu", name: "中部・東部（山口・防府・周南・岩国）", col: "2", row: "1", color: "#dbeafe", keywords: ["山口", "防府", "萩", "周南", "下松", "光", "岩国", "柳井"] },
    ],
  },
  n36_tokushima: {
    cols: 2,
    regions: [
      { id: "tobu", name: "東部（徳島・鳴門・阿南・小松島）", col: "2", row: "1", color: "#fee2e2", keywords: ["徳島", "鳴門", "小松島", "阿南", "吉野川", "阿波", "藍住", "北島", "松茂"] },
      { id: "seibu_nanbu", name: "西部・南部（美馬・三好・海陽）", col: "1", row: "1", color: "#dcfce7", keywords: ["美馬", "三好", "つるぎ", "美波", "牟岐", "海陽"] },
    ],
  },
  n37_kagawa: {
    cols: 2,
    regions: [
      { id: "seisan", name: "西讃・中讃（丸亀・坂出・善通寺・観音寺）", col: "1", row: "1", color: "#dbeafe", keywords: ["丸亀", "坂出", "善通寺", "観音寺", "三豊", "宇多津", "多度津", "琴平", "まんのう", "綾川"] },
      { id: "tosan", name: "東讃・高松（高松・さぬき・東かがわ）", col: "2", row: "1", color: "#fee2e2", keywords: ["高松", "さぬき", "東かがわ", "三木", "小豆島", "直島"] },
    ],
  },
  n38_ehime: {
    cols: 3,
    regions: [
      { id: "nanyo", name: "南予（宇和島・八幡浜・大洲）", col: "1", row: "1", color: "#fef3c7", keywords: ["宇和島", "八幡浜", "大洲", "西予", "内子", "伊方", "愛南"] },
      { id: "chuyo", name: "中予（松山・伊予・東温・久万高原）", col: "2", row: "1", color: "#fee2e2", keywords: ["松山", "伊予", "東温", "久万高原", "松前", "砥部"] },
      { id: "toyo", name: "東予（今治・新居浜・西条・四国中央）", col: "3", row: "1", color: "#dbeafe", keywords: ["今治", "新居浜", "西条", "四国中央"] },
    ],
  },
  n39_kochi: {
    cols: 3,
    regions: [
      { id: "seibu", name: "西部・幡多（四万十・宿毛・土佐清水）", col: "1", row: "1", color: "#fef3c7", keywords: ["四万十", "宿毛", "土佐清水", "黒潮", "須崎", "中土佐", "津野", "梼原"] },
      { id: "chubu", name: "中央（高知・南国・土佐・いの）", col: "2", row: "1", color: "#fee2e2", keywords: ["高知", "南国", "土佐市", "香南", "香美", "いの", "日高", "佐川"] },
      { id: "tobu", name: "東部（安芸・室戸）", col: "3", row: "1", color: "#dcfce7", keywords: ["安芸", "室戸", "奈半利", "東洋"] },
    ],
  },
  n40_fukuoka: {
    cols: 2,
    regions: [
      { id: "fukuoka", name: "福岡地域", col: "1", row: "1", color: "#fbd9d3", keywords: ["福岡市", "糸島", "春日", "大野城", "太宰府", "筑紫野", "那珂川", "宗像", "福津", "古賀", "糟屋", "朝倉", "新宮", "粕屋", "志免", "宇美", "篠栗", "須恵", "久山", "筑前"] },
      { id: "kitakyushu", name: "北九州地域", col: "2", row: "1", color: "#cfe3f7", keywords: ["北九州市", "門司", "小倉", "若松", "八幡", "戸畑", "行橋", "豊前", "中間", "遠賀", "水巻", "芦屋", "岡垣", "苅田", "みやこ", "築上", "京都郡"] },
      { id: "chikugo", name: "筑後地域", col: "1", row: "2", color: "#d8eccf", keywords: ["久留米", "大牟田", "柳川", "八女", "筑後", "大川", "小郡", "うきは", "みやま", "大刀洗", "大木", "広川"] },
      { id: "chikuho", name: "筑豊地域", col: "2", row: "2", color: "#e3dbf4", keywords: ["飯塚", "直方", "田川", "嘉麻", "宮若", "鞍手", "小竹", "桂川", "香春", "添田", "糸田", "川崎", "大任", "福智"] },
    ],
  },
  n41_saga: {
    cols: 2,
    regions: [
      { id: "hokusei", name: "北部・唐津・伊万里", col: "1", row: "1", color: "#dbeafe", keywords: ["唐津", "玄海", "伊万里", "有田"] },
      { id: "chubu", name: "県央（佐賀・小城・多久）", col: "2", row: "1", color: "#fee2e2", keywords: ["佐賀", "小城", "多久", "神埼", "吉野ヶ里"] },
      { id: "nanbu_seibu", name: "西部（武雄・鹿島・嬉野）", col: "1", row: "2", color: "#fef3c7", keywords: ["武雄", "鹿島", "嬉野", "白石", "太良", "大町", "江北"] },
      { id: "tobu", name: "東部（鳥栖・基山）", col: "2", row: "2", color: "#dcfce7", keywords: ["鳥栖", "基山", "みやき", "上峰"] },
    ],
  },
  n42_nagasaki: {
    cols: 2,
    regions: [
      { id: "kenpoku", name: "県北（佐世保・平戸・松浦・五島）", col: "1", row: "1", color: "#dbeafe", keywords: ["佐世保", "平戸", "松浦", "佐々", "小値賀", "五島", "新上五島", "壱岐", "対馬"] },
      { id: "keno", name: "県央（諫早・大村）", col: "2", row: "1", color: "#dcfce7", keywords: ["諫早", "大村", "東彼杵", "川棚", "波佐見"] },
      { id: "kennan", name: "長崎・島原（長崎・長与・時津・島原）", col: "1 / 3", row: "2", color: "#fee2e2", keywords: ["長崎", "長与", "時津", "島原", "雲仙", "南島原"] },
    ],
  },
  n43_kumamoto: {
    cols: 2,
    regions: [
      { id: "kenpoku", name: "県北（玉名・荒尾・山鹿・菊池・阿蘇）", col: "1 / 3", row: "1", color: "#dbeafe", keywords: ["玉名", "荒尾", "山鹿", "菊池", "合志", "大津", "菊陽", "阿蘇", "南阿蘇", "長洲"] },
      { id: "kumamoto_chuo", name: "熊本市・県央（熊本・宇土・宇城・上益城）", col: "1 / 3", row: "2", color: "#fee2e2", keywords: ["熊本", "宇土", "宇城", "御船", "嘉島", "益城", "甲佐", "山都", "美里"] },
      { id: "kennan", name: "県南（八代・人吉・水俣・天草）", col: "1 / 3", row: "3", color: "#fef3c7", keywords: ["八代", "人吉", "水俣", "芦北", "津奈木", "天草", "上天草", "氷川"] },
    ],
  },
  n44_oita: {
    cols: 2,
    regions: [
      { id: "kenpoku", name: "県北・国東（中津・宇佐・豊後高田・杵築）", col: "1 / 3", row: "1", color: "#dbeafe", keywords: ["中津", "宇佐", "豊後高田", "杵築", "国東"] },
      { id: "seibu", name: "西部（日田・玖珠・九重）", col: "1", row: "2", color: "#dcfce7", keywords: ["日田", "玖珠", "九重", "竹田", "豊後大野"] },
      { id: "chubu_nanbu", name: "中部・南部（大分・別府・由布・佐伯・臼杵）", col: "2", row: "2", color: "#fee2e2", keywords: ["大分", "別府", "由布", "日出", "臼杵", "津久見", "佐伯"] },
    ],
  },
  n45_miyazaki: {
    cols: 2,
    regions: [
      { id: "kenpoku", name: "県北（延岡・日向・西都）", col: "1 / 3", row: "1", color: "#dbeafe", keywords: ["延岡", "日向", "門川", "高千穂", "西都", "高鍋", "新富", "川南", "都農"] },
      { id: "chubu", name: "中央（宮崎・国富・綾）", col: "2", row: "2", color: "#fee2e2", keywords: ["宮崎", "国富", "綾"] },
      { id: "kensei", name: "県西（都城・小林・えびの）", col: "1", row: "2", color: "#dcfce7", keywords: ["都城", "三股", "小林", "えびの", "高原"] },
      { id: "kennan", name: "県南（日南・串間）", col: "1 / 3", row: "3", color: "#fef3c7", keywords: ["日南", "串間"] },
    ],
  },
  n46_kagoshima: {
    cols: 2,
    regions: [
      { id: "hokusatsu", name: "北薩・姶良（薩摩川内・出水・阿久根・霧島・姶良）", col: "1 / 3", row: "1", color: "#dbeafe", keywords: ["薩摩川内", "出水", "阿久根", "さつま", "伊佐", "霧島", "姶良", "湧水"] },
      { id: "kagoshima_nansatsu", name: "鹿児島・南薩（鹿児島・日置・指宿・枕崎）", col: "1", row: "2", color: "#fee2e2", keywords: ["鹿児島", "日置", "いちき串木野", "指宿", "南九州", "枕崎", "南さつま"] },
      { id: "osumi", name: "大隅（鹿屋・垂水・曽於・志布志）", col: "2", row: "2", color: "#dcfce7", keywords: ["鹿屋", "垂水", "曽於", "志布志", "大崎", "肝付", "東串良", "錦江", "南大隅"] },
      { id: "rito", name: "離島（三島村・種子島・屋久島・奄美）", col: "1 / 3", row: "3", color: "#fef3c7", keywords: ["三島", "十島", "西之表", "中種子", "南種子", "屋久島", "奄美", "龍郷", "瀬戸内", "喜界", "徳之島", "天城", "伊仙", "和泊", "知名", "与論"] },
    ],
  },
  n47_okinawa: {
    cols: 2,
    regions: [
      { id: "hokubu_chubu", name: "北部・中部（名護・沖縄市・うるま・宜野湾・浦添）", col: "1 / 3", row: "1", color: "#dbeafe", keywords: ["名護", "本部", "今帰仁", "恩納", "沖縄", "うるま", "宜野湾", "浦添", "北谷", "嘉手納", "読谷", "西原", "中城", "北中城"] },
      { id: "naha_nanbu", name: "那覇・南部（那覇・豊見城・糸満・南城）", col: "1", row: "2", color: "#fee2e2", keywords: ["那覇", "豊見城", "糸満", "南城", "南風原", "与那原", "八重瀬"] },
      { id: "sakishima", name: "宮古・八重山（宮古島・石垣）", col: "2", row: "2", color: "#fef3c7", keywords: ["宮古島", "石垣", "竹富", "与那国", "多良間", "久米島"] },
    ],
  },
};
