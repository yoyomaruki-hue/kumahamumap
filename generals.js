// 47都道府県を代表する戦国武将データ（各都道府県3名・重複なし・計141名）
// 各都道府県に 鋒矢(hoko) / 鶴翼(kakuyoku) / 魚鱗(gyorin) の得意武将を1名ずつ配置
const GENERALS_BY_PREFECTURE = {
    '01': [
        { id: '01_1', name: '松前慶広', title: '蝦夷の初代藩主', favFormation: 'kakuyoku', atk: 82, def: 85 },
        { id: '01_2', name: '武田信広', title: '北方開拓の祖', favFormation: 'hoko', atk: 86, def: 79 },
        { id: '01_3', name: '蠣崎季広', title: '北辺の調停者', favFormation: 'gyorin', atk: 78, def: 86 }
    ],
    '02': [
        { id: '02_1', name: '津軽為信', title: '津軽統一の風雲児', favFormation: 'hoko', atk: 91, def: 84 },
        { id: '02_2', name: '南部晴政', title: '三日月の覇者', favFormation: 'gyorin', atk: 86, def: 85 },
        { id: '02_3', name: '南部信直', title: '北奥羽の名君', favFormation: 'kakuyoku', atk: 82, def: 88 }
    ],
    '03': [
        { id: '03_1', name: '九戸政実', title: '奥州最後の反骨', favFormation: 'hoko', atk: 89, def: 84 },
        { id: '03_2', name: '南部利直', title: '盛岡城の築城主', favFormation: 'gyorin', atk: 81, def: 87 },
        { id: '03_3', name: '斯波詮直', title: '奥州名門の末裔', favFormation: 'kakuyoku', atk: 76, def: 79 }
    ],
    '04': [
        { id: '04_1', name: '伊達政宗', title: '独眼竜', favFormation: 'hoko', atk: 96, def: 89 },
        { id: '04_2', name: '片倉景綱', title: '智の片倉小十郎', favFormation: 'kakuyoku', atk: 88, def: 93 },
        { id: '04_3', name: '支倉常長', title: '海を渡った使節', favFormation: 'gyorin', atk: 79, def: 85 }
    ],
    '05': [
        { id: '05_1', name: '佐竹義宣', title: '律義の知将', favFormation: 'gyorin', atk: 86, def: 89 },
        { id: '05_2', name: '安東愛季', title: '北斗の星', favFormation: 'kakuyoku', atk: 88, def: 86 },
        { id: '05_3', name: '小野寺義道', title: '横手の猛将', favFormation: 'hoko', atk: 83, def: 78 }
    ],
    '06': [
        { id: '06_1', name: '最上義光', title: '出羽の驍将', favFormation: 'hoko', atk: 92, def: 88 },
        { id: '06_2', name: '直江兼続', title: '愛の知将', favFormation: 'kakuyoku', atk: 87, def: 94 },
        { id: '06_3', name: '鮭延秀綱', title: '最上家随一の勇将', favFormation: 'gyorin', atk: 86, def: 84 }
    ],
    '07': [
        { id: '07_1', name: '蘆名盛氏', title: '会津の止々斎', favFormation: 'gyorin', atk: 90, def: 89 },
        { id: '07_2', name: '蒲生氏郷', title: '麒麟児', favFormation: 'hoko', atk: 93, def: 91 },
        { id: '07_3', name: '相馬義胤', title: '野馬追の猛将', favFormation: 'kakuyoku', atk: 85, def: 84 }
    ],
    '08': [
        { id: '08_1', name: '佐竹義重', title: '鬼義重', favFormation: 'hoko', atk: 93, def: 86 },
        { id: '08_2', name: '小田氏治', title: '常陸の不死鳥', favFormation: 'kakuyoku', atk: 80, def: 82 },
        { id: '08_3', name: '結城晴朝', title: '名門結城の守り手', favFormation: 'gyorin', atk: 81, def: 85 }
    ],
    '09': [
        { id: '09_1', name: '宇都宮国綱', title: '下野の雄', favFormation: 'gyorin', atk: 82, def: 84 },
        { id: '09_2', name: '那須資晴', title: '弓の名門当主', favFormation: 'kakuyoku', atk: 84, def: 81 },
        { id: '09_3', name: '佐野宗綱', title: '天徳寺の猛将', favFormation: 'hoko', atk: 85, def: 77 }
    ],
    '10': [
        { id: '10_1', name: '長野業正', title: '上州の黄斑', favFormation: 'gyorin', atk: 91, def: 95 },
        { id: '10_2', name: '上泉信綱', title: '剣聖・新陰流祖', favFormation: 'hoko', atk: 96, def: 84 },
        { id: '10_3', name: '由良成繁', title: '金山城の智将', favFormation: 'kakuyoku', atk: 82, def: 86 }
    ],
    '11': [
        { id: '11_1', name: '成田長親', title: 'のぼう様', favFormation: 'gyorin', atk: 78, def: 90 },
        { id: '11_2', name: '甲斐姫', title: '忍城の戦姫', favFormation: 'hoko', atk: 88, def: 83 },
        { id: '11_3', name: '太田資正', title: '三楽斎の軍略家', favFormation: 'kakuyoku', atk: 89, def: 88 }
    ],
    '12': [
        { id: '12_1', name: '里見義堯', title: '房総の覇王', favFormation: 'kakuyoku', atk: 89, def: 89 },
        { id: '12_2', name: '里見義弘', title: '国府台の勇将', favFormation: 'gyorin', atk: 86, def: 84 },
        { id: '12_3', name: '正木時茂', title: '槍大膳', favFormation: 'hoko', atk: 91, def: 82 }
    ],
    '13': [
        { id: '13_1', name: '太田道灌', title: '江戸城築城の名将', favFormation: 'kakuyoku', atk: 91, def: 94 },
        { id: '13_2', name: '北条氏照', title: '八王子城の猛将', favFormation: 'hoko', atk: 88, def: 85 },
        { id: '13_3', name: '遠山綱景', title: '江戸城代の重鎮', favFormation: 'gyorin', atk: 83, def: 86 }
    ],
    '14': [
        { id: '14_1', name: '北条早雲', title: '戦国の先駆け', favFormation: 'kakuyoku', atk: 93, def: 94 },
        { id: '14_2', name: '北条氏康', title: '相模の獅子', favFormation: 'gyorin', atk: 94, def: 96 },
        { id: '14_3', name: '北条氏政', title: '関東最大の領主', favFormation: 'hoko', atk: 84, def: 86 }
    ],
    '15': [
        { id: '15_1', name: '上杉謙信', title: '越後の龍・軍神', favFormation: 'hoko', atk: 100, def: 94 },
        { id: '15_2', name: '上杉景勝', title: '寡黙の義将', favFormation: 'gyorin', atk: 88, def: 92 },
        { id: '15_3', name: '柿崎景家', title: '越後随一の猛将', favFormation: 'kakuyoku', atk: 94, def: 81 }
    ],
    '16': [
        { id: '16_1', name: '佐々成政', title: 'さらさら越えの猛将', favFormation: 'hoko', atk: 90, def: 84 },
        { id: '16_2', name: '神保長職', title: '越中の名族', favFormation: 'gyorin', atk: 81, def: 83 },
        { id: '16_3', name: '椎名康胤', title: '松倉城の闘将', favFormation: 'kakuyoku', atk: 82, def: 80 }
    ],
    '17': [
        { id: '17_1', name: '前田利家', title: '槍の又左', favFormation: 'hoko', atk: 93, def: 88 },
        { id: '17_2', name: '前田利長', title: '加賀百万石の継承者', favFormation: 'gyorin', atk: 84, def: 87 },
        { id: '17_3', name: '畠山義総', title: '能登の名君', favFormation: 'kakuyoku', atk: 80, def: 89 }
    ],
    '18': [
        { id: '18_1', name: '朝倉義景', title: '一乗谷の貴公子', favFormation: 'kakuyoku', atk: 78, def: 82 },
        { id: '18_2', name: '柴田勝家', title: '鬼柴田', favFormation: 'hoko', atk: 95, def: 88 },
        { id: '18_3', name: '朝倉宗滴', title: '越前の軍神', favFormation: 'gyorin', atk: 93, def: 94 }
    ],
    '19': [
        { id: '19_1', name: '武田信玄', title: '甲斐の虎', favFormation: 'gyorin', atk: 97, def: 98 },
        { id: '19_2', name: '武田勝頼', title: '不屈の猛虎', favFormation: 'hoko', atk: 92, def: 83 },
        { id: '19_3', name: '山本勘助', title: '隻眼の軍師', favFormation: 'kakuyoku', atk: 86, def: 93 }
    ],
    '20': [
        { id: '20_1', name: '真田昌幸', title: '表裏比興の智将', favFormation: 'kakuyoku', atk: 92, def: 97 },
        { id: '20_2', name: '真田信繁', title: '日本一の兵（幸村）', favFormation: 'hoko', atk: 98, def: 90 },
        { id: '20_3', name: '村上義清', title: '信玄を破った剛将', favFormation: 'gyorin', atk: 92, def: 87 }
    ],
    '21': [
        { id: '21_1', name: '斎藤道三', title: '美濃のマムシ', favFormation: 'gyorin', atk: 91, def: 92 },
        { id: '21_2', name: '竹中重治', title: '今孔明（半兵衛）', favFormation: 'kakuyoku', atk: 87, def: 96 },
        { id: '21_3', name: '森長可', title: '鬼武蔵', favFormation: 'hoko', atk: 94, def: 79 }
    ],
    '22': [
        { id: '22_1', name: '今川義元', title: '海道一の弓取り', favFormation: 'kakuyoku', atk: 89, def: 90 },
        { id: '22_2', name: '井伊直政', title: '井伊の赤鬼', favFormation: 'hoko', atk: 95, def: 89 },
        { id: '22_3', name: '太原雪斎', title: '黒衣の宰相', favFormation: 'gyorin', atk: 86, def: 95 }
    ],
    '23': [
        { id: '23_1', name: '織田信長', title: '第六天魔王', favFormation: 'hoko', atk: 98, def: 94 },
        { id: '23_2', name: '豊臣秀吉', title: '天下人・太閤', favFormation: 'kakuyoku', atk: 93, def: 96 },
        { id: '23_3', name: '徳川家康', title: '海道一の忍耐王', favFormation: 'gyorin', atk: 93, def: 99 }
    ],
    '24': [
        { id: '24_1', name: '九鬼嘉隆', title: '海賊大名', favFormation: 'hoko', atk: 89, def: 85 },
        { id: '24_2', name: '藤堂高虎', title: '築城の名手', favFormation: 'gyorin', atk: 87, def: 93 },
        { id: '24_3', name: '北畠具教', title: '剣豪国司', favFormation: 'kakuyoku', atk: 90, def: 84 }
    ],
    '25': [
        { id: '25_1', name: '浅井長政', title: '近江の若鷹', favFormation: 'hoko', atk: 90, def: 87 },
        { id: '25_2', name: '石田三成', title: '大一大万大吉', favFormation: 'kakuyoku', atk: 84, def: 92 },
        { id: '25_3', name: '六角義賢', title: '観音寺城の名門', favFormation: 'gyorin', atk: 82, def: 85 }
    ],
    '26': [
        { id: '26_1', name: '明智光秀', title: '智将・十兵衛', favFormation: 'kakuyoku', atk: 91, def: 93 },
        { id: '26_2', name: '細川藤孝', title: '文武両道の幽斎', favFormation: 'gyorin', atk: 86, def: 93 },
        { id: '26_3', name: '足利義輝', title: '剣豪将軍', favFormation: 'hoko', atk: 94, def: 82 }
    ],
    '27': [
        { id: '27_1', name: '三好長慶', title: '最初の天下人', favFormation: 'kakuyoku', atk: 91, def: 93 },
        { id: '27_2', name: '豊臣秀頼', title: '大坂城の貴公子', favFormation: 'gyorin', atk: 82, def: 85 },
        { id: '27_3', name: '木村重成', title: '若き忠義の勇将', favFormation: 'hoko', atk: 88, def: 84 }
    ],
    '28': [
        { id: '28_1', name: '黒田孝高', title: '希代の軍師（官兵衛）', favFormation: 'kakuyoku', atk: 91, def: 97 },
        { id: '28_2', name: '別所長治', title: '三木城の若き城主', favFormation: 'gyorin', atk: 83, def: 87 },
        { id: '28_3', name: '赤松政則', title: '播磨の復興者', favFormation: 'hoko', atk: 84, def: 82 }
    ],
    '29': [
        { id: '29_1', name: '松永久秀', title: '大和の梟雄', favFormation: 'kakuyoku', atk: 89, def: 90 },
        { id: '29_2', name: '筒井順慶', title: '洞ヶ峠の智将', favFormation: 'gyorin', atk: 84, def: 88 },
        { id: '29_3', name: '島左近', title: '三成に過ぎたる名将', favFormation: 'hoko', atk: 94, def: 88 }
    ],
    '30': [
        { id: '30_1', name: '雑賀孫市', title: '八咫烏の鉄砲大将', favFormation: 'hoko', atk: 94, def: 85 },
        { id: '30_2', name: '浅野幸長', title: '紀州初代藩主', favFormation: 'gyorin', atk: 86, def: 87 },
        { id: '30_3', name: '畠山高政', title: '紀伊の守護大名', favFormation: 'kakuyoku', atk: 82, def: 83 }
    ],
    '31': [
        { id: '31_1', name: '吉川経家', title: '鳥取城の義将', favFormation: 'gyorin', atk: 85, def: 92 },
        { id: '31_2', name: '山名豊国', title: '因幡の名族', favFormation: 'kakuyoku', atk: 79, def: 83 },
        { id: '31_3', name: '南条元続', title: '羽衣石城の闘将', favFormation: 'hoko', atk: 84, def: 81 }
    ],
    '32': [
        { id: '32_1', name: '尼子経久', title: '謀聖・雲州の狼', favFormation: 'kakuyoku', atk: 93, def: 94 },
        { id: '32_2', name: '山中鹿介', title: '山陰の麒麟児', favFormation: 'hoko', atk: 94, def: 84 },
        { id: '32_3', name: '尼子晴久', title: '八カ国守護', favFormation: 'gyorin', atk: 87, def: 86 }
    ],
    '33': [
        { id: '33_1', name: '宇喜多直家', title: '備前の謀将', favFormation: 'kakuyoku', atk: 90, def: 92 },
        { id: '33_2', name: '宇喜多秀家', title: '備前宰相', favFormation: 'hoko', atk: 89, def: 87 },
        { id: '33_3', name: '清水宗治', title: '備中高松城の忠義', favFormation: 'gyorin', atk: 86, def: 94 }
    ],
    '34': [
        { id: '34_1', name: '毛利元就', title: '西国の謀神', favFormation: 'kakuyoku', atk: 95, def: 99 },
        { id: '34_2', name: '吉川元春', title: '鬼吉川', favFormation: 'hoko', atk: 96, def: 89 },
        { id: '34_3', name: '小早川隆景', title: '智の隆景', favFormation: 'gyorin', atk: 90, def: 96 }
    ],
    '35': [
        { id: '35_1', name: '大内義隆', title: '西の京の覇者', favFormation: 'kakuyoku', atk: 82, def: 85 },
        { id: '35_2', name: '陶晴賢', title: '西国無双の侍大将', favFormation: 'hoko', atk: 92, def: 84 },
        { id: '35_3', name: '毛利輝元', title: '西軍総大将', favFormation: 'gyorin', atk: 84, def: 88 }
    ],
    '36': [
        { id: '36_1', name: '蜂須賀家政', title: '阿波の礎', favFormation: 'gyorin', atk: 84, def: 88 },
        { id: '36_2', name: '三好義賢', title: '阿波の実休', favFormation: 'kakuyoku', atk: 88, def: 87 },
        { id: '36_3', name: '十河一存', title: '鬼十河', favFormation: 'hoko', atk: 93, def: 83 }
    ],
    '37': [
        { id: '37_1', name: '仙石秀久', title: '鈴鳴り武者', favFormation: 'hoko', atk: 87, def: 80 },
        { id: '37_2', name: '十河存保', title: '讃岐の不屈将', favFormation: 'gyorin', atk: 86, def: 89 },
        { id: '37_3', name: '生駒親正', title: '讃岐初代領主', favFormation: 'kakuyoku', atk: 83, def: 86 }
    ],
    '38': [
        { id: '38_1', name: '村上武吉', title: '瀬戸内の海賊王', favFormation: 'kakuyoku', atk: 92, def: 89 },
        { id: '38_2', name: '加藤嘉明', title: '賤ヶ岳七本槍', favFormation: 'hoko', atk: 91, def: 86 },
        { id: '38_3', name: '河野通直', title: '伊予の名族当主', favFormation: 'gyorin', atk: 80, def: 84 }
    ],
    '39': [
        { id: '39_1', name: '長宗我部元親', title: '土佐の出来人', favFormation: 'hoko', atk: 94, def: 91 },
        { id: '39_2', name: '長宗我部盛親', title: '土佐の意地', favFormation: 'kakuyoku', atk: 86, def: 84 },
        { id: '39_3', name: '山内一豊', title: '土佐二十四万石', favFormation: 'gyorin', atk: 82, def: 88 }
    ],
    '40': [
        { id: '40_1', name: '黒田長政', title: '水牛兜の猛将', favFormation: 'kakuyoku', atk: 92, def: 91 },
        { id: '40_2', name: '立花道雪', title: '雷神', favFormation: 'gyorin', atk: 95, def: 96 },
        { id: '40_3', name: '立花宗茂', title: '西国無双', favFormation: 'hoko', atk: 98, def: 93 }
    ],
    '41': [
        { id: '41_1', name: '龍造寺隆信', title: '肥前の熊', favFormation: 'hoko', atk: 93, def: 84 },
        { id: '41_2', name: '鍋島直茂', title: '肥前の名軍師', favFormation: 'kakuyoku', atk: 91, def: 95 },
        { id: '41_3', name: '鍋島勝茂', title: '佐賀藩初代藩主', favFormation: 'gyorin', atk: 84, def: 87 }
    ],
    '42': [
        { id: '42_1', name: '大村純忠', title: '日本初のキリシタン大名', favFormation: 'gyorin', atk: 82, def: 87 },
        { id: '42_2', name: '有馬晴信', title: '沖田畷の勇将', favFormation: 'hoko', atk: 88, def: 84 },
        { id: '42_3', name: '松浦隆信', title: '平戸の海商大名', favFormation: 'kakuyoku', atk: 85, def: 86 }
    ],
    '43': [
        { id: '43_1', name: '加藤清正', title: '虎退治の鬼将軍', favFormation: 'hoko', atk: 96, def: 92 },
        { id: '43_2', name: '小西行長', title: '商才のキリシタン大名', favFormation: 'kakuyoku', atk: 85, def: 88 },
        { id: '43_3', name: '細川忠興', title: '気鋭の武人茶人', favFormation: 'gyorin', atk: 89, def: 88 }
    ],
    '44': [
        { id: '44_1', name: '大友宗麟', title: '豊後のキリシタン大名', favFormation: 'kakuyoku', atk: 88, def: 87 },
        { id: '44_2', name: '高橋紹運', title: '岩屋城の戦神', favFormation: 'gyorin', atk: 95, def: 97 },
        { id: '44_3', name: '吉弘統幸', title: '石垣原の英雄', favFormation: 'hoko', atk: 91, def: 85 }
    ],
    '45': [
        { id: '45_1', name: '伊東義祐', title: '日向の三位入道', favFormation: 'kakuyoku', atk: 83, def: 82 },
        { id: '45_2', name: '伊東祐兵', title: '飫肥城の再興者', favFormation: 'gyorin', atk: 84, def: 86 },
        { id: '45_3', name: '高橋元種', title: '県城の剛将', favFormation: 'hoko', atk: 85, def: 81 }
    ],
    '46': [
        { id: '46_1', name: '島津義弘', title: '鬼石曼子（鬼島津）', favFormation: 'hoko', atk: 99, def: 94 },
        { id: '46_2', name: '島津義久', title: '三州の総大将', favFormation: 'gyorin', atk: 91, def: 97 },
        { id: '46_3', name: '島津家久', title: '釣り野伏せの天才', favFormation: 'kakuyoku', atk: 96, def: 92 }
    ],
    '47': [
        { id: '47_1', name: '尚真王', title: '琉球黄金期の名君', favFormation: 'gyorin', atk: 86, def: 92 },
        { id: '47_2', name: '尚寧王', title: '琉球を守った国王', favFormation: 'kakuyoku', atk: 82, def: 86 },
        { id: '47_3', name: '謝名利山', title: '琉球不屈の闘士', favFormation: 'hoko', atk: 89, def: 84 }
    ]
};

