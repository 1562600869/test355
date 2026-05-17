const API_BASE = '';
let currentPoems = [];
let allPoems = [];
let allPoets = [];
let favorites = [];
let notes = {};
let currentPoem = null;
let currentPracticePoem = null;
let blanksData = [];

const TRADITIONAL_SIMPLIFIED = {
    '雲': '云', '雲': '云', '裏': '里', '裡': '里', '後': '后', '馀': '余',
    '髮': '发', '發': '发', '乾': '干', '幹': '干', '幹': '干',
    '瞭': '了', '鬆': '松', '鬍': '胡', '鬥': '斗', '鹹': '咸',
    '麵': '面', '麪': '面', '嚐': '尝', '闢': '辟', '蔔': '卜',
    '劃': '划', '剷': '铲', '纔': '才', '蠶': '蚕', '燦': '灿',
    '澮': '浍', '匯': '汇', '燼': '烬', '儘': '尽', '侭': '尽',
    '剋': '克', '睏': '困', '僕': '仆', '撲': '扑', '捲': '卷',
    '嚇': '吓', '鹼': '碱', '硷': '碱', '異': '异', '湧': '涌',
    '籲': '吁', '醞': '酝', '韻': '韵', '髒': '脏', '鑿': '凿',
    '棗': '枣', '爭': '争', '隻': '只', '衹': '只', '指': '指',
    '牀': '床', '夢': '梦', '鄉': '乡', '鄉': '乡',
    '習': '习', '聽': '听', '萬': '万', '與': '与', '號': '号',
    '舊': '旧', '親': '亲', '嚮': '向', '響': '响', '嘗': '尝',
    '蠻': '蛮', '變': '变', '彎': '弯', '戀': '恋', '孿': '孪',
    '巒': '峦', '樂': '乐', '學': '学', '覺': '觉', '購': '购',
    '溝': '沟', '構': '构', '購': '购', '媾': '媾', '講': '讲',
    '鋼': '钢', '綱': '纲', '崗': '岗', '剛': '刚', '鋼': '钢',
    '廣': '广', '曠': '旷', '礦': '矿', '況': '况', '框': '框',
    '環': '环', '還': '还', '圜': '圜', '寰': '寰', '缳': '缳',
    '輝': '辉', '揮': '挥', '暉': '晖', '輝': '辉', '麾': '麾',
    '機': '机', '譏': '讥', '饑': '饥', '磯': '矶', '肌': '肌',
    '積': '积', '蹟': '迹', '績': '绩', '擊': '击', '雞': '鸡',
    '極': '极', '級': '级', '急': '急', '疾': '疾', '即': '即',
    '記': '记', '紀': '纪', '忌': '忌', '技': '技', '際': '际',
    '繼': '继', '寄': '寄', '加': '加', '家': '家', '佳': '佳',
    '假': '假', '價': '价', '駕': '驾', '架': '架', '堅': '坚',
    '間': '间', '艱': '艰', '監': '监', '堅': '坚', '肩': '肩',
    '艱': '艰', '奸': '奸', '繭': '茧', '檢': '检', '減': '减',
    '簡': '简', '見': '见', '件': '件', '建': '建', '健': '健',
    '劍': '剑', '鑑': '鉴', '江': '江', '將': '将', '講': '讲',
    '醬': '酱', '嬌': '娇', '驕': '骄', '膠': '胶', '椒': '椒',
    '焦': '焦', '角': '角', '腳': '脚', '攪': '搅', '繳': '缴',
    '叫': '叫', '教': '教', '接': '接', '階': '阶', '街': '街',
    '解': '解', '介': '介', '界': '界', '戒': '戒', '屆': '届',
    '緊': '紧', '謹': '谨', '錦': '锦', '僅': '仅', '進': '进',
    '近': '近', '盡': '尽', '勁': '劲', '禁': '禁', '京': '京',
    '經': '经', '莖': '茎', '睛': '睛', '精': '精', '井': '井',
    '景': '景', '靜': '静', '敬': '敬', '境': '境', '鏡': '镜',
    '糾': '纠', '究': '究', '九': '九', '久': '久', '酒': '酒',
    '舊': '旧', '救': '救', '就': '就', '局': '局', '菊': '菊',
    '舉': '举', '具': '具', '劇': '剧', '據': '据', '距': '距',
    '覺': '觉', '決': '决', '絕': '绝', '均': '均', '君': '君',
    '開': '开', '凱': '凯', '慨': '慨', '刊': '刊', '看': '看',
    '康': '康', '糠': '糠', '扛': '扛', '抗': '抗', '考': '考',
    '烤': '烤', '靠': '靠', '科': '科', '棵': '棵', '颗': '颗',
    '殼': '壳', '可': '可', '渴': '渴', '克': '克', '刻': '刻',
    '課': '课', '肯': '肯', '啃': '啃', '坑': '坑', '空': '空',
    '孔': '孔', '控': '控', '口': '口', '扣': '扣', '寇': '寇',
    '苦': '苦', '庫': '库', '褲': '裤', '酷': '酷', '快': '快',
    '塊': '块', '筷': '筷', '寬': '宽', '款': '款', '匡': '匡',
    '狂': '狂', '框': '框', '礦': '矿', '曠': '旷', '況': '况',
    '虧': '亏', '盔': '盔', '愧': '愧', '潰': '溃', '坤': '坤',
    '昆': '昆', '捆': '捆', '困': '困', '擴': '扩', '括': '括',
    '闊': '阔', '垃': '垃', '拉': '拉', '喇': '喇', '臘': '腊',
    '辣': '辣', '來': '来', '萊': '莱', '賴': '赖', '蘭': '兰',
    '藍': '蓝', '懶': '懒', '爛': '烂', '濫': '滥', '狼': '狼',
    '郎': '郎', '朗': '朗', '浪': '浪', '勞': '劳', '牢': '牢',
    '老': '老', '樂': '乐', '雷': '雷', '淚': '泪', '類': '类',
    '累': '累', '冷': '冷', '裡': '里', '理': '理', '李': '李',
    '裡': '里', '力': '力', '歷': '历', '厲': '厉', '立': '立',
    '麗': '丽', '利': '利', '例': '例', '連': '连', '臉': '脸',
    '練': '练', '糧': '粮', '涼': '凉', '梁': '梁', '良': '良',
    '兩': '两', '亮': '亮', '諒': '谅', '辆': '辆', '量': '量',
    '遼': '辽', '療': '疗', '聊': '聊', '僚': '僚', '寥': '寥',
    '瞭': '了', '料': '料', '列': '列', '烈': '烈', '裂': '裂',
    '林': '林', '臨': '临', '鄰': '邻', '淋': '淋', '靈': '灵',
    '零': '零', '齡': '龄', '領': '领', '另': '另', '令': '令',
    '溜': '溜', '劉': '刘', '留': '留', '流': '流', '六': '六',
    '龍': '龙', '聾': '聋', '籠': '笼', '樓': '楼', '婁': '娄',
    '漏': '漏', '陋': '陋', '蘆': '芦', '爐': '炉', '魯': '鲁',
    '陸': '陆', '錄': '录', '旅': '旅', '慮': '虑', '率': '率',
    '綠': '绿', '亂': '乱', '掠': '掠', '略': '略', '輪': '轮',
    '倫': '伦', '論': '论', '羅': '罗', '洛': '洛', '絡': '络',
    '媽': '妈', '麻': '麻', '馬': '马', '瑪': '玛', '碼': '码',
    '螞': '蚂', '罵': '骂', '嗎': '吗', '買': '买', '賣': '卖',
    '邁': '迈', '麥': '麦', '埋': '埋', '滿': '满', '曼': '曼',
    '慢': '慢', '漫': '漫', '忙': '忙', '芒': '芒', '盲': '盲',
    '茫': '茫', '貓': '猫', '毛': '毛', '矛': '矛', '茅': '茅',
    '茂': '茂', '冒': '冒', '帽': '帽', '貌': '貌', '貿': '贸',
    '麼': '么', '沒': '没', '眉': '眉', '梅': '梅', '沒': '没',
    '每': '每', '美': '美', '妹': '妹', '媚': '媚', '門': '门',
    '們': '们', '蒙': '蒙', '猛': '猛', '夢': '梦', '彌': '弥',
    '迷': '迷', '謎': '谜', '米': '米', '泌': '泌', '秘': '秘',
    '密': '密', '蜜': '蜜', '眠': '眠', '綿': '绵', '免': '免',
    '勉': '勉', '面': '面', '苗': '苗', '秒': '秒', '妙': '妙',
    '廟': '庙', '滅': '灭', '民': '民', '閔': '闵', '敏': '敏',
    '明': '明', '鳴': '鸣', '命': '命', '謬': '谬', '摸': '摸',
    '模': '模', '膜': '膜', '磨': '磨', '魔': '魔', '抹': '抹',
    '末': '末', '莫': '莫', '墨': '墨', '默': '默', '木': '木',
    '目': '目', '牧': '牧', '墓': '墓', '幕': '幕', '慕': '慕',
    '拿': '拿', '哪': '哪', '那': '那', '呐': '呐', '納': '纳',
    '乃': '乃', '奶': '奶', '耐': '耐', '男': '男', '南': '南',
    '難': '难', '囊': '囊', '撓': '挠', '惱': '恼', '腦': '脑',
    '鬧': '闹', '呢': '呢', '馁': '馁', '內': '内', '嫩': '嫩',
    '能': '能', '妮': '妮', '霓': '霓', '你': '你', '擬': '拟',
    '逆': '逆', '年': '年', '念': '念', '鳥': '鸟', '尿': '尿',
    '捏': '捏', '涅': '涅', '您': '您', '寧': '宁', '凝': '凝',
    '牛': '牛', '扭': '扭', '鈕': '钮', '農': '农', '濃': '浓',
    '弄': '弄', '奴': '奴', '努': '努', '怒': '怒', '女': '女',
    '暖': '暖', '諾': '诺', '歐': '欧', '偶': '偶', '怕': '怕',
    '拍': '拍', '排': '排', '牌': '牌', '派': '派', '攀': '攀',
    '潘': '潘', '盤': '盘', '判': '判', '盼': '盼', '拋': '抛',
    '炮': '炮', '跑': '跑', '泡': '泡', '陪': '陪', '培': '培',
    '賠': '赔', '佩': '佩', '配': '配', '噴': '喷', '盆': '盆',
    '朋': '朋', '棚': '棚', '蓬': '蓬', '硼': '硼', '鵬': '鹏',
    '捧': '捧', '碰': '碰', '批': '批', '披': '披', '劈': '劈',
    '皮': '皮', '疲': '疲', '脾': '脾', '匹': '匹', '僻': '僻',
    '片': '片', '偏': '偏', '篇': '篇', '騙': '骗', '漂': '漂',
    '飄': '飘', '票': '票', '拼': '拼', '頻': '频', '品': '品',
    '貧': '贫', '平': '平', '評': '评', '憑': '凭', '瓶': '瓶',
    '萍': '萍', '坡': '坡', '潑': '泼', '婆': '婆', '破': '破',
    '剖': '剖', '撲': '扑', '鋪': '铺', '僕': '仆', '朴': '朴',
    '普': '普', '譜': '谱', '七': '七', '棲': '栖', '戚': '戚',
    '妻': '妻', '七': '七', '漆': '漆', '齊': '齐', '其': '其',
    '奇': '奇', '騎': '骑', '起': '起', '氣': '气', '汽': '汽',
    '棄': '弃', '泣': '泣', '器': '器', '恰': '恰', '洽': '洽',
    '千': '千', '遷': '迁', '簽': '签', '前': '前', '錢': '钱',
    '淺': '浅', '遣': '遣', '欠': '欠', '槍': '枪', '牆': '墙',
    '搶': '抢', '敲': '敲', '橋': '桥', '瞧': '瞧', '巧': '巧',
    '切': '切', '茄': '茄', '且': '且', '竊': '窃', '親': '亲',
    '侵': '侵', '秦': '秦', '琴': '琴', '青': '青', '輕': '轻',
    '氫': '氢', '清': '清', '情': '情', '晴': '晴', '頃': '顷',
    '請': '请', '慶': '庆', '窮': '穷', '秋': '秋', '丘': '丘',
    '球': '球', '求': '求', '糾': '纠', '趨': '趋', '區': '区',
    '曲': '曲', '取': '取', '娶': '娶', '去': '去', '趣': '趣',
    '權': '权', '全': '全', '泉': '泉', '拳': '拳', '犬': '犬',
    '勸': '劝', '缺': '缺', '卻': '却', '確': '确', '雀': '雀',
    '群': '群', '然': '然', '燃': '燃', '染': '染', '嚷': '嚷',
    '壤': '壤', '讓': '让', '饒': '饶', '擾': '扰', '繞': '绕',
    '熱': '热', '人': '人', '仁': '仁', '忍': '忍', '認': '认',
    '任': '任', '扔': '扔', '仍': '仍', '日': '日', '榮': '荣',
    '容': '容', '融': '融', '熔': '熔', '溶': '溶', '肉': '肉',
    '如': '如', '乳': '乳', '辱': '辱', '入': '入', '軟': '软',
    '蕊': '蕊', '銳': '锐', '潤': '润', '若': '若', '弱': '弱',
    '灑': '洒', '薩': '萨', '塞': '塞', '三': '三', '傘': '伞',
    '散': '散', '桑': '桑', '喪': '丧', '騷': '骚', '掃': '扫',
    '色': '色', '澀': '涩', '森': '森', '僧': '僧', '殺': '杀',
    '沙': '沙', '紗': '纱', '傻': '傻', '啥': '啥', '曬': '晒',
    '山': '山', '刪': '删', '閃': '闪', '善': '善', '傷': '伤',
    '商': '商', '賞': '赏', '上': '上', '尚': '尚', '裳': '裳',
    '梢': '梢', '燒': '烧', '少': '少', '哨': '哨', '舌': '舌',
    '蛇': '蛇', '捨': '舍', '射': '射', '涉': '涉', '社': '社',
    '設': '设', '申': '申', '伸': '伸', '身': '身', '深': '深',
    '神': '神', '甚': '甚', '腎': '肾', '慎': '慎', '升': '升',
    '生': '生', '聲': '声', '牲': '牲', '勝': '胜', '剩': '剩',
    '尸': '尸', '失': '失', '師': '师', '詩': '诗', '施': '施',
    '濕': '湿', '十': '十', '石': '石', '時': '时', '識': '识',
    '實': '实', '食': '食', '使': '使', '史': '史', '始': '始',
    '士': '士', '世': '世', '市': '市', '示': '示', '事': '事',
    '侍': '侍', '飾': '饰', '視': '视', '試': '试', '收': '收',
    '手': '手', '首': '首', '守': '守', '壽': '寿', '受': '受',
    '售': '售', '獸': '兽', '輸': '输', '書': '书', '殊': '殊',
    '梳': '梳', '疏': '疏', '舒': '舒', '輸': '输', '蔬': '蔬',
    '孰': '孰', '熟': '熟', '鼠': '鼠', '暑': '暑', '署': '署',
    '蜀': '蜀', '黍': '黍', '鼠': '鼠', '束': '束', '述': '述',
    '樹': '树', '豎': '竖', '庶': '庶', '數': '数', '摔': '摔',
    '甩': '甩', '帥': '帅', '栓': '栓', '霜': '霜', '雙': '双',
    '誰': '谁', '水': '水', '稅': '税', '睡': '睡', '順': '顺',
    '瞬': '瞬', '說': '说', '碩': '硕', '絲': '丝', '司': '司',
    '私': '私', '思': '思', '斯': '斯', '撕': '撕', '死': '死',
    '四': '四', '寺': '寺', '似': '似', '飼': '饲', '送': '送',
    '松': '松', '聳': '耸', '頌': '颂', '搜': '搜', '艘': '艘',
    '蘇': '苏', '俗': '俗', '诉': '诉', '素': '素', '速': '速',
    '宿': '宿', '肅': '肃', '酸': '酸', '雖': '虽', '隨': '随',
    '歲': '岁', '孫': '孙', '損': '损', '所': '所', '索': '索',
    '鎖': '锁', '他': '他', '她': '她', '它': '它', '塌': '塌',
    '塔': '塔', '踏': '踏', '台': '台', '態': '态', '泰': '泰',
    '談': '谈', '彈': '弹', '探': '探', '嘆': '叹', '湯': '汤',
    '堂': '堂', '糖': '糖', '躺': '躺', '趟': '趟', '濤': '涛',
    '掏': '掏', '逃': '逃', '桃': '桃', '淘': '淘', '討': '讨',
    '套': '套', '特': '特', '踢': '踢', '提': '提', '題': '题',
    '體': '体', '替': '替', '天': '天', '添': '添', '填': '填',
    '甜': '甜', '調': '调', '條': '条', '跳': '跳', '貼': '贴',
    '鐵': '铁', '聽': '听', '廳': '厅', '庭': '庭', '通': '通',
    '同': '同', '銅': '铜', '童': '童', '統': '统', '痛': '痛',
    '頭': '头', '投': '投', '透': '透', '突': '突', '圖': '图',
    '塗': '涂', '途': '途', '兔': '兔', '團': '团', '推': '推',
    '頹': '颓', '腿': '腿', '退': '退', '吞': '吞', '屯': '屯',
    '拖': '拖', '托': '托', '脫': '脱', '拖': '拖', '托': '托',
    '脫': '脱', '駝': '驼', '橢': '椭', '妥': '妥', '拓': '拓',
    '唾': '唾', '挖': '挖', '蛙': '蛙', '瓦': '瓦', '襪': '袜',
    '歪': '歪', '外': '外', '灣': '湾', '玩': '玩', '頑': '顽',
    '完': '完', '碗': '碗', '萬': '万', '王': '王', '網': '网',
    '往': '往', '望': '望', '忘': '忘', '妄': '妄', '威': '威',
    '微': '微', '為': '为', '圍': '围', '違': '违', '偉': '伟',
    '偽': '伪', '尾': '尾', '緯': '纬', '衛': '卫', '位': '位',
    '味': '味', '畏': '畏', '胃': '胃', '謂': '谓', '慰': '慰',
    '溫': '温', '文': '文', '聞': '闻', '紋': '纹', '蚊': '蚊',
    '問': '问', '翁': '翁', '我': '我', '握': '握', '窩': '窝',
    '臥': '卧', '烏': '乌', '屋': '屋', '無': '无', '五': '五',
    '午': '午', '武': '武', '務': '务', '物': '物', '勿': '勿',
    '務': '务', '霧': '雾', '西': '西', '吸': '吸', '希': '希',
    '息': '息', '惜': '惜', '習': '习', '席': '席', '喜': '喜',
    '洗': '洗', '系': '系', '戲': '戏', '細': '细', '瞎': '瞎',
    '蝦': '虾', '峽': '峡', '俠': '侠', '狹': '狭', '下': '下',
    '夏': '夏', '嚇': '吓', '先': '先', '仙': '仙', '鮮': '鲜',
    '賢': '贤', '閒': '闲', '嫌': '嫌', '顯': '显', '險': '险',
    '現': '现', '線': '线', '憲': '宪', '獻': '献', '鄉': '乡',
    '相': '相', '香': '香', '箱': '箱', '詳': '详', '想': '想',
    '響': '响', '項': '项', '象': '象', '像': '像', '削': '削',
    '逍': '逍', '消': '消', '宵': '宵', '曉': '晓', '小': '小',
    '孝': '孝', '效': '效', '些': '些', '斜': '斜', '諧': '谐',
    '寫': '写', '謝': '谢', '新': '新', '欣': '欣', '辛': '辛',
    '薪': '薪', '芯': '芯', '信': '信', '興': '兴', '星': '星',
    '腥': '腥', '刑': '刑', '形': '形', '型': '型', '醒': '醒',
    '姓': '姓', '性': '性', '兇': '凶', '兄': '兄', '胸': '胸',
    '雄': '雄', '熊': '熊', '休': '休', '修': '修', '羞': '羞',
    '秀': '秀', '袖': '袖', '繡': '绣', '須': '须', '虛': '虚',
    '需': '需', '徐': '徐', '許': '许', '續': '续', '緒': '绪',
    '序': '序', '續': '续', '軒': '轩', '宣': '宣', '懸': '悬',
    '選': '选', '穴': '穴', '學': '学', '雪': '雪', '血': '血',
    '勛': '勋', '尋': '寻', '詢': '询', '訊': '讯', '迅': '迅',
    '壓': '压', '鴉': '鸦', '牙': '牙', '芽': '芽', '啞': '哑',
    '雅': '雅', '亞': '亚', '煙': '烟', '言': '言', '嚴': '严',
    '顏': '颜', '沿': '沿', '眼': '眼', '演': '演', '厭': '厌',
    '驗': '验', '艷': '艳', '雁': '雁', '燕': '燕', '央': '央',
    '殃': '殃', '秧': '秧', '楊': '杨', '洋': '洋', '陽': '阳',
    '仰': '仰', '養': '养', '樣': '样', '藥': '药', '要': '要',
    '耀': '耀', '爺': '爷', '也': '也', '野': '野', '業': '业',
    '葉': '叶', '夜': '夜', '液': '液', '一': '一', '衣': '衣',
    '醫': '医', '依': '依', '儀': '仪', '宜': '宜', '遺': '遗',
    '移': '移', '頤': '颐', '以': '以', '已': '已', '以': '以',
    '易': '易', '意': '意', '議': '议', '亦': '亦', '衣': '衣',
    '醫': '医', '依': '依', '儀': '仪', '宜': '宜', '遺': '遗',
    '移': '移', '頤': '颐', '以': '以', '已': '已', '以': '以',
    '易': '易', '意': '意', '議': '议', '亦': '亦', '异': '异',
    '藝': '艺', '憶': '忆', '義': '义', '議': '议', '亦': '亦',
    '异': '异', '藝': '艺', '憶': '忆', '義': '义'
};

