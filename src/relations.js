const nmPoss = nm => nm === 'Them' ? 'their' : nm + "'s";
// ---------- Clashes, harms, punishments and combinations — plain-language cards ----------
const RL_CLASH = ['子午','丑未','寅申','卯酉','辰戌','巳亥'];
const RL_HARM = ['子未','丑午','寅巳','卯辰','申亥','酉戌'];
const RL_COMBO = ['子丑','寅亥','卯戌','辰酉','巳申','午未'];
const RL_PUN_GRP = ['寅巳申','丑戌未'];
const RL_SELF = '辰午酉亥';
const RL_PY = {子:'zǐ',丑:'chǒu',寅:'yín',卯:'mǎo',辰:'chén',巳:'sì',午:'wǔ',未:'wèi',申:'shēn',酉:'yǒu',戌:'xū',亥:'hài'};
const RL_ANIMAL = {子:['Rat','鼠'],丑:['Ox','牛'],寅:['Tiger','虎'],卯:['Rabbit','兔'],辰:['Dragon','龙'],巳:['Snake','蛇'],午:['Horse','马'],未:['Goat','羊'],申:['Monkey','猴'],酉:['Rooster','鸡'],戌:['Dog','狗'],亥:['Pig','猪']};
// the six folk matchmaking rhymes (each is a 六害 pair) + the well-known Rat–Horse saying
const RL_RHYME = {午丑: ['白马怕青牛', 'bái mǎ pà qīng niú'], 未子: ['羊鼠一旦休', 'yáng shǔ yí dàn xiū'], 巳寅: ['蛇虎如刀错', 'shé hǔ rú dāo cuò'],
  辰卯: ['龙兔泪交流', 'lóng tù lèi jiāo liú'], 酉戌: ['金鸡怕玉犬', 'jīn jī pà yù quǎn'], 亥申: ['猪猴不到头', 'zhū hóu bú dào tóu'], 子午: ['鼠马不相逢', 'shǔ mǎ bù xiāng féng']};
