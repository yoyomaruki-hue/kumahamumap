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

const PAINTED_STORAGE_KEY = 'paintedPrefectures';
const OWNERS_STORAGE_KEY = 'prefectureOwners';

// 併合時に勝者に未着色だった場合のデフォルト勢力カラー群
const FACTION_PALETTE = [
    '#ff6b6b', '#4dabf7', '#51cf66', '#fcc419', '#cc5de8', '#22b8cf',
    '#ff922b', '#20c997', '#845ef7', '#f06595', '#94d82d', '#339af0'
];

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
    if (n >= 100000000) {
        const oku = (n / 100000000).toFixed(2);
        return oku + '億人';
    }
    if (n >= 10000) {
        const man = Math.round(n / 10000);
        return man.toLocaleString('ja-JP') + '万人';
    }
    return n.toLocaleString('ja-JP') + '人';
}

// --- 領土支配・併合データ管理 ---

function loadOwners() {
    const owners = {};
    PREFECTURE_LIST.forEach(function(pref) {
        owners[pref.code] = pref.code;
    });
    try {
        const saved = localStorage.getItem(OWNERS_STORAGE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            Object.keys(parsed).forEach(function(code) {
                if (PREFECTURE_BY_CODE[code] && PREFECTURE_BY_CODE[parsed[code]]) {
                    owners[code] = parsed[code];
                }
            });
        }
    } catch (e) {
        // 破損時は初期状態を使用
    }
    return owners;
}

function saveOwners(owners) {
    localStorage.setItem(OWNERS_STORAGE_KEY, JSON.stringify(owners));
}

function loadPaintedColors() {
    try {
        const saved = localStorage.getItem(PAINTED_STORAGE_KEY);
        return saved ? JSON.parse(saved) : {};
    } catch (e) {
        return {};
    }
}

function savePaintedColors(painted) {
    localStorage.setItem(PAINTED_STORAGE_KEY, JSON.stringify(painted));
}

// 指定した県を支配している勢力の代表コードを取得（ループ防止付き）
function getOwnerCode(code, ownersMap) {
    const owners = ownersMap || loadOwners();
    let current = String(code).padStart(2, '0');
    const visited = {};
    while (owners[current] && owners[current] !== current && !visited[current]) {
        visited[current] = true;
        current = owners[current];
    }
    return current;
}

// 指定した勢力（代表コード）が支配している全県コードの配列を取得
function getOwnedCodes(ownerCode, ownersMap) {
    const owners = ownersMap || loadOwners();
    const root = getOwnerCode(ownerCode, owners);
    const result = [];
    PREFECTURE_LIST.forEach(function(pref) {
        if (getOwnerCode(pref.code, owners) === root) {
            result.push(pref.code);
        }
    });
    return result;
}

// 指定した勢力（代表コード）の現在の総人口（併合済みを含む）を取得
function getFactionPopulation(ownerCode, ownersMap) {
    const codes = getOwnedCodes(ownerCode, ownersMap);
    let total = 0;
    codes.forEach(function(c) {
        const p = PREFECTURE_BY_CODE[c];
        if (p) total += p.population;
    });
    return total;
}

// 勢力情報をまとめて取得
function getFactionInfo(anyCode, ownersMap) {
    const owners = ownersMap || loadOwners();
    const ownerCode = getOwnerCode(anyCode, owners);
    const leader = PREFECTURE_BY_CODE[ownerCode];
    const ownedCodes = getOwnedCodes(ownerCode, owners);
    const population = getFactionPopulation(ownerCode, owners);
    return {
        ownerCode: ownerCode,
        leader: leader,
        name: leader ? leader.name : '不明',
        ownedCodes: ownedCodes,
        territoryCount: ownedCodes.length,
        population: population
    };
}

// 現在残っている独立勢力（代表コード）の一覧を取得
function getActiveFactionCodes(ownersMap) {
    const owners = ownersMap || loadOwners();
    const set = {};
    PREFECTURE_LIST.forEach(function(pref) {
        const root = getOwnerCode(pref.code, owners);
        set[root] = true;
    });
    return Object.keys(set);
}

// 勝者コード用のデフォルト勢力カラーを決定
function getDefaultFactionColor(code) {
    const idx = (parseInt(code, 10) - 1) % FACTION_PALETTE.length;
    return FACTION_PALETTE[Math.max(0, idx)];
}