function normalizeChar(c) {
    return TRADITIONAL_SIMPLIFIED[c] || c;
}

function normalizeText(text) {
    return text.split('').map(c => normalizeChar(c)).join('');
}

async function fetchData(url, method = 'GET', body = null) {
    const options = { method, headers: { 'Content-Type': 'application/json' } };
    if (body) options.body = JSON.stringify(body);
    const response = await fetch(API_BASE + url, options);
    return await response.json();
}

async function init() {
    await loadAllData();
    setupTabs();
    setupFilters();
    setupModal();
    setupPractice();
    setupCreateTool();
    setupCoupletGame();
    setupPoets();
    renderPoems();
    renderPoets();
    await loadFavorites();
    await loadNotes();
}

async function loadAllData() {
    allPoems = await fetchData('/api/poems');
    currentPoems = [...allPoems];
    allPoets = await fetchData('/api/poets');
    populateAuthorFilter();
}

function populateAuthorFilter() {
    const authorFilter = document.getElementById('filter-author');
    const authors = [...new Set(allPoems.map(p => p.author))].sort();
    authors.forEach(author => {
        const option = document.createElement('option');
        option.value = author;
        option.textContent = author;
        authorFilter.appendChild(option);
    });
}

function setupTabs() {
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.dataset.tab;
            navBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(tabId).classList.add('active');
            if (tabId === 'favorites') renderFavorites();
            if (tabId === 'poets') renderPoets();
        });
    });
}

