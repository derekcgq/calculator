// ===== Full report 命书 (EN / 中文) =====
// A 12-part destiny report: every term is explained first, then the chart is read area by area, then advice.
// Built from the same STATE as the other tabs; text is rule-based.

const RP_PY = (s) => { const i = STEMS.indexOf(s); return i >= 0 ? STEM_PY[i] : BR_PY[BRANCHES.indexOf(s)]; };
const RP_GROUP_ORDER = ['peer', 'output', 'wealth', 'officer', 'resource'];
const RP_REL = {peer: ['Same element', '同类'], output: ['What I produce', '我生'], wealth: ['What I control', '我克'], officer: ['What controls me', '克我'], resource: ['What supports me', '生我']};
const RP_GOD = {
  比肩: ['self, peers, independence', '自己、同辈、自立'],
  劫财: ['friends, competition, drive to win; money easily shared away', '朋友、竞争、好胜；钱容易被分走'],
  食神: ['enjoyment, good food, gentle talent; for a woman, children', '享受、口福、温和的才华；女命也代表子女'],
  伤官: ['talent, eloquence, expression; dislikes being controlled', '才华、口才、表达；不喜欢被管'],
  偏财: ['business, investment, windfalls; for a man, romance', '生意、投资、意外之财；男命也代表情缘'],
  正财: ['steady income and savings; for a man, the wife star', '稳定收入、积蓄；男命的"妻星"'],
  七杀: ['pressure, challenge, power; for a woman, a lover/husband star', '压力、挑战、权力；女命的"情人/丈夫星"'],
  正官: ['rules, status, reputation; for a woman, the husband star', '规矩、地位、名声；女命的"丈夫星"'],
  偏印: ['intuition, unconventional learning, solitude', '直觉、偏门学问、独处'],
  正印: ['benefactors, learning, credentials, mother', '贵人、学习、学历、母亲'],
};
const RP_GOD_SHORT = {
  比肩: ['independence and peers', '自立、同辈'], 劫财: ['competition; money flows out easily', '竞争；钱容易流出'],
  食神: ['enjoyment and creativity', '享受、创意'], 伤官: ['talent and expression; watch your words', '才华表达；说话要留余地'],
  偏财: ['business and windfall chances', '生意与偏财机会'], 正财: ['steady income', '稳定收入'],
  七杀: ['pressure and challenge', '压力与挑战'], 正官: ['status, recognition and rules', '地位、认可、规矩'],
  偏印: ['intuition, study and solitude', '直觉、学习、独处'], 正印: ['support, benefactors and learning', '贵人、支持、学习'],
};
const RP_STEM_IMG = {甲: ['a tall tree', '参天大树'], 乙: ['flowers, grass and vines', '花草藤蔓'], 丙: ['the sun', '太阳'], 丁: ['a candle or lamp', '烛光灯火'], 戊: ['a mountain', '高山'], 己: ['garden soil', '田园之土'], 庚: ['a sword or raw metal', '刀剑、大块的金属'], 辛: ['jewellery and fine metal', '珠宝首饰'], 壬: ['the sea or a great river', '大江大海'], 癸: ['rain and dew', '雨露']};
const RP_BR_IMG = {子: ['deep winter water', '隆冬之水'], 丑: ['cold, damp winter earth', '冬天湿冷的泥土'], 寅: ['early-spring wood', '初春之木'], 卯: ['spring flowers and grass', '春天的花草'], 辰: ['damp spring earth that stores water', '春天的湿土（水库）'], 巳: ['early-summer fire', '初夏之火'], 午: ['blazing midday fire', '正午的烈火'], 未: ['hot, dry late-summer earth', '夏末炎热干燥的土'], 申: ['early-autumn metal', '初秋之金'], 酉: ['refined autumn metal', '深秋的精金'], 戌: ['dry late-autumn earth, the storehouse of Fire', '深秋干燥的土（火库）'], 亥: ['early-winter water', '初冬之水']};
const RP_DM = {
  甲: {s: [['Upright and principled', '正直、有原则'], ['Caring and protective; people lean on you', '有爱心、会保护人，别人愿意依靠你'], ['Ambitious; keeps growing steadily', '有上进心，稳步成长'], ['A natural pillar in a team', '团队里的顶梁柱']], w: [['Stubborn once your mind is set', '认定的事很固执'], ['Dislikes being directed', '不喜欢被安排'], ['Takes on too much for others', '替别人扛太多']], line: ['A tall tree: upright, protective, always growing toward the light.', '一棵大树：正直、能庇护人，始终向着阳光生长。']},
  乙: {s: [['Flexible and adaptable', '灵活、适应力强'], ['Gentle, artistic, good taste', '温柔、有艺术感、品味好'], ['Resilient: always finds a way', '韧性强，总能找到出路'], ['Good at building relationships', '善于经营人际关系']], w: [['Can be indecisive', '有时犹豫不决'], ['Relies on support around you', '比较依赖身边的支持'], ['Worries more than you show', '心里的担心比表现出来的多']], line: ['A flowering vine: bends in the wind but does not break.', '一株花藤：随风弯曲，却不会折断。']},
  丙: {s: [['Warm, generous and open', '热情、大方、坦率'], ['Optimistic and energetic', '乐观、有活力'], ['A natural presence that lifts others', '天生有感染力，能带动别人'], ['Direct and honest', '直接、真诚']], w: [['Impatient', '性急'], ['Overdoes things, then burns out', '用力过猛，容易透支'], ['Dislikes being ignored', '不喜欢被忽视']], line: ['The sun: shines on everyone, needs room to shine.', '太阳：照耀每个人，也需要发光的舞台。']},
  丁: {s: [['Perceptive and detail-minded', '观察细致、心思缜密'], ['Warm in a quiet, steady way', '温暖而内敛'], ['Intelligent; keeps learning', '聪明、终身学习'], ['Strong focus', '专注力强']], w: [['Feelings burn inward and linger', '情绪往心里烧，久久难平'], ['Prone to overwork', '容易过度劳累'], ['Sensitive to criticism', '对批评敏感']], line: ['A candle: bright and warm when sheltered and fuelled.', '一盏烛光：有遮挡、有燃料时，温暖而明亮。']},
  戊: {s: [['Steady, reliable, trustworthy', '稳重、可靠、值得信任'], ['Tolerant and protective', '包容、有保护力'], ['Patient', '有耐心'], ['Keeps calm under pressure', '压力下也能沉住气']], w: [['Slow to change', '不容易改变'], ['Stubborn', '固执'], ['Keeps feelings inside', '心事藏在心里']], line: ['A mountain: solid, calm, a place others rely on.', '一座高山：稳固、沉静，让人可以依靠。']},
  己: {s: [['Nurturing and practical', '会照顾人、务实'], ['Modest and accommodating', '谦和、好相处'], ['A good organiser', '善于统筹安排'], ['Thoughtful', '思虑周到']], w: [['Overthinks', '想太多'], ['Worries', '容易担心'], ['Finds it hard to say no', '不好意思拒绝别人']], line: ['Garden soil: quietly nourishes everything that grows in it.', '田园之土：默默滋养在上面生长的一切。']},
  庚: {s: [['Decisive and brave', '果断、勇敢'], ['Loyal, with a strong sense of justice', '讲义气、有正义感'], ['Action-oriented', '行动力强'], ['Strong-willed', '意志坚定']], w: [['Can be blunt', '说话直'], ['Hard on people', '对人要求严'], ['Impatient', '性急']], line: ['A sword: sharp and strong, at its best when tempered.', '一把宝剑：锋利有力，经过磨炼才最好用。']},
  辛: {s: [['Refined, with high aesthetic standards', '精致、审美眼光高'], ['Principled: keeps promises', '有原则、守承诺'], ['Sensitive and intuitive', '敏感、直觉准'], ['High standards', '标准高']], w: [['Proud; dislikes public criticism', '自尊心强，不喜欢被当众批评'], ['Perfectionist', '追求完美'], ['Holds on to hurt', '受了委屈容易记在心里']], line: ['Fine jewellery: polished outside, sensitive inside, shines when appreciated.', '一件珠宝：外表精致、内心敏感，被欣赏时最闪亮。']},
  壬: {s: [['Intelligent and adaptable', '聪明、适应力强'], ['Broad-minded and tolerant', '心胸开阔、包容'], ['Resourceful', '有办法'], ['Adventurous', '爱闯荡']], w: [['Restless', '静不下来'], ['Hard to pin down', '不容易被看透'], ['Flows around conflict instead of facing it', '遇到冲突会绕开，不正面处理']], line: ['The sea: deep, broad and always moving.', '一片大海：深沉、开阔，永远在流动。']},
  癸: {s: [['Gentle and intuitive', '温柔、直觉强'], ['Imaginative', '想象力丰富'], ['Quietly persistent', '默默坚持'], ['Empathetic', '善解人意']], w: [['Overthinks', '想太多'], ['Moody', '情绪起伏'], ['Keeps worries to yourself', '心事不说出口']], line: ['Rain and dew: soft, quiet, and quietly nourishing everything.', '雨露：轻柔安静，默默滋润万物。']},
};
const RP_EL = [
  {org: ['liver and gallbladder, tendons, eyes', '肝胆、筋骨、眼睛'], col: ['green', '绿色'], dir: ['East', '东方'], ind: ['education, publishing, culture, wellness, plants and agriculture, design', '教育、出版、文化、养生、园艺农业、设计'], act: ['keep learning, read, spend time among trees and greenery', '多学习、多阅读、多接触树木绿植']},
  {org: ['heart, circulation, eyes, blood pressure', '心脏、血液循环、眼睛、血压'], col: ['red, orange, purple', '红、橙、紫色'], dir: ['South', '南方'], ind: ['technology, electronics, energy, media, beauty, food and hospitality', '科技、电子、能源、传媒、美容、餐饮'], act: ['get sunlight, exercise, socialise, express yourself', '多晒太阳、多运动、多社交、多表达自己']},
  {org: ['stomach, spleen, digestion', '脾胃、消化'], col: ['yellow, brown, beige', '黄、棕、米色'], dir: ['the centre, your home base', '中央、本地'], ind: ['property, construction, administration, insurance, agriculture', '房地产、建筑、行政管理、保险、农业'], act: ['keep a routine, build savings habits, garden, stay grounded', '规律作息、养成储蓄习惯、园艺、脚踏实地']},
  {org: ['lungs, respiratory system, skin, large intestine', '肺、呼吸道、皮肤、大肠'], col: ['white, gold, silver', '白、金、银色'], dir: ['West', '西方'], ind: ['finance, law, engineering, machinery, jewellery, precision work', '金融、法律、工程、机械、珠宝、精密行业'], act: ['set clear rules, declutter, practise breathing exercises', '建立秩序、断舍离、练习呼吸']},
  {org: ['kidneys, bladder, hormones, body fluids', '肾、膀胱、荷尔蒙、体液'], col: ['blue, black', '蓝、黑色'], dir: ['North', '北方'], ind: ['trade, logistics, travel, communication, consulting, IT', '贸易、物流、旅游、沟通、咨询、信息科技'], act: ['drink enough water, spend time by the sea or lakes, speak your mind', '多喝水、多去海边湖边、把心里话说出来']},
];
const RP_STYLE = {
  peer: ['independent and self-driven; works best with autonomy or as a partner', '独立自主；适合自己做主或与伙伴合作'],
  output: ['creative and expressive; earns through talent, ideas and skills', '有创意、善表达；靠才华、点子和技能赚钱'],
  wealth: ['practical and results-driven; good with money and opportunities', '务实、重结果；善于理财和把握机会'],
  officer: ['disciplined and responsible; rises within structures and organisations', '有纪律、负责任；适合在体制和组织中晋升'],
  resource: ['a learner and thinker; rises through knowledge, credentials and mentors', '爱学习、善思考；靠知识、学历和贵人上升'],
};
const RP_SPOUSE = {
  peer: [['Your partner is like a friend and an equal; with independence on both sides, the relationship needs conscious balance.', '伴侣像朋友、像伙伴；两人都独立，关系需要用心平衡。']],
  output: [['Warmth, enjoyment and children are central at home; you speak freely there, sometimes too directly.', '家里重视温暖、享受和子女；你在家里说话直接，有时太快太直。']],
  wealth: [['A practical, resourceful partner; money and lifestyle matter in the marriage.', '伴侣务实、有办法；婚姻中重视经济与生活品质。'], ['Your wife star sits in your Spouse Palace: an attractive, capable, practical partner, and marriage tied to money and lifestyle. Romance comes easily, so keep clear boundaries.', '妻星坐夫妻宫：伴侣有魅力、能干、务实，婚姻与金钱生活紧密相连。异性缘好，要守好界线。']],
  officer: [['Your husband star sits in your Spouse Palace: a capable, strong partner. Love brings protection and also pressure.', '夫星坐夫妻宫：伴侣能干、强势。感情带来保护，也带来压力。'], ['A partner with standards and authority; marriage brings structure and some pressure.', '伴侣有原则、有主见；婚姻带来规矩，也带来压力。']],
  resource: [['A caring, supportive partner; you look for security and understanding, and need time before you fully open up.', '伴侣体贴、支持你；你重视安全感和理解，需要时间才能完全敞开心扉。']],
};
const RP_SIHUA = {甲: ['廉贞', '破军', '武曲', '太阳'], 乙: ['天机', '天梁', '紫微', '太阴'], 丙: ['天同', '天机', '文昌', '廉贞'], 丁: ['太阴', '天同', '天机', '巨门'], 戊: ['贪狼', '太阴', '右弼', '天机'], 己: ['武曲', '贪狼', '天梁', '文曲'], 庚: ['太阳', '武曲', '太阴', '天同'], 辛: ['巨门', '太阳', '文曲', '文昌'], 壬: ['天梁', '紫微', '左辅', '武曲'], 癸: ['破军', '巨门', '太阴', '贪狼']};
const RP_STAR = {紫微: ['leadership and dignity', '领导力与尊贵'], 天机: ['intellect, planning and adaptability', '头脑、规划与变通'], 太阳: ['generosity, visibility and male benefactors', '慷慨、曝光与男性贵人'], 武曲: ['money, decisiveness and execution', '理财、果断与执行力'], 天同: ['contentment, ease and emotional comfort', '知足、安逸与情绪舒适'], 廉贞: ['charisma, intensity and relationships', '魅力、强烈情感与人际关系'], 天府: ['stability and conservation', '稳定与守成'], 太阴: ['nurturing, home, property and security', '温柔、家庭、房产与安全感'], 贪狼: ['desire, versatility and charm', '欲望、多才与魅力'], 巨门: ['speech, persuasion and analysis', '口才、说服力与分析'], 天相: ['assistance, fairness and image', '辅佐、公正与形象'], 天梁: ['protection, mentoring and resolving trouble', '庇护、指导与化解难题'], 七杀: ['pioneering and independence', '开创与独立'], 破军: ['change, renewal and breakthroughs', '变革、更新与突破'], 文昌: ['study, writing and credentials', '读书、文书与学历'], 文曲: ['eloquence, the arts and networking', '口才、才艺与人脉'], 左辅: ['steady support from helpers', '稳定的助力'], 右弼: ['flexible help from others', '灵活的帮助']};
const RP_MUT = {
  禄: [['Prosperity', '化禄'], (k) => L(`blessings and income flow through ${k}.`, `福气与财源来自${k}。`)],
  权: [['Authority', '化权'], (k) => L(`gives you real ability and authority in ${k}.`, `让你在${k}方面有能力和权威。`)],
  科: [['Fame', '化科'], (k) => L(`brings a good name through ${k}.`, `因${k}而得好名声。`)],
  忌: [['Obstacle', '化忌'], (k) => L(`is a life lesson: attachment or worry around ${k}.`, `是人生课题：在${k}方面容易执着或不安。`)],
};
const RP_AREA = {Year: ['family background', '家庭背景'], Month: ['career and parents', '事业与父母'], Day: ['you and your partner', '你与伴侣'], Hour: ['children and later life', '子女与晚年'], Luck: ['this luck period', '这步大运']};
const RP_TYPE = {combo: ['bond and attachment between ', '牵连、结合：'], clash: ['change or conflict between ', '变动、冲突：'], harm: ['hidden friction between ', '暗中摩擦：']};

