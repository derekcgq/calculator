// ===== Full compatibility report 合盘命书 (EN / 中文) =====
// Builds a readable report for the pair shown in the Compatibility tab. Uses the same calculations as the score above it.

const CR_AREA = {Year: ['family and background', '家庭与背景'], Month: ['career and parents', '事业与父母'], Day: ['self and Spouse Palace', '自身与夫妻宫'], Hour: ['children and later life', '子女与晚年'], Luck: ['current luck period', '当前大运']};
const crStars = (x) => { const n = Math.max(1, Math.min(5, Math.round(x))); return '★'.repeat(n) + '☆'.repeat(5 - n); };
const crStarsSigned = (v) => crStars(3 + v * 2);
const CR_SIGNS = [['Capricorn', '摩羯座', 2], ['Aquarius', '水瓶座', 3], ['Pisces', '双鱼座', 4], ['Aries', '白羊座', 1], ['Taurus', '金牛座', 2], ['Gemini', '双子座', 3], ['Cancer', '巨蟹座', 4], ['Leo', '狮子座', 1], ['Virgo', '处女座', 2], ['Libra', '天秤座', 3], ['Scorpio', '天蝎座', 4], ['Sagittarius', '射手座', 1]];
const CR_SIGN_EL = {1: ['fire', '火象'], 2: ['earth', '土象'], 3: ['air', '风象'], 4: ['water', '水象']};
function crSign(m, d) {
  const cut = [20, 19, 21, 20, 21, 21, 23, 23, 23, 23, 22, 22]; // first day of the sign that starts in month m
  let i = m % 12; if (d < cut[m - 1]) i = (i + 11) % 12;
  return CR_SIGNS[i];
}
function crLabel(side, p) { return `${side}·${p}`; }
function crWho(label) {
  const [side, p] = label.split('·');
  const a = CR_AREA[p] || [p, p];
  return side === 'You' ? L(`your ${a[0]}`, `你的${a[1]}`) : L(`their ${a[0]}`, `对方的${a[1]}`);
}
function crInts(A, B, extra = [], bPillars = B.pillars) {
  const list = [...A.pillars.map((p) => ({label: crLabel('You', p.en), gan: p.gan, zhi: p.zhi})), ...bPillars.map((p) => ({label: crLabel('Them', p.en), gan: p.gan, zhi: p.zhi})), ...extra];
  return analyseInteractions(list).filter((x) => x.pair.includes('You·') && x.pair.includes('Them·'));
}
function crIntRow(x) {
  const who = [...new Set(x.pair.split(/ × |, /).map((s) => s.trim()).map(crWho))].join(L(' × ', ' × '));
  const mean = x.type === 'combo' ? L('bond and support', '牵连、助力') : x.type === 'clash' ? L('change or conflict', '变动、冲突') : L('hidden friction', '暗中摩擦');
  return `<tr><td>${rpIntName(x.text)}</td><td>${who}</td><td>${mean}</td></tr>`;
}
function crLuckNow(X, y) { return X.daYun.find((d) => d.startYear <= y && y <= d.endYear); }
function crYear(X, y) {
  let ln = null; X.daYun.forEach((d) => d.liuNian.forEach((n) => { if (n.year === y) ln = n; }));
  if (!ln) return null;
  const natal = X.pillars.map((p) => ({label: p.en, gan: p.gan, zhi: p.zhi}));
  const ints = analyseInteractions([...natal, {label: '流年 Annual', gan: ln.gz[0], zhi: ln.gz[1]}]).filter((x) => x.pair.includes('流年'));
  const v = rpYearScore(X, ln.gz);
  const dayHit = ints.filter((x) => x.pair.includes('Day') && x.type !== 'combo');
  const dayBond = ints.filter((x) => x.pair.includes('Day') && x.type === 'combo');
  const spouse = (X.gender === 1 ? 'wealth' : 'officer') === TG_GROUP[ln.stemGod];
  const notes = [L(RP_GOD_SHORT[ln.stemGod][0], RP_GOD_SHORT[ln.stemGod][1])];
  if (spouse) notes.push(L('partner star appears', '伴侣星出现'));
  dayHit.forEach((x) => notes.push(rpIntName(x.text) + L(' on the Spouse Palace', '冲动夫妻宫')));
  dayBond.forEach((x) => notes.push(rpIntName(x.text) + L(' bonds the Spouse Palace', '合夫妻宫')));
  return {ln, v, flag: dayHit.length || v <= -1.2 ? -1 : v >= 1.5 ? 1 : 0, spouse, notes};
}

