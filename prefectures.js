// 47都道府県の人口データ（推計人口ベース）
const PREFECTURE_LIST = [
    { code: '01', name: '北海道', population: 5090000 },
    { code: '02', name: '青森県', population: 1180000 },
    { code: '03', name: '岩手県', population: 1160000 },
    { code: '04', name: '宮城県', population: 2260000 },
    { code: '05', name: '秋田県', population: 910000 },
    { code: '06', name: '山形県', population: 1030000 },
    { code: '07', name: '福島県', population: 1770000 },
    { code: '08', name: '茨城県', population: 2830000 },
    { code: '09', name: '栃木県', population: 1900000 },
    { code: '10', name: '群馬県', population: 1900000 },
    { code: '11', name: '埼玉県', population: 7330000 },
    { code: '12', name: '千葉県', population: 6280000 },
    { code: '13', name: '東京都', population: 14090000 },
    { code: '14', name: '神奈川県', population: 9230000 },
    { code: '15', name: '新潟県', population: 2130000 },
    { code: '16', name: '富山県', population: 1010000 },
    { code: '17', name: '石川県', population: 1110000 },
    { code: '18', name: '福井県', population: 740000 },
    { code: '19', name: '山梨県', population: 800000 },
    { code: '20', name: '長野県', population: 2000000 },
    { code: '21', name: '岐阜県', population: 1930000 },
    { code: '22', name: '静岡県', population: 3550000 },
    { code: '23', name: '愛知県', population: 7480000 },
    { code: '24', name: '三重県', population: 1730000 },
    { code: '25', name: '滋賀県', population: 1410000 },
    { code: '26', name: '京都府', population: 2530000 },
    { code: '27', name: '大阪府', population: 8770000 },
    { code: '28', name: '兵庫県', population: 5370000 },
    { code: '29', name: '奈良県', population: 1300000 },
    { code: '30', name: '和歌山県', population: 890000 },
    { code: '31', name: '鳥取県', population: 540000 },
    { code: '32', name: '島根県', population: 650000 },
    { code: '33', name: '岡山県', population: 1850000 },
    { code: '34', name: '広島県', population: 2740000 },
    { code: '35', name: '山口県', population: 1300000 },
    { code: '36', name: '徳島県', population: 690000 },
    { code: '37', name: '香川県', population: 930000 },
    { code: '38', name: '愛媛県', population: 1290000 },
    { code: '39', name: '高知県', population: 670000 },
    { code: '40', name: '福岡県', population: 5110000 },
    { code: '41', name: '佐賀県', population: 800000 },
    { code: '42', name: '長崎県', population: 1270000 },
    { code: '43', name: '熊本県', population: 1710000 },
    { code: '44', name: '大分県', population: 1100000 },
    { code: '45', name: '宮崎県', population: 1040000 },
    { code: '46', name: '鹿児島県', population: 1550000 },
    { code: '47', name: '沖縄県', population: 1470000 }
];

const PREFECTURE_BY_CODE = {};
const PREFECTURE_BY_NAME = {};

PREFECTURE_LIST.forEach(function(pref) {
    PREFECTURE_BY_CODE[pref.code] = pref;
    PREFECTURE_BY_NAME[pref.name] = pref;
    // 「都・府・県」を除いた短縮名でも検索できるように登録
    const shortName = pref.name === '北海道' ? '北海道' : pref.name.replace(/[都府県]$/, '');
    PREFECTURE_BY_NAME[shortName] = pref;
});

function getPrefectureByCode(code) {
    if (!code) return null;
    const padded = String(code).padStart(2, '0');
    return PREFECTURE_BY_CODE[padded] || null;
}

function getPrefectureByName(name) {
    if (!name) return null;
    const trimmed = String(name).trim();
    return PREFECTURE_BY_NAME[trimmed] || null;
}

function formatPopulation(num) {
    return Math.max(0, Math.round(num)).toLocaleString('ja-JP') + '人';
}

function formatPopulationShort(num) {
    const n = Math.max(0, Math.round(num));
    if (n >= 10000) {
        const man = Math.round(n / 10000);
        return man.toLocaleString('ja-JP') + '万人';
    }
    return n.toLocaleString('ja-JP') + '人';
}