function setupFilters() {
    const dynastyFilter = document.getElementById('filter-dynasty');
    const authorFilter = document.getElementById('filter-author');
    const themeFilter = document.getElementById('filter-theme');
    const searchInput = document.getElementById('search-input');

    const applyFilters = () => {
        const dynasty = dynastyFilter.value;
        const author = authorFilter.value;
        const theme = themeFilter.value;
        const search = searchInput.value.toLowerCase();

        let filtered = [...allPoems];
        if (dynasty) filtered = filtered.filter(p => p.dynasty === dynasty);
        if (author) filtered = filtered.filter(p => p.author === author);
        if (theme) filtered = filtered.filter(p => p.themes && p.themes.includes(theme));
        if (search) filtered = filtered.filter(p => 
            p.title.toLowerCase().includes(search) || 
            p.author.toLowerCase().includes(search) ||
            p.content.toLowerCase().includes(search)
        );
        currentPoems = filtered;
        renderPoems();
    };

    dynastyFilter.addEventListener('change', applyFilters);
    authorFilter.addEventListener('change', applyFilters);
    themeFilter.addEventListener('change', applyFilters);
    searchInput.addEventListener('input', applyFilters);
}

function renderPoems() {
    const grid = document.getElementById('poems-grid');
    if (currentPoems.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #888;">没有找到匹配的诗词</p>';
        return;
    }
    grid.innerHTML = currentPoems.map(poem => createPoemCard(poem)).join('');
    setupPoemCardEvents();
}