function compatReportHtml(r, B, v, all, notime) {
  const A = STATE.bazi, qYear = STATE.qYear;
  const nm = esc(v.name || L('Them', '对方'));
  const gAB = tenGod(A.dm, B.dm), gBA = tenGod(B.dm, A.dm);
  const romantic = v.purpose === 'spouse' || v.purpose === 'lover';
  const fitA = roleOf(A.dm, B.dmEl) === A.spouseStarGroup, fitB = roleOf(B.dm, A.dmEl) === B.spouseStarGroup;
  const BP = notime ? B.pillars.slice(0, 3) : B.pillars;
  const ints = crInts(A, B, [], BP);
  const dayInts = ints.filter((x) => x.pair.includes('Day'));
  const yearInt = pairInteraction(A.pillars[0], B.pillars[0]);
  const ba = elementFit(B, A, !notime), ab = elementFit(A, B, true);
  const S = [];

  // ---- Part 1: at a glance
  const attraction = Math.max(-1, Math.min(1, (fitA ? 0.6 : 0) + (fitB ? 0.6 : 0) + (r.comp.dm || 0) * 0.5 - (romantic ? 0 : 0.2)));
  const comm = Math.max(-1, Math.min(1, 0.2 + dayInts.reduce((s, x) => s + (x.type === 'combo' ? 0.4 : -0.4), 0)));
  const elex = (ba.f + ab.f) / 2;
  let money = 0; if ([gAB, gBA].includes('劫财')) money -= 0.6; if ([gAB, gBA].includes('比肩')) money -= 0.2;
  if (TG_GROUP[gAB] === 'wealth' || TG_GROUP[gBA] === 'wealth') money += 0.3;
  ints.filter((x) => x.pair.includes('Month')).forEach((x) => { money += x.type === 'combo' ? 0.2 : -0.2; });
  money = Math.max(-1, Math.min(1, money));
  const years = []; for (let y = qYear; y <= qYear + 6; y++) { const a = crYear(A, y), b = crYear(B, y); if (a && b) years.push({y, a, b}); }
  const timing = years.length ? Math.max(-1, Math.min(1, years.reduce((s, x) => s + (x.a.flag + x.b.flag) / 2, 0) / years.length * 2)) : 0;
  const rows = [
    [L('Attraction', '吸引力'), attraction, fitA && fitB ? L('Each fits the other\'s partner star: a strong pull', '彼此都是对方的伴侣星：吸引力强') : fitA || fitB ? L('One side fits the other\'s partner star', '一方符合另一方的伴侣星') : L('Attraction rests on other factors than partner stars', '吸引力来自伴侣星以外的因素')],
    [L('Communication', '沟通'), comm, dayInts.length ? L('Links touch the Spouse Palaces directly', '两盘的互动直接触及夫妻宫') : L('No direct links on the Spouse Palaces', '夫妻宫之间没有直接互动')],
    [L('Element exchange', '五行互补'), elex, elex > 0.15 ? L('Each brings what the other needs', '彼此带来对方需要的五行') : elex < -0.15 ? L('Each adds what the other already has too much of', '彼此加重对方已经过多的五行') : L('Neutral exchange', '互补程度一般')],
    [L('Money', '金钱'), money, money < 0 ? L('Competition over resources; needs clear agreements', '资源上有竞争，需要清楚的约定') : L('Money tends to flow; keep it balanced', '财务往来顺畅，注意平衡')],
    [L('Families', '家庭'), yearInt.score, yearInt.notes.length ? yearInt.notes.map((n) => rpIntName(n.x)).join(L('; ', '；')) : L('Backgrounds sit easily together', '家庭背景相处容易')],
    [L(`Timing (${qYear}–${qYear + 6})`, `时机（${qYear}–${qYear + 6}）`), timing, L('See the year-by-year table', '见逐年表')],
  ];
  S.push({t: L('Part 1: At a glance', '第一部分：总览'), h: `<table class="ln"><tr><th>${L('Area', '方面')}</th><th>${L('Rating', '评分')}</th><th>${L('In one line', '一句话')}</th></tr>${rows.map((x) => `<tr><td>${x[0]}</td><td>${crStarsSigned(x[1])}</td><td>${x[2]}</td></tr>`).join('')}</table>
    <p><b>${L('Overall', '总评')}</b>${L(': ', '：')}${r.score} / 100 · ${L(r.verdict, VERDICT_TXT[r.verdict])} ${L(`(as your ${purposeLabel(r.purposeKey)})`, `（作为你的${purposeLabel(r.purposeKey)}）`)}</p>`});

  // ---- Part 2: how to read
  S.push({t: L('Part 2: How to read this report', '第二部分：如何阅读这份报告'), h: `<p>${L('Compatibility in BaZi (合婚) compares two charts on five levels:', '八字合婚从五个层面比较两张命盘：')}</p><ol>${[
    L('<b>Day Master to Day Master</b>: what each person <i>is</i> to the other (their Ten God role)', '<b>日主对日主</b>：彼此在对方命中的角色（十神）'),
    L('<b>Element exchange</b>: whether each supplies the elements the other needs', '<b>五行互补</b>：彼此能否补足对方需要的五行'),
    L('<b>Palace to palace</b>: combinations, clashes, punishments and harms between the two charts, read by the life area they touch', '<b>柱位合冲</b>：两盘之间的合、冲、刑、害，看落在哪个人生领域'),
    L('<b>Spouse stars and Spouse Palaces</b>: whether each fits the other\'s partner signature', '<b>伴侣星与夫妻宫</b>：彼此是否符合对方命中的伴侣特征'),
    L('<b>Timing</b>: how both people\'s luck periods and years line up', '<b>时机</b>：两人的大运与流年如何配合'),
  ].map((x) => `<li>${x}</li>`).join('')}</ol><p>${L('Zi Wei Dou Shu, the Chinese zodiac and Western Sun signs are added as cross-checks.', '另以紫微斗数、生肖与西洋星座作为参照。')}</p>`});

  // ---- Part 3: side by side
  const sA = crSign(STATE.inp.wall[1], STATE.inp.wall[2]), sB = crSign(+v.date.split('-')[1], +v.date.split('-')[2]);
  const lA = crLuckNow(A, qYear), lB = crLuckNow(B, qYear);
  const side = (lab, fa, fb) => `<tr><td>${lab}</td><td>${fa}</td><td>${fb}</td></tr>`;
  const strengthTxt = (X) => L(X.label.split(' ').slice(0, -1).join(' '), X.label.split(' ').pop());
  S.push({t: L('Part 3: The two charts side by side', '第三部分：两张命盘对照'), h: `<table class="ln"><tr><th></th><th>${L('You', '你')}</th><th>${nm}</th></tr>
    ${side(L('Pillars', '八字'), A.pillars.map((p) => p.gz).join(' · '), B.pillars.slice(0, notime ? 3 : 4).map((p) => p.gz).join(' · '))}
    ${side(L('Day Master', '日主'), `${A.dm} ${rpE(A.dmEl)}: ${L(RP_STEM_IMG[A.dm][0], RP_STEM_IMG[A.dm][1])}`, `${B.dm} ${rpE(B.dmEl)}: ${L(RP_STEM_IMG[B.dm][0], RP_STEM_IMG[B.dm][1])}`)}
    ${side(L('Strength', '强弱'), strengthTxt(A), strengthTxt(B))}
    ${side(L('Needs', '喜'), A.favourable.map(rpE).join(L(', ', '、')), B.favourable.map(rpE).join(L(', ', '、')))}
    ${side(L('Too much of', '忌'), A.unfavourable.map(rpE).join(L(', ', '、')), B.unfavourable.map(rpE).join(L(', ', '、')))}
    ${side(L('Spouse Palace', '夫妻宫'), `${A.pillars[2].zhi} (${rpG(A.spousePalace)})`, `${B.pillars[2].zhi} (${rpG(B.spousePalace)})`)}
    ${side(L('Zodiac', '生肖'), L(ZODIAC[BRANCHES.indexOf(A.pillars[0].zhi)], ZODIAC_ZH[BRANCHES.indexOf(A.pillars[0].zhi)]), L(ZODIAC[BRANCHES.indexOf(B.pillars[0].zhi)], ZODIAC_ZH[BRANCHES.indexOf(B.pillars[0].zhi)]))}
    ${side(L('Sun sign', '星座'), L(sA[0], sA[1]), L(sB[0], sB[1]))}
    ${side(L('Current luck period', '当前大运'), lA ? `${lA.gz} (${lA.startYear}–${lA.endYear})` : '—', lB ? `${lB.gz} (${lB.startYear}–${lB.endYear})` : '—')}</table>`});

  // ---- Part 4: how you see each other
  const roleZh = (g) => (typeof GOD_ROLE_ZH !== 'undefined' && GOD_ROLE_ZH[g]) || '';
  const fitTxt = (fit, whose) => fit ? L(`, which is exactly the partner star in ${whose} chart`, `，正好是${whose === 'your' ? '你' : '对方'}命中的伴侣星`) : '';
  const both = TG_GROUP[gAB] === 'wealth' && TG_GROUP[gBA] === 'officer' || TG_GROUP[gAB] === 'officer' && TG_GROUP[gBA] === 'wealth';
  S.push({t: L('Part 4: How you see each other', '第四部分：你们如何看待彼此'), h: `
    <h4>${L(`To you, ${nm} is ${TG_EN[gAB]} (${gAB})`, `对你来说，${nm}是${gAB}`)}</h4><p>${L(GOD_ROLE[gAB], roleZh(gAB))}${fitTxt(fitA, 'your')}${L('.', '。')}</p>
    <h4>${L(`To ${nm}, you are ${TG_EN[gBA]} (${gBA})`, `对${nm}来说，你是${gBA}`)}</h4><p>${L(GOD_ROLE[gBA], roleZh(gBA))}${fitTxt(fitB, 'their')}${L('.', '。')}</p>
    <h4>${L('What this means', '这代表什么')}</h4><p>${both ? L('A classic strong-attraction pairing (财杀相配): one is drawn to provide, the other is drawn to strength. The risk is that it settles into one side giving and the other receiving. It works best when both give back.', '经典的强吸引组合（财杀相配）：一方想付出、照顾，另一方被对方的强势吸引。风险是变成一方给、一方收。双方都愿意回馈时最好。')
      : TG_GROUP[gAB] === 'peer' ? L('You meet as equals: easy understanding, but you may compete for the same space or resources.', '你们是平起平坐的关系：容易理解彼此，但可能争同样的空间或资源。')
      : TG_GROUP[gAB] === 'resource' || TG_GROUP[gBA] === 'resource' ? L('One supports and nurtures the other: comforting, as long as support flows both ways over time.', '一方支持、照顾另一方：很温暖，但长期来看支持要双向流动。')
      : TG_GROUP[gAB] === 'output' || TG_GROUP[gBA] === 'output' ? L('One draws out the other\'s expression and creativity: lively and stimulating, but energy can flow mostly one way.', '一方激发另一方的表达与创意：有活力、有火花，但能量容易单向流动。')
      : L('One side brings structure or pressure to the other: growth through challenge, with care needed so it doesn\'t feel controlling.', '一方给另一方规矩或压力：在挑战中成长，但要注意不要变成控制。')}</p>`});

  // ---- Part 5: element exchange
  const scA = elementScores(A.pillars), scB = elementScores(notime ? B.pillars.slice(0, 3) : B.pillars);
  const gives = (sc, X) => X.favourable.filter((e) => sc[e] >= 0.8).map((e) => `${rpE(e)}${L(' (', '（')}${rpLevel(sc, e)}${L(')', '）')}`);
  const combo = [0, 1, 2, 3, 4].map((e) => scA[e] + scB[e]);
  const heavy = combo.indexOf(Math.max(...combo));
  S.push({t: L('Part 5: Element exchange', '第五部分：五行互补'), h: `${rpList([
    L(`<b>What ${nm} gives you</b>: ${gives(scB, A).join(', ') || 'little of what you need'}. You need ${A.favourable.map(rpE).join(', ')}.`, `<b>${nm}带给你</b>：${gives(scB, A).join('、') || '你需要的不多'}。你需要${A.favourable.map(rpE).join('、')}。`),
    L(`<b>What you give ${nm}</b>: ${gives(scA, B).join(', ') || 'little of what they need'}. They need ${B.favourable.map(rpE).join(', ')}.`, `<b>你带给${nm}</b>：${gives(scA, B).join('、') || '对方需要的不多'}。对方需要${B.favourable.map(rpE).join('、')}。`),
    L(`<b>Together</b> the two charts hold the most <b>${EL_EN[heavy]}</b>: for you it is ${RS(roleOf(A.dm, heavy))}, for ${nm} it is ${RS(roleOf(B.dm, heavy))}${A.unfavourable.includes(heavy) || B.unfavourable.includes(heavy) ? ', and it is already too much for at least one of you' : ''}.`, `<b>合起来</b>两盘最多的是<b>${EL[heavy]}</b>：对你是${RS(roleOf(A.dm, heavy))}，对${nm}是${RS(roleOf(B.dm, heavy))}${A.unfavourable.includes(heavy) || B.unfavourable.includes(heavy) ? '，而且至少一方已经过多' : ''}。`),
  ])}<p><b>${L('Verdict', '结论')}</b>${L(': ', '：')}${elex > 0.15 ? L('a good exchange: each brings what the other is missing.', '互补良好：彼此带来对方缺少的五行。') : elex < -0.15 ? L('a heavy exchange: each tends to add what the other already has too much of.', '互补较差：彼此容易加重对方已经过多的五行。') : L('a neutral exchange.', '互补程度一般。')}</p>`});

  // ---- Part 6: palace to palace
  S.push({t: L('Part 6: Palace to palace', '第六部分：柱位合冲'), h: ints.length ? `<table class="ln"><tr><th>${L('Interaction', '合冲')}</th><th>${L('Between', '之间')}</th><th>${L('Means', '含义')}</th></tr>${ints.map(crIntRow).join('')}</table>
    <p>${dayInts.some((x) => x.type !== 'combo') ? L('<b>Watch</b>: some friction lands on a Spouse Palace, the part of the chart that stands for the relationship itself.', '<b>留意</b>：部分摩擦落在夫妻宫，也就是代表这段关系本身的位置。') : dayInts.length ? L('<b>Good sign</b>: the links on the Spouse Palaces are bonds rather than clashes.', '<b>好兆头</b>：夫妻宫上的互动是合而不是冲。') : ''}</p>`
    : `<p>${L('No major combinations or clashes between the two charts: a quiet, steady fit.', '两盘之间没有明显的合冲刑害：平稳的组合。')}</p>`});

  // ---- Part 7: spouse stars and palaces
  const dd = ints.filter((x) => x.pair.includes('You·Day') && x.pair.includes('Them·Day'));
  S.push({t: L('Part 7: Spouse stars and Spouse Palaces', '第七部分：伴侣星与夫妻宫'), h: rpList([
    L(`<b>Your Spouse Palace ${A.pillars[2].zhi}</b>: `, `<b>你的夫妻宫 ${A.pillars[2].zhi}</b>：`) + rpSpouseText(A),
    L(`<b>${nm}'s Spouse Palace ${B.pillars[2].zhi}</b>: `, `<b>${nm}的夫妻宫 ${B.pillars[2].zhi}</b>：`) + rpSpouseText(B),
    fitA ? L(`${nm}'s Day Master is your partner star.`, `${nm}的日主正是你的伴侣星。`) : L(`${nm}'s Day Master is not your partner star.`, `${nm}的日主不是你的伴侣星。`),
    fitB ? L(`Your Day Master is ${nm}'s partner star.`, `你的日主正是${nm}的伴侣星。`) : L(`Your Day Master is not ${nm}'s partner star.`, `你的日主不是${nm}的伴侣星。`),
    dd.length ? L(`Spouse Palace to Spouse Palace: ${dd.map((x) => rpIntName(x.text)).join('; ')}`, `夫妻宫对夫妻宫：${dd.map((x) => rpIntName(x.text)).join('；')}`) : L('Spouse Palace to Spouse Palace: no direct link, neither helping nor hurting.', '夫妻宫对夫妻宫：没有直接互动，不帮也不伤。'),
  ])});

  // ---- Part 8: zodiac and Western
  const zA = A.pillars[0].zhi, zB = B.pillars[0].zhi;
  const zi = (a, b) => { const k = a + b, k2 = b + a; if (['子午', '丑未', '寅申', '卯酉', '辰戌', '巳亥'].some((x) => x === k || x === k2)) return ['clash', '相冲']; if (['子丑', '寅亥', '卯戌', '辰酉', '巳申', '午未'].some((x) => x === k || x === k2)) return ['six harmony', '六合']; if (['申子辰', '亥卯未', '寅午戌', '巳酉丑'].some((t) => t.includes(a) && t.includes(b)) && a !== b) return ['three harmony', '三合']; if (['子未', '丑午', '寅巳', '卯辰', '申亥', '酉戌'].some((x) => x === k || x === k2)) return ['harm', '相害']; if (a === b) return ['same sign', '同生肖']; return ['neutral', '平和']; };
  const zr = zi(zA, zB);
  const eA = sA[2], eB = sB[2];
  const wRel = eA === eB ? L('the same element: you understand each other easily', '同一元素：容易理解彼此') : [eA, eB].sort().join() === '1,3' || [eA, eB].sort().join() === '2,4' ? L('complementary elements: you balance each other', '互补的元素：能平衡彼此') : L('different elements: different styles that need patience', '不同元素：风格不同，需要耐心');
  S.push({t: L('Part 8: Zodiac and Western signs', '第八部分：生肖与星座'), h: rpList([
    L(`<b>Chinese zodiac: ${ZODIAC[BRANCHES.indexOf(zA)]} × ${ZODIAC[BRANCHES.indexOf(zB)]}, ${zr[0]}.</b> ${zr[0] === 'clash' ? 'Traditionally a harder pair: different rhythms and families that pull apart.' : zr[0].includes('harmony') ? 'Traditionally a good pair that supports each other.' : zr[0] === 'harm' ? 'Small, hidden frictions; misunderstandings need clearing up early.' : 'No strong pull either way.'}`,
      `<b>生肖：${ZODIAC_ZH[BRANCHES.indexOf(zA)]} × ${ZODIAC_ZH[BRANCHES.indexOf(zB)]}，${zr[1]}。</b>${zr[0] === 'clash' ? '传统上较难的组合：节奏不同，家庭容易拉扯。' : zr[0].includes('harmony') ? '传统上互相扶持的好组合。' : zr[0] === 'harm' ? '小而暗的摩擦，误会要早点说开。' : '没有明显的相合或相冲。'}`),
    L(`<b>Western: ${sA[0]} × ${sB[0]}</b> (${CR_SIGN_EL[eA][0]} and ${CR_SIGN_EL[eB][0]}): ${wRel}.`, `<b>星座：${sA[1]} × ${sB[1]}</b>（${CR_SIGN_EL[eA][1]}与${CR_SIGN_EL[eB][1]}）：${wRel}。`),
  ])});

  // ---- Part 9: Zi Wei cross-check
  const yA = A.pillars[0].gan, yB = B.pillars[0].gan;
  const MN = ['禄', '权', '科', '忌'], MNE = ['Prosperity', 'Authority', 'Fame', 'Obstacle'];
  const cross = [];
  SIHUA[yA].forEach((s, i) => { const j = SIHUA[yB].indexOf(s); if (j >= 0) cross.push({s, i, j}); });
  S.push({t: L('Part 9: Zi Wei Dou Shu cross-check', '第九部分：紫微斗数参照'), h: `<table class="ln"><tr><th></th><th>${L(`You (${yA} year)`, `你（${yA}年）`)}</th><th>${L(`${nm} (${yB} year)`, `${nm}（${yB}年）`)}</th></tr>
    ${MN.map((m, i) => `<tr><td>${L(MNE[i], '化' + m)}</td><td>${SIHUA[yA][i]}${L(': ' + (RP_STAR[SIHUA[yA][i]] || ['', ''])[0], '：' + (RP_STAR[SIHUA[yA][i]] || ['', ''])[1])}</td><td>${SIHUA[yB][i]}${L(': ' + (RP_STAR[SIHUA[yB][i]] || ['', ''])[0], '：' + (RP_STAR[SIHUA[yB][i]] || ['', ''])[1])}</td></tr>`).join('')}</table>
    ${cross.length ? rpList(cross.map((c) => {
      const a = MN[c.i], b = MN[c.j];
      const mean = a === '忌' && b !== '忌' ? L('what weighs on you comes easily to them: a source of help, or of imbalance', '让你吃力的事对对方很容易：可以互补，也可能失衡') : b === '忌' && a !== '忌' ? L('what weighs on them comes easily to you: you can help, but don\'t carry it all', '让对方吃力的事对你很容易：你可以帮忙，但别全扛') : a === '忌' && b === '忌' ? L('a shared sore spot: be gentle with each other here', '共同的软肋：在这方面要互相体谅') : L('a shared strength: a natural area to team up', '共同的优势：天然适合合作的领域');
      return L(`<b>${c.s}</b> is your ${MNE[c.i]} and their ${MNE[c.j]}: ${mean}.`, `<b>${c.s}</b>是你的化${a}、对方的化${b}：${mean}。`);
    })) : `<p>${L('No star is transformed in both charts: your Zi Wei patterns run separately.', '两盘没有共同被四化的星：紫微格局各走各的。')}</p>`}`});

  // ---- Part 10: timing
  const luckInts = lA && lB ? analyseInteractions([...A.pillars.map((p) => ({label: crLabel('You', p.en), gan: p.gan, zhi: p.zhi})), ...BP.map((p) => ({label: crLabel('Them', p.en), gan: p.gan, zhi: p.zhi})), {label: 'You·Luck', gan: lA.gz[0], zhi: lA.gz[1]}, {label: 'Them·Luck', gan: lB.gz[0], zhi: lB.gz[1]}]).filter((x) => x.pair.includes('Luck') && x.pair.includes('You·') && x.pair.includes('Them·')) : [];
  const fl = (f) => (f > 0 ? '⭐ ' : f < 0 ? '⚠️ ' : '');
  S.push({t: L('Part 10: Timing', '第十部分：时机'), h: `<h4>${L('Current luck periods', '当前大运')}</h4>
    ${luckInts.length ? `<table class="ln"><tr><th>${L('Interaction', '合冲')}</th><th>${L('Between', '之间')}</th><th>${L('Means', '含义')}</th></tr>${luckInts.slice(0, 8).map(crIntRow).join('')}</table>` : `<p>${L('Your current luck periods don\'t interact strongly with each other.', '两人当前的大运之间没有明显互动。')}</p>`}
    ${luckInts.some((x) => x.text.includes('无恩')) ? `<p>${L('<b>寅巳申 "ungrateful punishment"</b> is active between you: its classic theme is giving that goes unappreciated. Appreciation is the make-or-break issue in this period.', '<b>寅巳申"无恩之刑"</b>在你们之间被引动：典型主题是付出不被感恩。这段时间，彼此的感谢与肯定是关键。')}</p>` : ''}
    <h4>${L('Year by year', '逐年')}</h4>
    <table class="ln"><tr><th>${L('Year', '年')}</th><th>${L('You', '你')}</th><th>${nm}</th><th>${L('Together', '一起')}</th></tr>
    ${years.map((x) => `<tr><td>${x.y} ${x.a.ln.gz}</td><td>${fl(x.a.flag)}${x.a.notes.join(L('; ', '；'))}</td><td>${fl(x.b.flag)}${x.b.notes.join(L('; ', '；'))}</td><td>${x.a.flag > 0 && x.b.flag > 0 ? L('⭐ a strong shared year', '⭐ 两人都好的一年') : x.a.flag < 0 && x.b.flag < 0 ? L('⚠️ both under strain: go gently', '⚠️ 两人都有压力：放慢脚步') : x.a.flag < 0 || x.b.flag < 0 ? L('One of you is under strain: support them', '其中一人压力较大：多支持对方') : x.a.spouse || x.b.spouse ? L('Romance is active', '感情活跃') : L('A steady year', '平稳的一年')}</td></tr>`).join('')}</table>`});

  // ---- Part 11: by role
  S.push({t: L('Part 11: By role', '第十一部分：不同关系'), h: `<table class="ln"><tr><th>${L('Role', '关系')}</th><th>${L('Rating', '评分')}</th><th>${L('Score', '分数')}</th></tr>${[...all].sort((a, c) => c.s - a.s).map((x) => `<tr${x.k === v.purpose ? ' style="background:#fbf6ec"' : ''}><td>${purposeLabel(x.k)}</td><td>${crStars(x.s / 20)}</td><td>${x.s}</td></tr>`).join('')}</table>`});

  // ---- Part 12: beyond the chart
  S.push({t: L('Part 12: Beyond the chart', '第十二部分：命盘之外'), h: `<p>${L('Charts describe tendencies. How it actually goes depends on behaviour, which you can observe directly:', '命盘只描述倾向。实际如何，要看行为，而行为是可以直接观察的：')}</p>${rpList([
    L('<b>Giving and receiving</b>: who initiates, who plans, who pays, who checks in. Healthy relationships flow both ways.', '<b>付出与回应</b>：谁主动、谁安排、谁付钱、谁关心。健康的关系是双向的。'),
    L('<b>Communication under stress</b>: agree how to raise problems before one appears.', '<b>压力下的沟通</b>：在问题出现之前，先约定好怎么提出问题。'),
    L('<b>Sleep and stress</b>: arguments late at night or in high-stress weeks tend to escalate. Save serious talks for rested daytime conversations.', '<b>睡眠与压力</b>：深夜或压力大时的争吵容易升级。重要的话留到白天、精神好的时候谈。'),
    L('<b>Life stage</b>: ages, families and finances matter more than any single clash in a chart.', '<b>人生阶段</b>：年龄、家庭与经济状况，比命盘里任何一个冲都重要。'),
  ])}`});

  // ---- Part 13: advice
  const adv = [];
  if (both || TG_GROUP[gAB] === 'wealth' || TG_GROUP[gBA] === 'wealth') adv.push(L('<b>Balance the flow.</b> One of you naturally provides; it is healthier when the other also takes initiative and gives back.', '<b>平衡付出。</b>一方天生爱付出；另一方也主动回馈，关系才健康。'));
  if (TG_GROUP[gAB] === 'officer' || TG_GROUP[gBA] === 'officer') adv.push(L('<b>Lead softly.</b> One of you reads the other as strong or pressuring: suggest rather than instruct.', '<b>温和地带领。</b>一方会觉得对方强势：多用建议，少用命令。'));
  if (luckInts.some((x) => x.text.includes('无恩'))) adv.push(L('<b>Make gratitude visible.</b> Say thank you, and notice effort out loud.', '<b>把感谢说出口。</b>说谢谢，也把对方的付出说出来。'));
  if (dayInts.some((x) => x.type !== 'combo')) adv.push(L('<b>Protect the relationship space.</b> Friction lands on a Spouse Palace: guard time together from work and outside demands.', '<b>守护两人的空间。</b>摩擦落在夫妻宫：别让工作和外务挤掉相处时间。'));
  if (money < 0 || ints.some((x) => x.pair.includes('Month') && x.type !== 'combo')) adv.push(L('<b>Keep money clear.</b> Separate money from love; put shared finances in writing.', '<b>金钱要清楚。</b>感情归感情、金钱归金钱，共同财务写清楚。'));
  if (yearInt.score < 0) adv.push(L('<b>Respect both families.</b> Backgrounds pull apart; patience and boundaries help.', '<b>尊重双方家庭。</b>家庭背景容易拉扯，需要耐心和界线。'));
  const good = years.filter((x) => x.a.flag > 0 && x.b.flag >= 0 || x.b.flag > 0 && x.a.flag >= 0).map((x) => x.y), care = years.filter((x) => x.a.flag < 0 && x.b.flag < 0).map((x) => x.y);
  if (good.length || care.length) adv.push(L(`<b>Use the timing.</b> ${good.length ? `Plan big shared steps for ${good.join(', ')}. ` : ''}${care.length ? `Go gently through ${care.join(', ')}.` : ''}`, `<b>把握时机。</b>${good.length ? `重要的共同决定放在${good.join('、')}年。` : ''}${care.length ? `${care.join('、')}年放慢脚步。` : ''}`));
  if (elex > 0.15) adv.push(L('<b>Lean on the exchange.</b> Each of you brings what the other lacks: name it and use it.', '<b>善用互补。</b>彼此带来对方缺少的：说出来、用起来。'));
  S.push({t: L('Part 13: Advice for this pair', '第十三部分：给你们的建议'), h: `<ol>${adv.map((x) => `<li>${x}</li>`).join('')}</ol><p><b>${L('A chart can show where the friction will be. Only the two people can decide what to do about it.', '命盘能指出摩擦在哪里，但怎么做，只有两个人自己能决定。')}</b></p>`});

  const copyLbl = L('Copy as text', '复制文字'), printLbl = L('Print / save as PDF', '打印 / 存为PDF');
  return `<details class="card crep" open><summary><b>${L('Full compatibility report', '合盘命书')}</b> <span class="small muted">${L('13 parts, with every term explained', '共13部分，名词逐一解释')}</span></summary>
    <div class="reading" id="crep-body">${S.map((s) => `<div class="rh">${s.t}</div>${s.h}`).join('')}</div>
    <div class="rbtns"><button class="ghost" id="crcopy" type="button">${copyLbl}</button> <button class="ghost" id="crprint" type="button">${printLbl}</button> <span id="crcopied" class="small muted"></span></div></details>`;
}

function bindCompatReport() {
  const body = $('#crep-body'); if (!body) return;
  $('#crcopy').onclick = async () => { try { await navigator.clipboard.writeText(body.innerText.trim()); $('#crcopied').textContent = L('Copied.', '已复制。'); } catch (e) { $('#crcopied').textContent = L('Copy not allowed here — select the text manually.', '此处无法复制——请手动选取文字。'); } };
  $('#crprint').onclick = () => {
    const w = window.open('', '_blank'); if (!w) return;
    const css = [...document.querySelectorAll('style')].map((s) => s.outerHTML).join('');
    w.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${L('Compatibility Report', '合盘命书')}</title>${css}<style>body{padding:20px}</style></head><body><div class="card"><div class="rh" style="margin-top:0">${L('Compatibility Report', '合盘命书')}</div>${body.outerHTML}</div></body></html>`);
    w.document.close(); w.focus(); setTimeout(() => w.print(), 300);
  };
}