const GENERAL_BY_ID = {};
Object.keys(GENERALS_BY_PREFECTURE).forEach(function(code) {
    GENERALS_BY_PREFECTURE[code].forEach(function(g) {
        g.prefCode = code;
        GENERAL_BY_ID[g.id] = g;
    });
});

function getGeneralsForPrefecture(code) {
    const padded = String(code).padStart(2, '0');
    return GENERALS_BY_PREFECTURE[padded] ? GENERALS_BY_PREFECTURE[padded].slice() : [];
}

function getGeneralById(id) {
    return GENERAL_BY_ID[id] || null;
}

// 勢力（支配している全県）に所属する武将一覧を取得（本拠地県の武将を先頭に）
function getGeneralsForFaction(ownerCode, ownersMap) {
    const owners = ownersMap || loadOwners();
    const root = getOwnerCode(ownerCode, owners);
    const ownedCodes = getOwnedCodes(root, owners);

    // 本拠地コードを先頭に並べる
    const sortedCodes = ownedCodes.slice().sort(function(a, b) {
        if (a === root) return -1;
        if (b === root) return 1;
        return a.localeCompare(b);
    });

    const list = [];
    sortedCodes.forEach(function(c) {
        const pref = getPrefectureByCode(c);
        const prefName = pref ? pref.name : c;
        getGeneralsForPrefecture(c).forEach(function(g) {
            list.push({
                id: g.id,
                prefCode: g.prefCode,
                prefName: prefName,
                name: g.name,
                title: g.title,
                favFormation: g.favFormation,
                atk: g.atk,
                def: g.def
            });
        });
    });
    return list;
}

// 大将の能力＋得意陣形一致による戦闘補正を計算
function getGeneralModifiers(general, formationId) {
    if (!general) {
        return { atkMult: 1.0, defMult: 1.0, isFavMatch: false };
    }
    const isFavMatch = general.favFormation === formationId;
    // 武勇85・統率85を基準1.0とし、得意陣形一致で攻防+15%のボーナス
    let atkMult = 1 + (general.atk - 85) * 0.008;
    let defMult = 1 - (general.def - 85) * 0.007;
    if (isFavMatch) {
        atkMult *= 1.15;
        defMult *= 0.87;
    }
    return {
        atkMult: atkMult,
        defMult: Math.max(0.65, defMult),
        isFavMatch: isFavMatch
    };
}