const rlHas = (arr, a, b) => arr.includes(a + b) || arr.includes(b + a);
const rlPy = z => LANG === 'zh' ? '' : ` <span class="muted small">${RL_PY[z]}</span>`;
function rlKinds(a, b) {
  const k = [];
  if (rlHas(RL_CLASH, a, b)) k.push('clash');
  if (rlHas(RL_COMBO, a, b)) k.push('combo');
  if (rlHas(RL_HARM, a, b)) k.push('harm');
  if (rlHas(['子卯'], a, b) || (a === b && RL_SELF.includes(a)) || RL_PUN_GRP.some(g => a !== b && g.includes(a) && g.includes(b))) k.push('punish');
  return k;
}
const RL_PAL = [
  ['Year', '年柱', 'family background, outer environment', '家庭背景、外在环境'],
  ['Month', '月柱', 'career, parents', '事业、父母'],
  ['Day', '日柱', 'self and spouse palace', '自己与配偶宫'],
  ['Hour', '时柱', 'children, later life', '子女、晚年'],
];
const rlPal = i => L(RL_PAL[i][0], RL_PAL[i][1]);
const rlPalMeaning = i => L(RL_PAL[i][2], RL_PAL[i][3]);
const RL_KIND = {
  clash: {icon: '⚡', tone: 'warn', en: 'Clash 冲', zh: '冲', pyn: 'chōng', mEn: 'pulls in opposite directions — change, movement, friction. Not always bad: it can break a stuck situation.', mZh: '两股力量对冲——带来变动、搬迁、摩擦；不一定是坏事，也可能打破僵局。'},
  harm: {icon: '🌫️', tone: 'mixed', en: 'Harm 害', zh: '害', pyn: 'hài', mEn: 'quiet erosion — small resentments or misunderstandings. The weakest of the relations; usually minor.', mZh: '悄悄的损耗——小怨气或误会。是几种关系中最弱的，通常影响不大。'},
  punish: {icon: '🔧', tone: 'mixed', en: 'Punishment 刑', zh: '刑', pyn: 'xíng', mEn: 'pressure that teaches through discipline — tension that can push you to improve.', mZh: '带来压力与磨练——紧张感也能逼你成长。'},
  combo: {icon: '🤝', tone: 'good', en: 'Combination 合', zh: '合', pyn: 'hé', mEn: 'binds and harmonises — attraction, cooperation, a supportive tie.', mZh: '相合相融——吸引、合作、互相扶持。'},
};
const rlKind = k => `${RL_KIND[k].icon} <b>${L(RL_KIND[k].en, RL_KIND[k].zh)}</b>`;
// own chart: pairs among the natal pillars
function relNatalCard() {
  const P = STATE.bazi.pillars, rows = [];
  for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
    rlKinds(P[i].zhi, P[j].zhi).forEach(k => rows.push({i, j, k, a: P[i].zhi, b: P[j].zhi}));
  }
  const body = rows.length ? rows.sort((x, y) => (y.j === 2 || y.i === 2 ? 1 : 0) - (x.j === 2 || x.i === 2 ? 1 : 0)).map(r => {
    const strong = r.k === 'clash' && (r.i === 2 || r.j === 2);
    const strength = r.k === 'clash' ? (strong ? L('strong — it involves your Day branch', '较强——涉及日支') : L('moderate', '中等')) : r.k === 'harm' ? L('mild', '较轻') : r.k === 'punish' ? L('moderate', '中等') : L('supportive', '有利');
    return `<div class="cnote">${tone(RL_KIND[r.k].tone)}<div>${rlKind(r.k)} · ${r.a}${rlPy(r.a)} ↔ ${r.b}${rlPy(r.b)} <span class="muted small">(${rlPal(r.i)} × ${rlPal(r.j)})</span><br><span class="small">${L(RL_KIND[r.k].mEn, RL_KIND[r.k].mZh)} ${L('Here it touches', '这里涉及')} ${rlPalMeaning(r.i)} ${L('and', '与')} ${rlPalMeaning(r.j)}. <b>${L('Strength', '力度')}:</b> ${strength}.</span></div></div>`;
  }).join('') : `<p class="small muted">${L('No clashes, harms, punishments or combinations between your pillars — a plain, uncomplicated structure.', '你的各柱之间没有冲、害、刑、合——结构简单平稳。')}</p>`;
  return `<div class="card"><h4>🔀 ${L('Clashes, harms and combinations in your chart', '你命盘中的冲、害、刑、合')}</h4>${body}
    <p class="small muted">${L('A clash on the Day branch (spouse palace) weighs the most; a harm is the lightest. A combination elsewhere can soften a clash.', '日支（配偶宫）上的冲分量最重；害最轻。其他地方的合可以化解冲。')}</p></div>`;
}
// two charts: same-pillar branch relations, with the zodiac rhyme for the Year pair
function relCompatCard(A, B, nm) {
  const n = Math.min(A.pillars.length, B.pillars.length), rows = [];
  for (let i = 0; i < n; i++) rlKinds(A.pillars[i].zhi, B.pillars[i].zhi).forEach(k => rows.push({i, k, a: A.pillars[i].zhi, b: B.pillars[i].zhi}));
  // your Day against their Year (zodiac animal) is a common folk check
  const ya = A.pillars[0].zhi, yb = B.pillars[0].zhi;
  const body = rows.length ? rows.map(r => {
    const w = r.i === 2 ? L('heavy — Day branches are the core of a couple', '分量重——日支是夫妻关系的核心') : r.i === 0 ? L('light — Year (zodiac) matches are weak evidence on their own', '较轻——单看年支（生肖）证据偏弱') : L('moderate', '中等');
    const ry = r.i === 0 && RL_RHYME[ya + yb] || r.i === 0 && RL_RHYME[yb + ya];
    return `<div class="cnote">${tone(RL_KIND[r.k].tone)}<div>${rlKind(r.k)} · ${L('your', '你的')} ${rlPal(r.i)} ${r.a}${rlPy(r.a)} ↔ ${L(nmPoss(nm), nm + '的')} ${r.b}${rlPy(r.b)}<br><span class="small">${L(RL_KIND[r.k].mEn, RL_KIND[r.k].mZh)} <b>${L('Weight', '分量')}:</b> ${w}.</span>
      ${ry && (r.k === 'harm' || r.k === 'clash') ? `<br><span class="small muted">${L('Folk saying', '民间说法')}: ${ry[0]}${LANG === 'zh' ? '' : ` (${ry[1]})`} — ${L('old custom; treat it as colour, not a verdict.', '旧俗而已，当作参考，不必当真。')}</span>` : ''}</div></div>`;
  }).join('') : `<p class="small muted">${L('No clash, harm, punishment or combination between matching pillars.', '相同柱位之间没有冲、害、刑、合。')}</p>`;
  const zA = RL_ANIMAL[ya], zB = RL_ANIMAL[yb];
  return `<div class="card"><h4>🔀 ${L('Clashes, harms and combinations between you', '你们之间的冲、害、刑、合')}</h4>
    <p class="small muted">${L(`Zodiac animals: you ${zA[0]} ${ya}, ${nm} ${zB[0]} ${yb}.`, `生肖：你属${zA[1]}（${ya}），${nm}属${zB[1]}（${yb}）。`)}</p>${body}</div>`;
}