const rpE = (e) => L(EL_EN[e], EL[e]);
const rpG = (g) => L(`${TG_EN[g]} ${g}`, g);
const rpGZ = (gz) => L(`${gz} ${RP_PY(gz[0])} ${RP_PY(gz[1])}`, gz);
const rpList = (arr) => `<ul>${arr.map((x) => `<li>${x}</li>`).join('')}</ul>`;
function rpIntName(text) {
  if (LANG !== 'zh') return text;
  const head = text.split(' ')[0];
  const m = text.match(/\(([^)]+)\)/);
  const arrow = text.match(/→ .*?([木火土金水])/);
  const inner = m ? m[1] : '';
  return (inner.startsWith(head) ? inner : head + inner) + (arrow ? '→' + arrow[1] : '') + (text.includes('— full') ? '（全）' : text.includes('— partial') ? '（半）' : '');
}
function rpAreas(pair, skipAnnual) {
  return [...new Set(pair.split(/ × |, /).map((p) => p.trim()).filter((p) => !(skipAnnual && p.includes('流年'))).map((p) => RP_AREA[p] || RP_AREA[p.split(' ')[0]]).filter(Boolean).map((a) => L(a[0], a[1])))];
}
function rpIntPlain(x) {
  const areas = rpAreas(x.pair);
  const uniq = [...new Set(areas)];
  return `<b>${rpIntName(x.text)}</b>${L(': ', '：')}${L(RP_TYPE[x.type][0], RP_TYPE[x.type][1])}${uniq.join(L(' and ', '、'))}${L('.', '。')}`;
}
function rpZodiac(br) {
  const i = BRANCHES.indexOf(br);
  const z = (b) => L(ZODIAC[BRANCHES.indexOf(b)], ZODIAC_ZH[BRANCHES.indexOf(b)]);
  const tri = ['申子辰', '亥卯未', '寅午戌', '巳酉丑'].find((t) => t.includes(br)).split('').filter((c) => c !== br);
  const six = {子: '丑', 丑: '子', 寅: '亥', 亥: '寅', 卯: '戌', 戌: '卯', 辰: '酉', 酉: '辰', 巳: '申', 申: '巳', 午: '未', 未: '午'}[br];
  const harm = {子: '未', 未: '子', 丑: '午', 午: '丑', 寅: '巳', 巳: '寅', 卯: '辰', 辰: '卯', 申: '亥', 亥: '申', 酉: '戌', 戌: '酉'}[br];
  const clash = BRANCHES[(i + 6) % 12];
  return L(`<b>${tri.map(z).join(', ')}</b> (three harmony) and <b>${z(six)}</b> (six harmony) match best; <b>${z(clash)}</b> (clash) and <b>${z(harm)}</b> (harm) need more effort.`,
    `<b>${tri.map(z).join('、')}</b>（三合）、<b>${z(six)}</b>（六合）最合；<b>${z(clash)}</b>（相冲）、<b>${z(harm)}</b>（相害）需多磨合。`);
}
function rpLevel(sc, e) {
  const avg = sc.reduce((a, b) => a + b, 0) / 5;
  if (sc[e] < 0.05) return L('absent', '没有');
  if (sc[e] > avg * 1.5) return L('very strong', '很旺');
  if (sc[e] > avg * 1.1) return L('strong', '旺');
  if (sc[e] < avg * 0.5) return L('weak', '很少');
  return L('moderate', '中等');
}
function rpYearScore(b, gz) {
  const f = b.favourable, u = b.unfavourable;
  const s = (e) => (f.includes(e) ? 1 : u.includes(e) ? -1 : 0);
  let v = s(stemEl(gz[0])) + s(brEl(gz[1])) * 1.2;
  if (b.climate && (stemEl(gz[0]) === b.climate.need || brEl(gz[1]) === b.climate.need)) v += 0.4;
  return v;
}