function createPoemCard(poem) {
    const isFavorite = favorites.includes(poem.id);
    const preview = poem.content.split('\n')[0] + '...';
    return `
        <div class="poem-card" data-id="${poem.id}">
            <button class="favorite-btn ${isFavorite ? 'active' : ''}" data-id="${poem.id}" title="${isFavorite ? '取消收藏' : '收藏'}">
                ${isFavorite ? '❤️' : '🤍'}
            </button>
            <h3>${poem.title}</h3>
            <div class="poem-meta">【${poem.dynasty}】${poem.author}</div>
            <div class="poem-preview">${preview}</div>
        </div>
    `;
}

function setupPoemCardEvents() {
    document.querySelectorAll('.poem-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (!e.target.classList.contains('favorite-btn')) {
                const poemId = parseInt(card.dataset.id);
                showPoemDetail(poemId);
            }
        });
    });

    document.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            e.stopPropagation();
            const poemId = parseInt(btn.dataset.id);
            await toggleFavorite(poemId, btn);
        });
    });
}

async function toggleFavorite(poemId, btn) {
    if (favorites.includes(poemId)) {
        await fetchData('/api/favorite/remove', 'POST', { poem_id: poemId });
        favorites = favorites.filter(id => id !== poemId);
        btn.classList.remove('active');
        btn.textContent = '🤍';
        btn.title = '收藏';
    } else {
        await fetchData('/api/favorite/add', 'POST', { poem_id: poemId });
        favorites.push(poemId);
        btn.classList.add('active');
        btn.textContent = '❤️';
        btn.title = '取消收藏';
    }
    if (document.getElementById('favorites').classList.contains('active')) {
        renderFavorites();
    }
}