// ---------- Heavenly-stem combinations 天干五合: between your two charts, and with this year's stem ----------
const RL_HE = {甲己: ['Earth', '土'], 乙庚: ['Metal', '金'], 丙辛: ['Water', '水'], 丁壬: ['Wood', '木'], 戊癸: ['Fire', '火']};
const RL_ST_PY = {甲:'jiǎ',乙:'yǐ',丙:'bǐng',丁:'dīng',戊:'wù',己:'jǐ',庚:'gēng',辛:'xīn',壬:'rén',癸:'guǐ'};
const rlHe = (a, b) => Object.keys(RL_HE).find(k => (k[0] === a && k[1] === b) || (k[0] === b && k[1] === a));
const rlSt = s => s + (LANG === 'zh' ? '' : ` <span class="muted small">${RL_ST_PY[s]}</span>`);
function stemComboCard(A, B, nm) {
  const n = Math.min(A.pillars.length, B.pillars.length), rows = [];
  A.pillars.forEach((pa, i) => B.pillars.forEach((pb, j) => { if (i === 2 && j === 2 && pa.gan === pb.gan) return;
    const k = rlHe(pa.gan, pb.gan); if (k) rows.push({i, j, a: pa.gan, b: pb.gan, k}); }));
  const dayHe = rows.filter(r => r.i === 2 || r.j === 2);
  const natal = rows.length ? rows.map(r => `<div class="cnote">${tone(r.i === 2 || r.j === 2 ? 'good' : 'mixed')}<div><b>${L('Stem combination 合', '天干相合')}</b> · ${L('your', '你的')} ${rlPal(r.i)} ${rlSt(r.a)} ↔ ${L(nmPoss(nm), nm + '的')} ${rlPal(r.j)} ${rlSt(r.b)} → ${L(RL_HE[r.k][0], RL_HE[r.k][1])}<br><span class="small">${L('A pull towards each other. Real transformation into the new element is rare — usually the two just bind and hold each other back.', '彼此吸引。真正合化成新五行很少见，多数只是互相牵绊。')} <b>${L('Weight', '分量')}:</b> ${r.i === 2 || r.j === 2 ? L('heavy — a Day Master is involved', '分量重——涉及日主') : L('moderate', '中等')}.</span></div></div>`).join('')
    : `<p class="small muted">${L('No stem combination between your two charts.', '你们两张命盘的天干之间没有相合。')}</p>`;
  const y = STATE.qYear, d = A.daYun.find(x => y >= x.startYear && y <= x.endYear), ln = d && d.liuNian.find(x => x.year === y);
  let yearPart = '';
  if (ln) {
    const ys = ln.gz[0];
    const who = (C, label, isYou) => C.pillars.map((p, i) => ({p, i})).filter(({p, i}) => rlHe(p.gan, ys)).map(({p, i}) => {
      const k = rlHe(p.gan, ys), god = i === 2 ? '日主' : tenGod(C.dm, p.gan), yg = tenGod(C.dm, ys);
      return `<div class="cnote">${tone('mixed')}<div><b>${y}${L(' (' + ln.gz + ')', '年（' + ln.gz + '）')}</b> ${rlSt(ys)} ${L('combines with', '合')} ${label} ${rlPal(i)} ${rlSt(p.gan)} → ${L(RL_HE[k][0], RL_HE[k][1])}<br><span class="small">${L(`For ${label} the year stem is <b>${yg}</b> and the combined stem is <b>${god}</b>${i === 2 ? ' (the Day Master itself)' : ''}. The year pulls on it and may tie it down for the year; it rarely transforms.`, `对${label}而言，流年天干是<b>${yg}</b>，被合的天干是<b>${god}</b>${i === 2 ? '（日主本身）' : ''}。流年牵绊它，这一年可能受束缚，很少真的合化。`)}</span></div></div>`; }).join('');
    const a = who(A, L('you', '你'), true), b = who(B, L(nm, nm), false);
    yearPart = `<div class="small" style="margin-top:8px"><b>${L('This year’s stem with each of your charts', '今年天干与你们各自命盘')}</b> <span class="muted">(${L('calendar-year pillar; the Chinese year changes at 立春 lì chūn, around 4 Feb', '按公历年柱；农历年于立春（约2月4日）交替')})</span></div>${a + b || `<p class="small muted">${L('This year’s stem does not combine with any stem in either chart.', '今年的天干与任何一方的天干都不相合。')}</p>`}`;
  }
  return `<div class="card"><h4>🔗 ${L('Stem combinations 天干五合', '天干五合')}</h4>${natal}${yearPart}
    <p class="small muted">${L('Combinations pull and tie rather than fix an outcome; whether they help depends on whether the stems involved are favourable for each chart. Traditional reading, not a prediction.', '合是牵引与牵绊，不是定论；好坏取决于被合的天干对各自命盘是否为喜用。传统论法，非预测。')}</p></div>`;
}
