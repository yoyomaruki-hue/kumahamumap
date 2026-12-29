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

// --- 47都道府県の隣接関係（北海道↔青森、沖縄↔鹿児島、および本州・四国・九州の海峡接続を含む） ---
const PREFECTURE_ADJACENCY = {
    '01': ['02'],
    '02': ['01', '03', '05'],
    '03': ['02', '04', '05'],
    '04': ['03', '05', '06', '07'],
    '05': ['02', '03', '04', '06'],
    '06': ['04', '05', '07', '15'],
    '07': ['04', '06', '08', '09', '10', '15'],
    '08': ['07', '09', '11', '12'],
    '09': ['07', '08', '10', '11'],
    '10': ['07', '09', '11', '15', '20'],
    '11': ['08', '09', '10', '12', '13', '19', '20'],
    '12': ['08', '11', '13'],
    '13': ['11', '12', '14', '19'],
    '14': ['13', '19', '22'],
    '15': ['06', '07', '10', '16', '20'],
    '16': ['15', '17', '20', '21'],
    '17': ['16', '18', '21'],
    '18': ['17', '21', '25', '26'],
    '19': ['11', '13', '14', '20', '22'],
    '20': ['10', '11', '15', '16', '19', '21', '22', '23'],
    '21': ['16', '17', '18', '20', '23', '24', '25'],
    '22': ['14', '19', '20', '23'],
    '23': ['20', '21', '22', '24'],
    '24': ['21', '23', '25', '26', '29', '30'],
    '25': ['18', '21', '24', '26'],
    '26': ['18', '24', '25', '27', '28', '29'],
    '27': ['26', '28', '29', '30'],
    '28': ['26', '27', '31', '33', '36'],
    '29': ['24', '26', '27', '30'],
    '30': ['24', '27', '29'],
    '31': ['28', '32', '33', '34'],
    '32': ['31', '34', '35'],
    '33': ['28', '31', '34', '37'],
    '34': ['31', '32', '33', '35', '38'],
    '35': ['32', '34', '40'],
    '36': ['28', '37', '38', '39'],
    '37': ['33', '36', '38'],
    '38': ['34', '36', '37', '39', '44'],
    '39': ['36', '38'],
    '40': ['35', '41', '43', '44'],
    '41': ['40', '42'],
    '42': ['41'],
    '43': ['40', '44', '45', '46'],
    '44': ['38', '40', '43', '45'],
    '45': ['43', '44', '46'],
    '46': ['43', '45', '47'],
    '47': ['46']
};

function getAdjacentPrefectureCodes(code) {
    const padded = String(code).padStart(2, '0');
    return PREFECTURE_ADJACENCY[padded] ? PREFECTURE_ADJACENCY[padded].slice() : [];
}

// ある勢力に隣接している他勢力の代表コード一覧を取得
function getAdjacentFactionCodes(ownerCode, ownersMap) {
    const owners = ownersMap || loadOwners();
    const myRoot = getOwnerCode(ownerCode, owners);
    const myCodes = getOwnedCodes(myRoot, owners);
    const neighborSet = {};

    myCodes.forEach(function(c) {
        const adj = getAdjacentPrefectureCodes(c);
        adj.forEach(function(nc) {
            const otherRoot = getOwnerCode(nc, owners);
            if (otherRoot !== myRoot) {
                neighborSet[otherRoot] = true;
            }
        });
    });

    return Object.keys(neighborSet);
}

// 2つの勢力が隣接しているか判定
function areFactionsAdjacent(codeA, codeB, ownersMap) {
    const owners = ownersMap || loadOwners();
    const rootA = getOwnerCode(codeA, owners);
    const rootB = getOwnerCode(codeB, owners);
    if (rootA === rootB) return false;
    const adjFactions = getAdjacentFactionCodes(rootA, owners);
    return adjFactions.indexOf(rootB) !== -1;
}

// --- 天下統一モード（キャンペーン）状態管理 ---
const CONQUEST_STORAGE_KEY = 'kumahamumapConquest';
const PLAYER_CONQUEST_COLOR = '#e53935';
const CPU_CONQUEST_PALETTE = [
    '#1e88e5', '#43a047', '#fb8c00', '#8e24aa', '#00acc1',
    '#3949ab', '#7cb342', '#d81b60', '#00897b', '#6d4c41',
    '#5e35b1', '#039be5', '#c0ca33', '#f4511e', '#546e7a'
];

function getCpuFactionColor(code) {
    const idx = (parseInt(code, 10) - 1) % CPU_CONQUEST_PALETTE.length;
    return CPU_CONQUEST_PALETTE[Math.max(0, idx)];
}

function createInitialOwnersMap() {
    const owners = {};
    PREFECTURE_LIST.forEach(function(pref) {
        owners[pref.code] = pref.code;
    });
    return owners;
}

function loadConquestState() {
    try {
        const saved = localStorage.getItem(CONQUEST_STORAGE_KEY);
        if (!saved) return null;
        const parsed = JSON.parse(saved);
        if (!parsed || !parsed.playerCode || !parsed.owners) return null;
        return parsed;
    } catch (e) {
        return null;
    }
}

function saveConquestState(state) {
    localStorage.setItem(CONQUEST_STORAGE_KEY, JSON.stringify(state));
}

function clearConquestState() {
    localStorage.removeItem(CONQUEST_STORAGE_KEY);
}