async function loadFavorites() {
    favorites = await fetchData('/api/favorites', 'POST', {});
    if (!Array.isArray(favorites)) favorites = [];
}

async function loadNotes() {
    notes = await fetchData('/api/notes', 'POST', {});
    if (typeof notes !== 'object') notes = {};
}

function setupModal() {
    const modal = document.getElementById('poem-modal');
    const closeBtn = document.querySelector('.close');
    closeBtn.addEventListener('click', () => modal.classList.remove('show'));
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('show');
    });
}

function showPoemDetail(poemId) {
    const poem = allPoems.find(p => p.id === poemId);
    if (!poem) return;
    currentPoem = poem;

    const modal = document.getElementById('poem-modal');
    const content = document.getElementById('modal-poem-content');
    const isFavorite = favorites.includes(poemId);
    const note = notes[poemId] || '';

    content.innerHTML = `
        <h2>${poem.title}</h2>
        <div class="poem-meta">【${poem.dynasty}】${poem.author}</div>
        <div class="poem-content">${poem.content.replace(/\n/g, '<br>')}</div>
        
        <div class="poem-section">
            <h4>📖 注释</h4>
            <p>${poem.annotation}</p>
        </div>
        
        <div class="poem-section">
            <h4>📝 译文</h4>
            <p>${poem.translation}</p>
        </div>
        
        ${poem.themes ? `
        <div class="poem-section">
            <h4>🏷️ 标签</h4>
            <p>${poem.themes.map(t => `<span style="display:inline-block;background:#d2b48c;color:#fff;padding:4px 12px;border-radius:15px;margin-right:8px;font-size:0.85rem;">${t}</span>`).join('')}</p>
        </div>` : ''}
        
        <div class="poem-section">
            <button class="primary-btn" id="modal-favorite-btn" style="margin-right:10px;">
                ${isFavorite ? '❤️ 取消收藏' : '🤍 收藏'}
            </button>
        </div>
        
        <div class="note-section">
            <h4>📓 我的笔记</h4>
            <textarea id="note-textarea" placeholder="在这里记录您的感悟...">${note}</textarea>
            <button class="primary-btn" id="save-note-btn">保存笔记</button>
        </div>
    `;

    document.getElementById('modal-favorite-btn').addEventListener('click', async () => {
        await toggleFavorite(poemId, document.getElementById('modal-favorite-btn'));
    });

    document.getElementById('save-note-btn').addEventListener('click', async () => {
        const noteText = document.getElementById('note-textarea').value;
        await fetchData('/api/note/save', 'POST', { poem_id: poemId, note: noteText });
        notes[poemId] = noteText;
        alert('笔记已保存！');
    });

    modal.classList.add('show');
}