function reportData() {
  const {bazi: b, inp, zw, qYear} = STATE;
  const dm = b.dm, dmE = b.dmEl, P = b.pillars, male = b.gender === 1;
  const LBL = (p) => L({Year: 'Year', Month: 'Month', Day: 'Day', Hour: 'Hour'}[p.en], PILLAR_ZH[p.en]);
  const S = [];

  // ---- Part 1: the basics
  const gods = STEMS.map((s) => ({s, g: tenGod(dm, s)})).sort((a, c) => RP_GROUP_ORDER.indexOf(TG_GROUP[a.g]) - RP_GROUP_ORDER.indexOf(TG_GROUP[c.g]));
  S.push({t: L('Part 1: The basics', '第一部分：基础知识'), h: `
    <h4>${L('1. What is BaZi (八字 bāzì)?', '1. 什么是八字')}</h4>
    <p>${L('BaZi means "eight characters". The year, month, day and hour of birth are each written as two characters: a Heavenly Stem (天干) on top and an Earthly Branch (地支) below. Each pair is a Pillar (柱), so the four together are the "Four Pillars".', '出生的年、月、日、时，各用两个字表示（上面一个"天干"，下面一个"地支"），每两个字叫一"柱"，合起来叫"四柱八字"。')}</p>
    ${rpList([L('<b>Year pillar</b>: ancestry, family background, childhood (about age 0–16)', '<b>年柱</b>：祖上、家庭背景、童年（约0–16岁）'), L('<b>Month pillar</b>: parents, siblings, career environment, young adulthood (about 17–32)', '<b>月柱</b>：父母、兄弟、事业环境、青年时期（约17–32岁）'), L('<b>Day pillar</b>: the top character is <b>you</b> (the Day Master, 日主); the bottom character is your <b>Spouse Palace</b> (夫妻宫), your partner and marriage (about 33–48)', '<b>日柱</b>：上面的字代表<b>你自己</b>（日主），下面的字叫<b>夫妻宫</b>，代表伴侣和婚姻（约33–48岁）'), L('<b>Hour pillar</b>: children and later life', '<b>时柱</b>：子女、晚年')])}
    <h4>${L('2. Heavenly Stems and Earthly Branches', '2. 天干与地支')}</h4>
    <p>${L('<b>10 Heavenly Stems</b>: 甲 Jia, 乙 Yi (Wood) · 丙 Bing, 丁 Ding (Fire) · 戊 Wu, 己 Ji (Earth) · 庚 Geng, 辛 Xin (Metal) · 壬 Ren, 癸 Gui (Water). In each pair the first is Yang, the second Yin.', '<b>十天干</b>：甲、乙（木）· 丙、丁（火）· 戊、己（土）· 庚、辛（金）· 壬、癸（水）。前一个为阳，后一个为阴。')}</p>
    <p>${L('<b>12 Earthly Branches</b>: ', '<b>十二地支</b>：')}${BRANCHES.map((z, i) => `${z}${L(' ' + BR_PY[i], '')}（${rpE(BR_EL[i])}）`).join(L(', ', ' '))}</p>
    <p>${L('Each Branch also holds hidden Stems inside it, called <b>Hidden Stems</b> (藏干).', '每个地支里面还"藏"着天干，叫<b>藏干</b>。')}</p>
    <h4>${L('3. The Five Elements (五行)', '3. 五行生克')}</h4>
    ${rpList([L('<b>Producing</b>: Wood feeds Fire → Fire makes Earth → Earth bears Metal → Metal carries Water → Water nourishes Wood', '<b>相生</b>：木生火 → 火生土 → 土生金 → 金生水 → 水生木'), L('<b>Controlling</b>: Wood breaks Earth, Earth dams Water, Water puts out Fire, Fire melts Metal, Metal cuts Wood', '<b>相克</b>：木克土、土克水、水克火、火克金、金克木')])}
    <h4>${L('4. The Ten Gods (十神): how each character relates to you', '4. 十神：每个字和"你"的关系')}</h4>
    <p>${L(`With your Day Master (${dm} ${RP_PY(dm)} ${EL_EN[dmE]}) at the centre, every other character takes one of ten roles:`, `以日主（${dm}${EL[dmE]}）为中心，其他字按生克关系分成十种角色：`)}</p>
    <table class="ln"><tr><th>${L('Ten God', '十神')}</th><th>${L(`For ${dm}`, `对${dm}来说`)}</th><th>${L('Relationship', '关系')}</th><th>${L('Represents', '代表')}</th></tr>
    ${gods.map((x) => `<tr><td>${rpG(x.g)}</td><td>${x.s}</td><td>${L(RP_REL[TG_GROUP[x.g]][0], RP_REL[TG_GROUP[x.g]][1])}</td><td>${L(RP_GOD[x.g][0], RP_GOD[x.g][1])}</td></tr>`).join('')}</table>
    <h4>${L('5. Common terms', '5. 常用术语')}</h4>
    ${rpList([L('<b>Combination (合)</b>: attraction and bonding: affinity, cooperation, attachment', '<b>合</b>：互相吸引、结合，代表缘分、合作、牵绊'), L('<b>Clash (冲)</b>: head-on collision: change, conflict, moving', '<b>冲</b>：正面对撞，代表变动、冲突、搬迁'), L('<b>Punishment (刑)</b>: mutual harm: disputes, legal issues, health', '<b>刑</b>：互相伤害，代表是非、官司、健康问题'), L('<b>Harm (害)</b>: hidden friction: misunderstandings', '<b>害</b>：暗中不和，代表误会、小人'), L('<b>Luck Pillar (大运)</b>: your fortune cycle, changing every 10 years', '<b>大运</b>：每十年换一次的运势'), L('<b>Annual Pillar (流年)</b>: the fortune of each year', '<b>流年</b>：每一年的运势'), L('<b>Favourable element (喜用神)</b>: the element your chart needs most', '<b>喜用神</b>：命中最需要、对你最有利的五行')])}`});

  // ---- Part 2: the chart
  const dayInts = b.interactions;
  S.push({t: L('Part 2: Your chart, character by character', '第二部分：你的八字逐字解读'), h: `
    <table class="ln"><tr><th>${L('Pillar', '柱')}</th><th>${L('Stem', '天干')}</th><th>${L('Branch', '地支')}</th><th>${L('Hidden Stems', '藏干')}</th></tr>
    ${P.map((p, i) => `<tr><td>${LBL(p)}</td><td>${i === 2 ? `<b>${p.gan}</b> ${L('(Day Master)', '（日主）')}` : `${p.gan}${L(' (', '（')}${rpG(p.stemGod)}${L(')', '）')}`}</td><td>${p.zhi}${i === 2 ? L(' (Spouse Palace)', '（夫妻宫）') : ''}</td><td>${p.hidden.map((h) => `${h.stem}${L(' (', '（')}${rpG(h.god)}${L(')', '）')}`).join(L(', ', '、'))}</td></tr>`).join('')}</table>
    ${!b.hourKnown ? `<p class="small muted">${L('Birth time unknown: the Hour pillar is left out rather than guessed.', '出生时间不详：不猜测时柱。')}</p>` : ''}
    ${P.map((p, i) => i === 2 ? `<h4>${L(`Day pillar ${p.gz}: you and your Spouse Palace`, `日柱 ${p.gz}：你本人与夫妻宫`)}</h4>
      ${rpList([L(`<b>${p.gan} ${EL_EN[dmE]} (Day Master)</b>: ${RP_STEM_IMG[p.gan][0]}. ${RP_DM[p.gan].line[0]}`, `<b>${p.gan}${EL[dmE]}（日主）</b>：${RP_STEM_IMG[p.gan][1]}。${RP_DM[p.gan].line[1]}`),
        L(`<b>${p.zhi} (Spouse Palace)</b>: ${RP_BR_IMG[p.zhi][0]}, holding ${p.hidden.map((h) => TG_EN[h.god]).join(', ')}. `, `<b>${p.zhi}（夫妻宫）</b>：${RP_BR_IMG[p.zhi][1]}，藏着${p.hidden.map((h) => h.god).join('、')}。`) + rpSpouseText(b)])}`
      : `<h4>${L(`${LBL(p)} pillar ${p.gz} (${gzName(p.gz)})`, `${LBL(p)} ${p.gz}（${gzName(p.gz)}）`)}</h4>
      <p>${L(`${p.gan} is ${RP_STEM_IMG[p.gan][0]}; ${p.zhi} is ${RP_BR_IMG[p.zhi][0]}. The stem shows <b>${TG_EN[p.stemGod]}</b> (${RP_GOD[p.stemGod][0]}) in your ${RP_AREA[p.en][0]}; the branch holds ${p.hidden.map((h) => TG_EN[h.god]).join(', ')}.`,
        `${p.gan}是${RP_STEM_IMG[p.gan][1]}，${p.zhi}是${RP_BR_IMG[p.zhi][1]}。天干透出<b>${p.stemGod}</b>（${RP_GOD[p.stemGod][1]}），落在${RP_AREA[p.en][1]}；地支藏着${p.hidden.map((h) => h.god).join('、')}。`)}</p>`).join('')}
    <h4>${L('How the pillars interact', '柱与柱之间的关系')}</h4>
    ${dayInts.length ? rpList(dayInts.map(rpIntPlain)) : `<p>${L('No major combinations or clashes between your pillars: a fairly smooth chart.', '各柱之间没有明显的合冲刑害，命局较为平顺。')}</p>`}
    ${b.ho.patterns.length ? rpList(b.ho.patterns.map((x) => L(`<b>${x.name}</b>: ${x.text}`, `<b>${x.name.split(' ')[0]}</b>`))) : ''}`});

  // ---- Part 3: elements
  const sc = b.scores;
  const fav = b.favourable, unf = b.unfavourable;
  S.push({t: L('Part 3: Elements and chart structure', '第三部分：五行与格局'), h: `
    <h4>${L('Element balance', '五行分布')}</h4>
    ${rpList([0, 1, 2, 3, 4].map((e) => L(`<b>${EL_EN[e]}</b> (${RS(roleOf(dm, e))}): ${rpLevel(sc, e)} · ${sc[e].toFixed(1)}`, `<b>${EL[e]}</b>（${RS(roleOf(dm, e))}）：${rpLevel(sc, e)} · ${sc[e].toFixed(1)}`)))}
    <h4>${L('Day Master strength', '日主强弱')}</h4>
    <p>${L(`${dm} ${EL_EN[dmE]} born in the ${P[1].zhi} month. Overall the chart is <b>${b.label.split(' ')[0]}${b.label.split(' ').length > 2 ? ' ' + b.label.split(' ')[1] : ''}</b>. `, `${dm}${EL[dmE]}生在${P[1].zhi}月，整体为<b>${b.label.split(' ').pop()}</b>。`)}${b.strong ? L('You have your own mind, carry pressure well and take responsibility.', '有主见、扛得住压力、能担当。') : L('You need to pace your energy; the right support (learning, rest, good allies) makes all the difference.', '需要量力而行；有对的支持（学习、休息、好伙伴）就能发挥得很好。')}</p>
    ${b.follow ? `<p>${followNote(b)}</p>` : ''}
    ${b.climate ? `<p>${L(b.climate.text, b.climate.need === 1 ? '生于冬季（亥子丑），命局偏寒，无论强弱都喜火来调候。' : '生于夏季（巳午未），命局偏燥热，喜水来调候。')}</p>` : ''}
    <h4>${L('Favourable elements', '喜用神')}</h4>
    ${rpList([L(`<b>Favourable: ${fav.map((e) => `${EL_EN[e]} (${RS(roleOf(dm, e))})`).join(', ')}</b>: ${fav.map((e) => RP(roleOf(dm, e))).join('; ')}`, `<b>喜：${fav.map((e) => `${EL[e]}（${RS(roleOf(dm, e))}）`).join('、')}</b>：${fav.map((e) => RP(roleOf(dm, e))).join('；')}`),
      L(`<b>Unfavourable: ${unf.map((e) => EL_EN[e]).join(', ')}</b>: too much of these tips the chart out of balance`, `<b>忌：${unf.map((e) => EL[e]).join('、')}</b>：太多会让命局失衡`)])}
    <h4>${L('Chart pattern', '格局')}</h4>
    <p><b>${b.structure}</b>${L(` (from the month branch's main energy, ${TG_EN[b.monthGod] || b.monthGod}): `, `（取月令主气${b.monthGod}）：`)}${L(RP_STYLE[TG_GROUP[b.monthGod]][0], RP_STYLE[TG_GROUP[b.monthGod]][1])}${L('.', '。')}</p>`});

  // ---- Part 4: Zi Wei Dou Shu
  const ys = P[0].gan;
  const muts = ['禄', '权', '科', '忌'].map((m, k) => {
    const star = zw.unknown ? RP_SIHUA[ys][k] : (zw.mutLoc[m] ? zw.mutLoc[m].star : RP_SIHUA[ys][k]);
    const pal = !zw.unknown && zw.mutLoc[m] ? zw.mutLoc[m].palace : null;
    const kw = RP_STAR[star] ? L(RP_STAR[star][0], RP_STAR[star][1]) : star;
    return `<b>${star}${L(' in ' + RP_MUT[m][0][0], RP_MUT[m][0][1])}</b>${pal ? L(` (${pal.en} palace ${pal.name})`, `（${pal.name}）`) : ''}${L(': ', '：')}${RP_MUT[m][1](kw)}`;
  });
  S.push({t: L('Part 4: Zi Wei Dou Shu, the Four Transformations', '第四部分：紫微斗数四化'), h: `
    <p>${L('Zi Wei Dou Shu (紫微斗数) is a second Chinese astrology system that reads destiny through stars. The <b>Four Transformations</b> (四化) are set by your birth-year stem and show how fortune flows through your life:', '紫微斗数是另一套命理系统，用星曜来看命运。"<b>四化</b>"由出生年的天干决定，代表一生中运气流动的方向：')}</p>
    ${rpList([L('<b>Prosperity (化禄)</b>: blessings, smoothness, income', '<b>化禄</b>：福气、顺利、财源'), L('<b>Authority (化权)</b>: ability, control, authority', '<b>化权</b>：能力、掌控、权威'), L('<b>Fame (化科)</b>: reputation, benefactors, dignity', '<b>化科</b>：名声、贵人、体面'), L('<b>Obstacle (化忌)</b>: attachment, anxiety, a lesson to work through', '<b>化忌</b>：执着、不安、需要用心化解的课题')])}
    <p><b>${L(`For people born in a ${ys} ${RP_PY(ys)} year:`, `${ys}年生人的四化：`)}</b></p>${rpList(muts)}
    ${zw.unknown ? `<p class="small muted">${L('Without a birth time the 12 palaces cannot be placed, so only the year-stem transformations are shown.', '没有出生时间无法排出十二宫，所以只列出年干四化。')}</p>` : ''}`});

  // ---- Part 5: personality
  const prof = RP_DM[dm];
  const dom = b.dominant[0][0];
  S.push({t: L('Part 5: Personality', '第五部分：性格'), h: `
    <h4>${L('Strengths', '优点')}</h4>${rpList([...prof.s.map((x) => L(x[0], x[1])), L(`Strongest Ten-God group, ${RS(dom)}: ${RP_STYLE[dom][0]}`, `最突出的十神是${RS(dom)}：${RP_STYLE[dom][1]}`)])}
    <h4>${L('Things to watch', '需要留意的地方')}</h4>${rpList([...prof.w.map((x) => L(x[0], x[1])), b.strong ? L('A strong chart can turn stubborn: listen before deciding', '身强的人容易固执：先听再决定') : L('A softer chart can overextend: protect your energy', '身弱的人容易透支：保护好自己的精力'),
      ...b.unfavourable.filter((e) => sc[e] > sc.reduce((a, c) => a + c, 0) / 5 * 1.3).map((e) => L(`Heavy ${EL_EN[e]}: ${e === 4 ? 'overthinking and bottled-up feelings' : e === 2 ? 'worry and getting stuck' : e === 3 ? 'rigidity and competition' : e === 1 ? 'impatience and burnout' : 'restlessness and stubbornness'}`, `${EL[e]}太旺：${e === 4 ? '想太多、心事闷着' : e === 2 ? '多虑、容易卡住' : e === 3 ? '固执、竞争心重' : e === 1 ? '性急、容易透支' : '心浮、固执'}`))])}
    <h4>${L('In one line', '一句话')}</h4><p>${L(prof.line[0], prof.line[1])}</p>`});

  // ---- Part 6: career
  const goodLuck = b.daYun.filter((d) => d.rating === 'Favourable' && d.endYear >= qYear - 10 && d.startAge < 70).slice(0, 3);
  S.push({t: L('Part 6: Career', '第六部分：事业'), h: rpList([
    L(`<b>Good directions</b>: ${fav.slice(0, 2).map((e) => `${RP_EL[e].ind[0]} (${EL_EN[e]})`).join('; ')}`, `<b>适合方向</b>：${fav.slice(0, 2).map((e) => `${RP_EL[e].ind[1]}（${EL[e]}）`).join('；')}`),
    dom === TG_GROUP[b.monthGod] ? L(`<b>Working style</b>: ${RP_STYLE[dom][0]} (your chart structure, ${b.structure}, points the same way)`, `<b>工作方式</b>：${RP_STYLE[dom][1]}（格局${b.structure}也是同一方向）`) : L(`<b>Working style</b>: ${RP_STYLE[dom][0]}; your chart structure (${b.structure}) adds: ${RP_STYLE[TG_GROUP[b.monthGod]][0]}`, `<b>工作方式</b>：${RP_STYLE[dom][1]}；格局（${b.structure}）补充：${RP_STYLE[TG_GROUP[b.monthGod]][1]}`),
    L(`<b>Benefactors</b>: ${fav.includes((dmE + 4) % 5) ? 'mentors, teachers and older people' : fav.includes(dmE) ? 'peers, partners and friends' : 'clients, partners and people you help'}`, `<b>贵人</b>：${fav.includes((dmE + 4) % 5) ? '老师、长辈、前辈' : fav.includes(dmE) ? '同辈、伙伴、朋友' : '客户、合作伙伴和你帮助过的人'}`),
    goodLuck.length ? L(`<b>Career peaks</b>: ${goodLuck.map((d) => `${d.startYear}–${d.endYear} (${d.gz})`).join(', ')}`, `<b>事业高峰</b>：${goodLuck.map((d) => `${d.startYear}–${d.endYear}（${d.gz}运）`).join('、')}`) : '',
  ].filter(Boolean))});

  // ---- Part 7: wealth
  const wE = (dmE + 2) % 5;
  const wealthLuck = b.daYun.filter((d) => d.startAge < 80 && (TG_GROUP[d.stemGod] === 'wealth' || TG_GROUP[d.branchGod] === 'wealth'));
  const robYears = [];
  b.daYun.forEach((d) => d.liuNian.forEach((y) => { if (y.year >= qYear && y.year <= qYear + 10 && (y.stemGod === '劫财' || y.stemGod === '比肩')) robYears.push(y.year); }));
  S.push({t: L('Part 7: Wealth', '第七部分：财运'), h: `
    <h4>${L('Your wealth in the chart', '命中财运特点')}</h4>
    <p>${L(`Your wealth element is <b>${EL_EN[wE]}</b>, which is ${rpLevel(sc, wE)} in your chart. `, `你的财星是<b>${EL[wE]}</b>，在命中${rpLevel(sc, wE)}。`)}${b.strong ? L('A strong chart can carry wealth: you earn well through your own effort.', '身强能担财：靠自己的努力就能赚到钱。') : L('A softer chart does best with steady, well-chosen wealth rather than chasing too much at once.', '身弱的人适合稳健求财，不宜一次追太多。')}${sc[wE] < 0.05 ? L(' With no visible wealth star, money depends heavily on the luck periods.', '命中不见财星，财运主要看大运。') : ''}</p>
    <h4>${L('Wealth across your life', '一生财运走势')}</h4>
    ${wealthLuck.length ? rpList(wealthLuck.map((d) => L(`<b>${d.startYear}–${d.endYear} (${d.gz})</b>: ${TG_EN[d.stemGod]} / ${TG_EN[d.branchGod]}, ${d.rating === 'Favourable' ? '⭐ a strong decade for building wealth' : d.rating === 'Challenging' ? 'money comes with pressure; guard it' : 'mixed; steady effort pays'}`, `<b>${d.startYear}–${d.endYear}（${d.gz}运）</b>：${d.stemGod}/${d.branchGod}，${d.rating === 'Favourable' ? '⭐ 积累财富的好十年' : d.rating === 'Challenging' ? '有财也有压力，需要守财' : '起伏，稳扎稳打有回报'}`))) : `<p>${L('No luck period brings the wealth star directly; income grows through your skills and steady work.', '大运中没有直接走财运的阶段，财富靠技能和稳定工作慢慢累积。')}</p>`}
    <h4>${L('Money reminders', '理财提醒')}</h4>
    ${rpList([robYears.length ? L(`Peer and Rob Wealth years (${robYears.join(', ')}): money flows out easily; limit lending and guarantees`, `比劫年（${robYears.join('、')}）：钱容易流出，少借钱、少担保`) : '', L('Put partnerships and loans in writing', '合伙、借贷要白纸黑字'), L('Favour stable, long-term assets', '以稳定的长期资产为主')].filter(Boolean))}`});

  // ---- Part 8: love
  const dz = P[2].zhi;
  const spGroup = b.spouseStarGroup;
  const loveLuck = b.daYun.filter((d) => d.startAge < 80).map((d) => ({d, hits: d.inter.filter((x) => x.pair.includes('Day'))})).filter((x) => x.hits.length);
  S.push({t: L('Part 8: Love', '第八部分：感情'), h: `
    <h4>${L('Your love code in the chart', '命中感情密码')}</h4>
    ${rpList([L(`<b>Spouse Palace ${dz} (${TG_EN[b.spousePalace]})</b>: `, `<b>夫妻宫 ${dz}（${b.spousePalace}）</b>：`) + rpSpouseText(b),
      L(`<b>Spouse star</b> (${male ? 'Wealth stars for a man' : 'Officer stars for a woman'}): ${b.spouseStarCount ? `appears ${b.spouseStarCount} time(s) in your chart` : 'not visible in your chart, so love depends more on timing and tends to come later but steadier'}`, `<b>${male ? '妻星（男命看财星）' : '夫星（女命看官杀）'}</b>：${b.spouseStarCount ? `命中出现${b.spouseStarCount}次` : '命中不明显，感情要靠大运流年引出，往往来得晚但更稳'}`),
      ...dayInts.filter((x) => x.pair.includes('Day')).map(rpIntPlain)])}
    <h4>${L('The right partner for you', '适合你的伴侣')}</h4>
    ${rpList([L(`Someone who brings ${fav.slice(0, 2).map((e) => EL_EN[e]).join(' and ')} qualities: ${fav.slice(0, 2).map((e) => RP(roleOf(dm, e))).join('; ')}`, `带有${fav.slice(0, 2).map((e) => EL[e]).join('、')}特质的人：${fav.slice(0, 2).map((e) => RP(roleOf(dm, e))).join('；')}`), L('Chinese zodiac: ', '生肖：') + rpZodiac(P[0].zhi)])}
    <h4>${L('Love across your life', '各阶段感情运')}</h4>
    ${loveLuck.length ? rpList(loveLuck.map((x) => `<b>${x.d.startYear}–${x.d.endYear}（${x.d.gz}）</b>${L(': ', '：')}${x.hits.map((h) => rpIntName(h.text)).join(L('; ', '；'))}${L(x.hits.some((h) => h.type === 'clash' || h.type === 'harm') ? ' — the Spouse Palace is stirred: changes at home or in love; choose with clarity.' : ' — the Spouse Palace is bonded: a warm time for love and partnership.', x.hits.some((h) => h.type === 'clash' || h.type === 'harm') ? '——夫妻宫被冲动：家庭或感情有变化，要冷静选择。' : '——夫妻宫被合：感情与合作的好时期。')}`)) : `<p>${L('No luck period clashes your Spouse Palace directly: a fairly steady love life.', '大运没有直接冲动夫妻宫，感情较为平稳。')}</p>`}`});

  // ---- Part 9: health
  const avg = sc.reduce((a, c) => a + c, 0) / 5;
  const hi = [0, 1, 2, 3, 4].filter((e) => sc[e] > avg * 1.4), lo = [0, 1, 2, 3, 4].filter((e) => sc[e] < avg * 0.5);
  S.push({t: L('Part 9: Health', '第九部分：健康'), h: `<p>${L('In Chinese medicine each element links to organs. Watch the elements that are too strong or too weak:', '中医里每个五行对应不同的脏腑。太旺或太弱的五行要多留意：')}</p>
    ${rpList([...hi.map((e) => L(`<b>${RP_EL[e].org[0]}</b> (${EL_EN[e]} very strong${e === dmE ? ', and your own element' : ''})`, `<b>${RP_EL[e].org[1]}</b>（${EL[e]}太旺${e === dmE ? '，也是日主本身的五行' : ''}）`)), ...lo.map((e) => L(`<b>${RP_EL[e].org[0]}</b> (${EL_EN[e]} weak${e === dmE ? ', and your own element' : ''})`, `<b>${RP_EL[e].org[1]}</b>（${EL[e]}偏弱${e === dmE ? '，也是日主本身的五行' : ''}）`)),
      ...([...hi, ...lo].includes(dmE) ? [] : [L(`<b>${RP_EL[dmE].org[0]}</b> (your own element, ${EL_EN[dmE]})`, `<b>${RP_EL[dmE].org[1]}</b>（日主本身的五行：${EL[dmE]}）`)]), L('<b>Sleep and stress</b>: the foundation for everything else', '<b>睡眠与压力</b>：一切健康的基础')])}`});

  // ---- Part 10: luck pillars
  S.push({t: L('Part 10: Luck Pillars, a new cycle every ten years', '第十部分：大运，十年一运'), h: `<p>${L(`Luck Pillars begin at about age ${b.daYun[0].startAge} and change every ten years.`, `大运约从${b.daYun[0].startAge}岁起，每十年换一次。`)}</p>
    <table class="ln"><tr><th>${L('Age', '年龄')}</th><th>${L('Years', '年份')}</th><th>${L('Luck Pillar', '大运')}</th><th>${L('Ten Gods', '十神')}</th><th>${L('Theme', '主题')}</th></tr>
    ${b.daYun.slice(0, 9).map((d) => `<tr${d.startYear <= qYear && qYear <= d.endYear ? ' style="background:#fbf6ec"' : ''}><td>${d.startAge}–${d.endAge}</td><td>${d.startYear}–${d.endYear}</td><td>${rpGZ(d.gz)}</td><td>${L(`${TG_EN[d.stemGod]} / ${TG_EN[d.branchGod]}`, `${d.stemGod}/${d.branchGod}`)}</td><td>${d.rating === 'Favourable' ? '⭐ ' : d.rating === 'Challenging' ? '⚠️ ' : ''}${L(RP_GOD_SHORT[d.stemGod][0], RP_GOD_SHORT[d.stemGod][1])}${d.inter.length ? L('; ', '；') + d.inter.slice(0, 2).map((x) => rpIntName(x.text)).join(L(', ', '、')) : ''}</td></tr>`).join('')}</table>`});

  // ---- Part 11: year by year
  const natal = P.map((p) => ({label: p.en, gan: p.gan, zhi: p.zhi}));
  const years = [];
  b.daYun.forEach((d) => d.liuNian.forEach((y) => { if (y.year >= qYear - 2 && y.year <= qYear + 10) years.push({...y, luck: d}); }));
  const yLines = years.map((y) => {
    const ints = analyseInteractions([...natal, {label: '流年 Annual', gan: y.gz[0], zhi: y.gz[1]}]).filter((x) => x.pair.includes('流年'));
    const v = rpYearScore(b, y.gz);
    const dayHit = ints.filter((x) => x.pair.includes('Day'));
    const spouse = (male ? 'wealth' : 'officer') === TG_GROUP[y.stemGod];
    const flag = dayHit.some((x) => x.type !== 'combo') || v <= -1.2 ? '⚠️ ' : v >= 1.5 ? '⭐ ' : '';
    const notes = [L(RP_GOD_SHORT[y.stemGod][0], RP_GOD_SHORT[y.stemGod][1])];
    if (spouse) notes.push(L(male ? 'the wife star appears: romance and partnership' : 'the husband star appears: romance and partnership', male ? '妻星出现：感情与合作' : '夫星出现：感情与缘分'));
    if (v <= -1.2) notes.push(L('unfavourable elements dominate: pace yourself', '忌神当令：量力而行'));
    ints.forEach((x) => { const a = rpAreas(x.pair, true); notes.push(`${rpIntName(x.text)}${a.length ? `${L(' (', '（')}${a.join(L(', ', '、'))}${L(')', '）')}` : ''}`); });
    if (y.year === y.luck.startYear) notes.push(L(`you enter the ${y.luck.gz} luck period`, `换入${y.luck.gz}大运`));
    return `${flag}<b>${y.year} ${rpGZ(y.gz)}</b> (${L(`${TG_EN[y.stemGod]} / ${TG_EN[y.branchGod]}`, `${y.stemGod}/${y.branchGod}`)})${L(': ', '：')}${notes.join(L('; ', '；'))}`;
  });
  S.push({t: L(`Part 11: Year by year, ${qYear - 2}–${qYear + 10}`, `第十一部分：流年 ${qYear - 2}–${qYear + 10}`), h: rpList(yLines) + `<p class="small muted">${L('⭐ favourable year · ⚠️ year to take care (clash with your Spouse Palace or unfavourable elements)', '⭐ 有利之年 · ⚠️ 需留意之年（冲动夫妻宫或忌神当令）')}</p>`});

  // ---- Part 12: advice
  const goodYears = years.filter((y) => y.year >= qYear && rpYearScore(b, y.gz) >= 1.5).map((y) => y.year).slice(0, 4);
  const careYears = years.filter((y) => y.year >= qYear && rpYearScore(b, y.gz) <= -1.2).map((y) => y.year).slice(0, 4);
  const f1 = fav[0], f2 = fav[1];
  S.push({t: L('Part 12: Advice for you', '第十二部分：给你的建议'), h: `<ol>${[
    L(`<b>Add ${EL_EN[f1]}</b>: ${RP_EL[f1].act[0]}; wear ${RP_EL[f1].col[0]}; the ${RP_EL[f1].dir[0]} direction suits you. ${EL_EN[f1]} is your best "luck-boosting" element.`, `<b>补${EL[f1]}</b>：${RP_EL[f1].act[1]}；多穿${RP_EL[f1].col[1]}；${RP_EL[f1].dir[1]}对你有利。${EL[f1]}是你最好的"开运"元素。`),
    f2 !== undefined ? L(`<b>Add ${EL_EN[f2]}</b>: ${RP_EL[f2].act[0]}; colours ${RP_EL[f2].col[0]}.`, `<b>补${EL[f2]}</b>：${RP_EL[f2].act[1]}；颜色${RP_EL[f2].col[1]}。`) : '',
    L(`<b>Career</b>: ${RP_STYLE[dom][0]}. Fields to consider: ${RP_EL[f1].ind[0]}.`, `<b>事业</b>：${RP_STYLE[dom][1]}。可考虑：${RP_EL[f1].ind[1]}。`),
    L(`<b>Money</b>: ${goodYears.length ? `make the most of ${goodYears.join(', ')}; ` : ''}${careYears.length ? `be conservative in ${careYears.join(', ')}; ` : ''}keep partnerships and loans in writing.`, `<b>理财</b>：${goodYears.length ? `把握${goodYears.join('、')}年；` : ''}${careYears.length ? `${careYears.join('、')}年要保守；` : ''}合伙借贷要白纸黑字。`),
    L('<b>Love</b>: choose a partner who gives back as well as receives; say what hurts instead of carrying it alone.', '<b>感情</b>：选一个懂得付出、也懂得回应的人；心里有委屈要说出来，不要一个人扛。'),
    L(`<b>Health</b>: look after your ${[...hi, ...lo, dmE].slice(0, 2).map((e) => RP_EL[e].org[0].split(',')[0]).join(' and ')}; sleep comes first.`, `<b>健康</b>：多照顾${[...hi, ...lo, dmE].slice(0, 2).map((e) => RP_EL[e].org[1].split('、')[0]).join('和')}；睡眠第一。`),
    L(`<b>Mindset</b>: ${prof.line[0]}`, `<b>心态</b>：${prof.line[1]}`),
  ].filter(Boolean).map((x) => `<li>${x}</li>`).join('')}</ol>
  <p><b>${L('BaZi is a weather forecast, not a command. Your destiny is always in your own hands.', '八字只是天气预报，不是命令。命运始终掌握在自己手里。')}</b></p>`});

  const clock = `${inp.wall[0]}-${pad(inp.wall[1])}-${pad(inp.wall[2])}${b.hourKnown ? ' ' + pad(inp.wall[3]) + ':' + pad(inp.wall[4]) : ''}`;
  const lunar = b.lunar ? L(`lunar ${b.lunar.getYearInGanZhi()} year, month ${Math.abs(b.lunar.getMonth())}, day ${b.lunar.getDay()}`, `农历${b.lunar.getYearInGanZhi()}年${b.lunar.getMonthInChinese()}月${b.lunar.getDayInChinese()}`) : '';
  const placeTxt = (() => { const el = $('#place'); const o = el && el.selectedOptions && el.selectedOptions[0]; return o && o.value ? o.text : ''; })();
  const head = `${inp.name ? `<b>${esc(inp.name)}</b> · ` : ''}${L('Born', '出生')} ${clock}${L(` (${lunar})`, `（${lunar}）`)} · ${placeTxt ? esc(placeTxt) + ' · ' : ''}${L(male ? 'Male' : 'Female', male ? '男' : '女')}<br><span class="small muted">${b.hourKnown ? L('Based on all four pillars.', '本命书以四柱推算。') : L('Based on the year, month and day pillars.', '本命书以年、月、日三柱推算。')}</span>`;
  return {head, sections: S};
}

function rpSpouseText(b) {
  const g = TG_GROUP[b.spousePalace];
  const arr = RP_SPOUSE[g];
  let pick = arr[0];
  if (g === 'wealth') pick = b.gender === 1 ? arr[1] : arr[0];
  if (g === 'officer') pick = b.gender === 1 ? arr[1] : arr[0];
  return L(pick[0], pick[1]);
}

function renderReport() {
  if (!STATE || !$('#tab-report')) return;
  const r = reportData();
  const copyLbl = L('Copy as text', '复制文字'), printLbl = L('Print / save as PDF', '打印 / 存为PDF');
  $('#tab-report').innerHTML = `<div class="reading report"><div class="card"><div class="rh" style="margin-top:0">${L('BaZi Destiny Report', '八字命书')}</div><p>${r.head}</p></div>
    ${r.sections.map((s) => `<div class="card"><div class="rh" style="margin-top:0">${s.t}</div>${s.h}</div>`).join('')}
    <div class="rbtns"><button class="ghost" id="rpcopy">${copyLbl}</button> <button class="ghost" id="rpprint">${printLbl}</button> <span id="rpcopied" class="small muted"></span></div></div>
    <p class="muted small">${L('Generated from the same calculations as the other tabs, using rule-based templates. Treat it as a prompt for reflection, not a prediction.', '与其他页面使用相同的计算，以规则模板生成。仅供参考与自我反思，并非预言。')}</p>`;
  $('#rpcopy').onclick = async () => {
    const txt = $('#tab-report .report').innerText.replace(copyLbl, '').replace(printLbl, '').trim();
    try { await navigator.clipboard.writeText(txt); $('#rpcopied').textContent = L('Copied.', '已复制。'); } catch (e) { $('#rpcopied').textContent = L('Copy not allowed here — select the text manually.', '此处无法复制——请手动选取文字。'); }
  };
  $('#rpprint').onclick = () => {
    const w = window.open('', '_blank');
    if (!w) return;
    const css = [...document.querySelectorAll('style')].map((s) => s.outerHTML).join('');
    w.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${L('BaZi Destiny Report', '八字命书')}</title>${css}<style>body{padding:20px}.rbtns{display:none}</style></head><body>${$('#tab-report .report').outerHTML}</body></html>`);
    w.document.close(); w.focus(); setTimeout(() => w.print(), 300);
  };
}