function startNewConquest(playerCode) {
    const code = String(playerCode).padStart(2, '0');
    const owners = createInitialOwnersMap();
    const colors = {};
    colors[code] = PLAYER_CONQUEST_COLOR;

    const playerPref = getPrefectureByCode(code);
    const state = {
        playerCode: code,
        turn: 1,
        status: 'playing', // 'playing' | 'victory' | 'defeat'
        owners: owners,
        colors: colors,
        logs: [
            '第1ターン：' + (playerPref ? playerPref.name : code) + ' として天下統一を開始！'
        ]
    };
    saveConquestState(state);
    return state;
}

// 天下統一モード内での併合処理（stateを直接更新して結果を返す）
function annexInConquest(state, winnerCode, loserCode) {
    const winRoot = getOwnerCode(winnerCode, state.owners);
    const loseRoot = getOwnerCode(loserCode, state.owners);
    const beforeWinnerPop = getFactionPopulation(winRoot, state.owners);
    const loserCodes = getOwnedCodes(loseRoot, state.owners);
    const absorbedPop = getFactionPopulation(loseRoot, state.owners);

    if (winRoot === loseRoot) {
        return {
            winnerCode: winRoot,
            loserCode: loseRoot,
            beforePopulation: beforeWinnerPop,
            absorbedPopulation: 0,
            afterPopulation: beforeWinnerPop,
            absorbedCount: 0,
            totalTerritories: getOwnedCodes(winRoot, state.owners).length
        };
    }

    loserCodes.forEach(function(c) {
        state.owners[c] = winRoot;
    });

    const color = winRoot === state.playerCode
        ? PLAYER_CONQUEST_COLOR
        : (state.colors[winRoot] || getCpuFactionColor(winRoot));
    const newOwned = getOwnedCodes(winRoot, state.owners);
    newOwned.forEach(function(c) {
        state.colors[c] = color;
    });

    return {
        winnerCode: winRoot,
        loserCode: loseRoot,
        beforePopulation: beforeWinnerPop,
        absorbedPopulation: absorbedPop,
        afterPopulation: getFactionPopulation(winRoot, state.owners),
        absorbedCount: loserCodes.length,
        totalTerritories: newOwned.length
    };
}

// CPU勢力同士の隣接合戦を1ターン分シミュレート（最大3〜4戦）
function runCpuBattlesForTurn(state) {
    if (!state || state.status !== 'playing') return [];

    const playerRoot = getOwnerCode(state.playerCode, state.owners);
    const activeFactions = getActiveFactionCodes(state.owners).filter(function(c) {
        return c !== playerRoot;
    });

    // シャッフルして毎回違う地域で戦いが起きるようにする
    for (let i = activeFactions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = activeFactions[i];
        activeFactions[i] = activeFactions[j];
        activeFactions[j] = tmp;
    }

    const used = {};
    const battleLogs = [];
    const maxBattles = activeFactions.length > 20 ? 4 : activeFactions.length > 8 ? 3 : 2;

    for (let i = 0; i < activeFactions.length && battleLogs.length < maxBattles; i++) {
        const atkCode = activeFactions[i];
        if (used[atkCode]) continue;
        // 直前の戦いで併合されていないか再確認
        if (getOwnerCode(atkCode, state.owners) !== atkCode) continue;

        const adjCpus = getAdjacentFactionCodes(atkCode, state.owners).filter(function(nc) {
            return nc !== playerRoot && !used[nc] && getOwnerCode(nc, state.owners) === nc;
        });
        if (adjCpus.length === 0) continue;

        const defCode = adjCpus[Math.floor(Math.random() * adjCpus.length)];
        used[atkCode] = true;
        used[defCode] = true;

        const atkInfo = getFactionInfo(atkCode, state.owners);
        const defInfo = getFactionInfo(defCode, state.owners);
        const atkFormId = getRandomFormationId();
        const defFormId = getRandomFormationId();
        const matchup = getFormationMatchup(atkFormId, defFormId);

        // 相性倍率（リアルタイム戦と同一の実効戦力比：有利側 約3.23倍）＋ランダム要素で勝敗決定
        const atkEff = atkInfo.population * (matchup.leftAtk / matchup.leftDef) * (0.85 + Math.random() * 0.30);
        const defEff = defInfo.population * (matchup.rightAtk / matchup.rightDef) * (0.85 + Math.random() * 0.30);

        const winnerCode = atkEff >= defEff ? atkCode : defCode;
        const loserCode = winnerCode === atkCode ? defCode : atkCode;
        const winForm = getFormation(winnerCode === atkCode ? atkFormId : defFormId);
        const loseForm = getFormation(winnerCode === atkCode ? defFormId : atkFormId);
        const winName = winnerCode === atkCode ? atkInfo.name : defInfo.name;
        const loseName = winnerCode === atkCode ? defInfo.name : atkInfo.name;
        const wasUpset = (winnerCode === atkCode ? atkInfo.population < defInfo.population : defInfo.population < atkInfo.population);

        const res = annexInConquest(state, winnerCode, loserCode);
        const upsetTag = wasUpset ? '【下克上】' : '';
        const msg = '第' + state.turn + 'ターン [CPU] ' + upsetTag +
            winName + '（' + winForm.shortName + '）が ' +
            loseName + '（' + loseForm.shortName + '）を併合！（総兵力 ' +
            formatPopulationShort(res.afterPopulation) + '・' + res.totalTerritories + '地域）';

        battleLogs.push(msg);
        state.logs.unshift(msg);
    }

    if (state.logs.length > 30) {
        state.logs = state.logs.slice(0, 30);
    }

    return battleLogs;
}