function renderFavorites() {
    const grid = document.getElementById('favorites-grid');
    const favPoems = allPoems.filter(p => favorites.includes(p.id));
    if (favPoems.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #888;">还没有收藏的诗词，快去收藏您喜欢的诗词吧！</p>';
        return;
    }
    grid.innerHTML = favPoems.map(poem => createPoemCard(poem)).join('');
    setupPoemCardEvents();
}

function setupPractice() {
    document.getElementById('random-poem-btn').addEventListener('click', generatePractice);
}

async function generatePractice() {
    const poem = await fetchData('/api/poem/random');
    currentPracticePoem = poem;
    
    const poemCard = document.getElementById('practice-poem');
    poemCard.innerHTML = `
        <h3 style="color:#8b4513;margin-bottom:8px;">${poem.title}</h3>
        <div class="poem-meta">【${poem.dynasty}】${poem.author}</div>
    `;

    const lines = poem.content.split('\n');
    blanksData = [];
    let practiceHTML = '<div class="blank-practice">';

    lines.forEach((line, lineIndex) => {
        const chars = line.split('');
        const blankCount = Math.max(1, Math.floor(chars.length * 0.3));
        const blankPositions = [];
        while (blankPositions.length < blankCount) {
            const pos = Math.floor(Math.random() * chars.length);
            if (!blankPositions.includes(pos) && chars[pos] !== '，' && chars[pos] !== '。' && chars[pos] !== '、' && chars[pos] !== '？' && chars[pos] !== '！') {
                blankPositions.push(pos);
            }
        }
        blankPositions.sort((a, b) => a - b);

        let lineHTML = '';
        let blankIndex = 0;
        chars.forEach((char, charIndex) => {
            if (blankPositions.includes(charIndex)) {
                lineHTML += `<input type="text" class="blank-input" data-line="${lineIndex}" data-pos="${charIndex}" maxlength="1" />`;
                blanksData.push({ lineIndex, charIndex, correct: char });
            } else {
                lineHTML += char;
            }
        });
        practiceHTML += lineHTML + '<br>';
    });

    practiceHTML += '</div>';
    practiceHTML += '<button class="primary-btn" id="check-answer-btn">检查答案</button>';
    practiceHTML += '<div id="practice-result"></div>';

    document.getElementById('practice-area').innerHTML = practiceHTML;

    document.getElementById('check-answer-btn').addEventListener('click', checkPracticeAnswers);

    const inputs = document.querySelectorAll('.blank-input');
    inputs.forEach((input, index) => {
        input.addEventListener('input', (e) => {
            if (e.target.value && index < inputs.length - 1) {
                inputs[index + 1].focus();
            }
        });
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && !e.target.value && index > 0) {
                inputs[index - 1].focus();
            }
        });
    });
}