// 勝者が敗者（および敗者の支配下にある全地域）を併合して保存
function annexFaction(winnerCode, loserCode, preferredColor) {
    const owners = loadOwners();
    const painted = loadPaintedColors();

    const winRoot = getOwnerCode(winnerCode, owners);
    const loseRoot = getOwnerCode(loserCode, owners);

    const beforeWinnerPop = getFactionPopulation(winRoot, owners);
    const loserCodes = getOwnedCodes(loseRoot, owners);
    const absorbedPop = getFactionPopulation(loseRoot, owners);

    if (winRoot === loseRoot) {
        return {
            winnerCode: winRoot,
            loserCode: loseRoot,
            beforePopulation: beforeWinnerPop,
            absorbedPopulation: 0,
            afterPopulation: beforeWinnerPop,
            absorbedCount: 0,
            totalTerritories: getOwnedCodes(winRoot, owners).length,
            color: painted[winRoot] || preferredColor || getDefaultFactionColor(winRoot)
        };
    }

    // 敗者勢力の全領土を勝者勢力に編入
    loserCodes.forEach(function(c) {
        owners[c] = winRoot;
    });

    // 勝者勢力の色を決定し、支配下の全領土を同色に統一
    const factionColor = painted[winRoot] || preferredColor || getDefaultFactionColor(winRoot);
    const newOwnedCodes = getOwnedCodes(winRoot, owners);
    newOwnedCodes.forEach(function(c) {
        painted[c] = factionColor;
    });

    saveOwners(owners);
    savePaintedColors(painted);

    const afterWinnerPop = getFactionPopulation(winRoot, owners);
    return {
        winnerCode: winRoot,
        loserCode: loseRoot,
        beforePopulation: beforeWinnerPop,
        absorbedPopulation: absorbedPop,
        afterPopulation: afterWinnerPop,
        absorbedCount: loserCodes.length,
        totalTerritories: newOwnedCodes.length,
        color: factionColor
    };
}

// 併合状態と塗りをすべて初期状態へリセット
function resetAllTerritories() {
    localStorage.removeItem(OWNERS_STORAGE_KEY);
    localStorage.removeItem(PAINTED_STORAGE_KEY);
}

// --- 陣形データ・三すくみ相性 ---
// 鋒矢（突撃） > 鶴翼（包囲） > 魚鱗（防御） > 鋒矢（突撃）
const FORMATIONS = {
    hoko: {
        id: 'hoko',
        name: '鋒矢の陣',
        shortName: '鋒矢',
        role: '中央突破・突撃',
        description: '中央に鋭く集中して突撃。鶴翼の陣を突き破るが、魚鱗の陣に受け止められやすい。',
        beats: 'kakuyoku',
        speedMult: 1.18
    },
    kakuyoku: {
        id: 'kakuyoku',
        name: '鶴翼の陣',
        shortName: '鶴翼',
        role: '両翼包囲・挟撃',
        description: '上下に大きく広がり敵を包み込む。魚鱗の陣を包囲殲滅できるが、鋒矢の中央突破に弱い。',
        beats: 'gyorin',
        speedMult: 1.04
    },
    gyorin: {
        id: 'gyorin',
        name: '魚鱗の陣',
        shortName: '魚鱗',
        role: '密集陣・堅守反撃',
        description: 'ぶ厚い密集陣で突撃を受け止めて押し返す。鋒矢の陣に強いが、鶴翼の包囲に弱い。',
        beats: 'hoko',
        speedMult: 0.90
    }
};

const FORMATION_IDS = ['hoko', 'kakuyoku', 'gyorin'];

function getFormation(id) {
    return FORMATIONS[id] || FORMATIONS.hoko;
}

function getRandomFormationId() {
    return FORMATION_IDS[Math.floor(Math.random() * FORMATION_IDS.length)];
}

// 相性有利側の攻撃・防御補正（実効戦力 約2.84倍：兵力差2〜2.5倍程度まで下克上可能）
function getFormationMatchup(leftId, rightId) {
    const left = getFormation(leftId);
    const right = getFormation(rightId);

    if (left.beats === right.id) {
        return {
            advantage: 'left',
            leftAtk: 1.65,
            leftDef: 0.58,
            rightAtk: 0.88,
            rightDef: 1.0,
            label: '左陣営 陣形有利！'
        };
    }
    if (right.beats === left.id) {
        return {
            advantage: 'right',
            leftAtk: 0.88,
            leftDef: 1.0,
            rightAtk: 1.65,
            rightDef: 0.58,
            label: '右陣営 陣形有利！'
        };
    }
    return {
        advantage: 'even',
        leftAtk: 1.0,
        leftDef: 1.0,
        rightAtk: 1.0,
        rightDef: 1.0,
        label: '陣形相性 互角'
    };
}