async function checkPracticeAnswers() {
    const inputs = document.querySelectorAll('.blank-input');
    let userAnswer = '';
    const lines = currentPracticePoem.content.split('\n');
    
    let inputIndex = 0;
    lines.forEach((line, lineIndex) => {
        const chars = line.split('');
        chars.forEach((char, charIndex) => {
            const isBlank = blanksData.some(b => b.lineIndex === lineIndex && b.charIndex === charIndex);
            if (isBlank && inputIndex < inputs.length) {
                userAnswer += inputs[inputIndex].value || '□';
                inputIndex++;
            } else {
                userAnswer += char;
            }
        });
        if (lineIndex < lines.length - 1) userAnswer += '\n';
    });

    const result = await fetchData('/api/practice/check', 'POST', {
        answer: userAnswer,
        correct: currentPracticePoem.content
    });

    const resultDiv = document.getElementById('practice-result');
    const accuracy = (result.accuracy * 100).toFixed(1);
    
    let resultClass = result.is_complete ? '' : 'error';
    let message = result.is_complete 
        ? '🎉 太棒了！全部正确！' 
        : `您答对了 ${result.correct_count}/${result.total_count} 个字，正确率：${accuracy}%`;
    
    resultDiv.innerHTML = `<div class="practice-result ${resultClass}">${message}</div>`;

    inputs.forEach((input, idx) => {
        const blank = blanksData[idx];
        const userChar = input.value;
        const isCorrect = normalizeText(userChar) === normalizeText(blank.correct);
        input.classList.remove('correct', 'incorrect');
        if (userChar) {
            input.classList.add(isCorrect ? 'correct' : 'incorrect');
        }
    });

    if (!result.is_complete) {
        setTimeout(() => {
            if (confirm('是否查看正确答案？')) {
                showCorrectAnswers();
            }
        }, 1000);
    }
}

function showCorrectAnswers() {
    const inputs = document.querySelectorAll('.blank-input');
    inputs.forEach((input, idx) => {
        const blank = blanksData[idx];
        input.value = blank.correct;
        input.classList.remove('incorrect');
        input.classList.add('correct');
    });
}

function setupCreateTool() {
    document.getElementById('check-pingze-btn').addEventListener('click', checkPingze);
}

async function checkPingze() {
    const text = document.getElementById('create-input').value;
    if (!text.trim()) {
        alert('请输入诗词内容');
        return;
    }

    const result = await fetchData('/api/pingze', 'POST', { text });
    const resultDiv = document.getElementById('pingze-result');
    
    resultDiv.innerHTML = '';
    
    result.forEach(item => {
        if (item.char === '\n') {
            resultDiv.appendChild(document.createElement('br'));
        } else if (item.char === '，' || item.char === '。' || item.char === '、' || item.char === '？' || item.char === '！') {
            resultDiv.appendChild(document.createTextNode(item.char));
        } else {
            const span = document.createElement('span');
            span.classList.add('pingze-char');
            
            let pzText = '?';
            if (item.pingze === '平') {
                span.classList.add('pingze-ping');
                pzText = '平';
            } else if (item.pingze === '仄') {
                span.classList.add('pingze-ze');
                pzText = '仄';
            } else {
                span.classList.add('pingze-unknown');
            }
            
            span.dataset.pinyin = item.pinyin || '未知';
            
            const charText = document.createTextNode(item.char);
            span.appendChild(charText);
            
            const sub = document.createElement('sub');
            sub.style.fontSize = '0.6em';
            sub.textContent = pzText;
            span.appendChild(sub);
            
            resultDiv.appendChild(span);
        }
    });
}

const COUPLET_UPPERS = [
    "春回大地花争艳",
    "福满人间喜满堂",
    "风调雨顺农家乐",
    "国泰民安盛世春",
    "书山有路勤为径",
    "学海无涯苦作舟",
    "明月松间照",
    "清泉石上流",
    "两个黄鹂鸣翠柳",
    "一行白鹭上青天",
    "海内存知己",
    "天涯若比邻",
    "欲穷千里目",
    "更上一层楼",
    "飞流直下三千尺",
    "疑是银河落九天",
    "春蚕到死丝方尽",
    "蜡炬成灰泪始干",
    "山重水复疑无路",
    "柳暗花明又一村"
];

function setupCoupletGame() {
    document.getElementById('generate-couplet-btn').addEventListener('click', generateCouplet);
    document.getElementById('check-couplet-btn').addEventListener('click', checkCouplet);
}

function generateCouplet() {
    const upper = COUPLET_UPPERS[Math.floor(Math.random() * COUPLET_UPPERS.length)];
    document.getElementById('upper-couplet').textContent = upper;
    document.getElementById('lower-couplet-input').value = '';
    document.getElementById('couplet-result').innerHTML = '';
}

async function checkCouplet() {
    const upper = document.getElementById('upper-couplet').textContent;
    const lower = document.getElementById('lower-couplet-input').value.trim();
    
    if (!upper || !lower) {
        alert('请先生成上联并输入下联');
        return;
    }

    const result = await fetchData('/api/couplet/check', 'POST', { upper, lower });
    
    let messages = [];
    let allOk = true;

    if (!result.length_match) {
        messages.push(`❌ 字数不匹配：上联${result.upper_length}字，下联${result.lower_length}字`);
        allOk = false;
    } else {
        messages.push(`✅ 字数匹配：${result.upper_length}字`);
    }

    if (result.is_empty_word) {
        messages.push(`❌ 下联末字不宜用虚词：「${result.lower_end_char}」`);
        allOk = false;
    }

    if (result.upper_end_pingze && result.lower_end_pingze) {
        if (result.pingze_ok) {
            messages.push(`✅ 平仄相对：上联末字「${upper[upper.length-1]}」为${result.upper_end_pingze}，下联末字「${lower[lower.length-1]}」为${result.lower_end_pingze}`);
        } else {
            messages.push(`❌ 平仄不相对：上联末字「${upper[upper.length-1]}」为${result.upper_end_pingze}，下联末字「${lower[lower.length-1]}」为${result.lower_end_pingze}，应平仄相反`);
            allOk = false;
        }
    } else {
        messages.push('⚠️ 平仄信息不足，无法检查平仄');
    }

    if (allOk) {
        messages.push('🎉 对联基本工整！');
    }

    const resultDiv = document.getElementById('couplet-result');
    resultDiv.className = 'couplet-result ' + (allOk ? '' : 'error');
    resultDiv.innerHTML = messages.map(m => `<p>${m}</p>`).join('');
}

function setupPoets() {
    document.getElementById('back-to-poets').addEventListener('click', () => {
        document.getElementById('poet-detail').classList.remove('active');
        document.getElementById('poets').classList.add('active');
        document.querySelector('[data-tab="poets"]').classList.add('active');
    });
}

function renderPoets() {
    const grid = document.getElementById('poets-grid');
    grid.innerHTML = allPoets.map(poet => `
        <div class="poet-card" data-name="${poet.name}">
            <div class="poet-avatar">${poet.name[0]}</div>
            <h3>${poet.name}</h3>
            <div class="poet-dynasty">${poet.dynasty}代</div>
            ${poet.title ? `<div class="poet-title">${poet.title}</div>` : ''}
        </div>
    `).join('');

    document.querySelectorAll('.poet-card').forEach(card => {
        card.addEventListener('click', () => {
            showPoetDetail(card.dataset.name);
        });
    });
}

async function showPoetDetail(name) {
    const poet = await fetchData(`/api/poet?name=${encodeURIComponent(name)}`);
    if (!poet || poet.error) {
        alert('诗人信息加载失败');
        return;
    }

    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    document.getElementById('poet-detail').classList.add('active');

    const content = document.getElementById('poet-detail-content');
    content.innerHTML = `
        <div class="poet-detail">
            <div class="poet-detail-header">
                <div class="poet-detail-avatar">${poet.name[0]}</div>
                <div class="poet-detail-info">
                    <h2>${poet.name}</h2>
                    <div class="poet-lifespan">${poet.birth_year || '不详'} - ${poet.death_year || '不详'}</div>
                    <div class="poet-titles">
                        <span class="poet-title-tag">${poet.dynasty}代</span>
                        ${poet.style_name ? `<span class="poet-title-tag">字：${poet.style_name}</span>` : ''}
                        ${poet.hao ? `<span class="poet-title-tag">号：${poet.hao}</span>` : ''}
                        ${poet.title ? `<span class="poet-title-tag">${poet.title}</span>` : ''}
                    </div>
                </div>
            </div>
            
            <div class="poet-bio">${poet.bio}</div>
            
            <div class="poet-works">
                <h3>馆藏作品（${poet.works.length}首）</h3>
                <ul class="poet-works-list">
                    ${poet.works.map(work => `
                        <li data-id="${work.id}">
                            <strong>${work.title}</strong>
                            <div style="color:#888;font-size:0.9rem;margin-top:5px;">${work.content.split('\n')[0]}...</div>
                        </li>
                    `).join('')}
                </ul>
            </div>
        </div>
    `;

    content.querySelectorAll('.poet-works-list li').forEach(li => {
        li.addEventListener('click', () => {
            showPoemDetail(parseInt(li.dataset.id));
        });
    });
}

document.addEventListener('DOMContentLoaded', init);
