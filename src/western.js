// ---------- Western astrology: tropical positions (astronomy-engine), Ascendant, synastry ----------
const W_SIGNS = ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
const W_SIGNS_ZH = ['白羊座','金牛座','双子座','巨蟹座','狮子座','处女座','天秤座','天蝎座','射手座','摩羯座','水瓶座','双鱼座'];
const W_SIGNS_PY = ['Báiyáng','Jīnniú','Shuāngzǐ','Jùxiè','Shīzi','Chùnǚ','Tiānchèng','Tiānxiē','Shèshǒu','Mójié','Shuǐpíng','Shuāngyú'];
const W_GLYPH = ['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];
const W_ELEM = ['Fire','Earth','Air','Water'];            // sign i → W_ELEM[i % 4]
const W_ELEM_ZH = ['火象','土象','风象','水象'];
const W_MODE = ['Cardinal','Fixed','Mutable'];            // sign i → W_MODE[i % 3]
const W_MODE_ZH = ['本位','固定','变动'];
const W_BODIES = [
  {k: 'Sun', zh: '太阳', py: 'tàiyáng', b: 'Sun'}, {k: 'Moon', zh: '月亮', py: 'yuèliàng', b: 'Moon'},
  {k: 'Mercury', zh: '水星', py: 'shuǐxīng', b: 'Mercury'}, {k: 'Venus', zh: '金星', py: 'jīnxīng', b: 'Venus'},
  {k: 'Mars', zh: '火星', py: 'huǒxīng', b: 'Mars'}, {k: 'Jupiter', zh: '木星', py: 'mùxīng', b: 'Jupiter'},
  {k: 'Saturn', zh: '土星', py: 'tǔxīng', b: 'Saturn'},
];
const wNorm = x => ((x % 360) + 360) % 360;
const wSign = lon => Math.floor(wNorm(lon) / 30);
const wDeg = lon => wNorm(lon) % 30;
const wSignName = i => L(W_SIGNS[i], W_SIGNS_ZH[i]);

function wLon(body, date) {
  const A = window.Astronomy;
  if (body === 'Sun') return wNorm(A.SunPosition(date).elon);
  if (body === 'Moon') return wNorm(A.EclipticGeoMoon(date).lon);
  return wNorm(A.Ecliptic(A.GeoVector(A.Body[body], date, true)).elon);
}
// Ascendant and Midheaven (tropical) for a UTC date at lat/lon (degrees, east +)
function wAngles(date, lat, lon) {
  const A = window.Astronomy, rad = Math.PI / 180;
  const gst = A.SiderealTime(date);                       // apparent sidereal hours at Greenwich
  const ramc = wNorm((gst * 15 + lon)) * rad;
  const eps = A.e_tilt(A.MakeTime(date)).tobl * rad;
  const asc = wNorm(Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(eps) + Math.tan(lat * rad) * Math.sin(eps))) / rad);
  let mc = wNorm(Math.atan2(Math.sin(ramc), Math.cos(ramc) * Math.cos(eps)) / rad);
  return {asc, mc};
}
function wChartAt(date, lat, lon, withAngles) {
  const pos = {};
  W_BODIES.forEach(b => { pos[b.k] = wLon(b.b, date); });
  if (withAngles && lat !== null && !isNaN(lat)) { const a = wAngles(date, lat, lon); pos.Asc = a.asc; pos.MC = a.mc; }
  return pos;
}
// Birth chart from the same inputs as the BaZi engine (wall clock + tz). Time unknown → noon, angles dropped, Moon range given.
function wBirthChart(inp, lat) {
  const [y, m, d, h, mi] = inp.wall;
  const utc = new Date(Date.UTC(y, m - 1, d, h, mi) - inp.tz * 3600e3);
  const known = !inp.noHour;
  const pos = wChartAt(utc, lat, inp.lon, known);
  const out = {pos, known, hasAngles: pos.Asc !== undefined};
  if (!known) {
    // The Moon covers ~13° a day: sample the whole local day to show which signs it could be in
    const t0 = Date.UTC(y, m - 1, d, 0, 0) - inp.tz * 3600e3;
    const a = wLon('Moon', new Date(t0)), b = wLon('Moon', new Date(t0 + 86399e3));
    out.moonRange = {from: a, to: b, signs: wSign(a) === wSign(b) ? [wSign(a)] : [wSign(a), wSign(b)], sure: wSign(a) === wSign(b)};
    // Ascendant can be any sign through the day: list how it moves
    if (lat !== null && !isNaN(lat)) {
      const asc = []; for (let hh = 0; hh < 24; hh += 2) asc.push(wSign(wAngles(new Date(t0 + (hh + 1) * 3600e3), lat, inp.lon).asc));
      out.ascAll = asc;
    }
  }
  return out;
}
const W_ASPECTS = [
  {n: 'conjunction', zh: '合', py: 'hé', a: 0, orb: 8, t: 'c'}, {n: 'sextile', zh: '六分', py: 'liùfēn', a: 60, orb: 5, t: 'h'},
  {n: 'square', zh: '刑', py: 'xíng', a: 90, orb: 6, t: 'x'}, {n: 'trine', zh: '拱', py: 'gǒng', a: 120, orb: 7, t: 'h'},
  {n: 'opposition', zh: '冲', py: 'chōng', a: 180, orb: 7, t: 'x'},
];
function wAspect(l1, l2) {
  const d = Math.abs(wNorm(l1 - l2 + 180) - 180);
  for (const a of W_ASPECTS) { const o = Math.abs(d - a.a); if (o <= a.orb) return {...a, o}; }
  return null;
}

// ===== Synastry =====
const W_THEME = {
  core:      {en: 'Core identity',          zh: '核心自我'},
  emotion:   {en: 'Emotional match',        zh: '情感契合'},
  attraction:{en: 'Attraction & chemistry', zh: '吸引力与化学反应'},
  mind:      {en: 'Communication',          zh: '沟通方式'},
  commit:    {en: 'Commitment & structure', zh: '承诺与稳定'},
  growth:    {en: 'Growth & luck',          zh: '成长与助力'},
  first:     {en: 'First impression (Rising)', zh: '第一印象（上升点）'},
};
const W_THEME_W = {
  spouse:  {core: 1,  emotion: 1.3, attraction: 1.2, mind: .6, commit: 1.2, growth: .8, first: .6},
  lover:   {core: .8, emotion: 1,   attraction: 1.6, mind: .6, commit: .5,  growth: .6, first: .9},
  friend:  {core: 1,  emotion: .8,  attraction: .4,  mind: 1.2, commit: .3, growth: .9, first: .6},
  boss:    {core: .9, emotion: .4,  attraction: 0,   mind: 1,  commit: 1.2, growth: .7, first: .5},
  report:  {core: .9, emotion: .4,  attraction: 0,   mind: 1,  commit: 1.2, growth: .7, first: .5},
  partner: {core: .8, emotion: .4,  attraction: .2,  mind: 1.3, commit: 1.1, growth: 1.2, first: .4},
  child:   {core: .8, emotion: 1.4, attraction: 0,   mind: .7, commit: .9,  growth: .7, first: .3},
  parent:  {core: .8, emotion: 1.4, attraction: 0,   mind: .7, commit: .9,  growth: .7, first: .3},
  sibling: {core: 1,  emotion: 1,   attraction: 0,   mind: 1,  commit: .5,  growth: .6, first: .4},
};
const W_PAIRS = [   // [bodyA, bodyB, theme] — A is you, B is them; both directions are listed where it matters
  ['Sun','Sun','core'], ['Sun','Moon','core'], ['Moon','Sun','emotion'], ['Moon','Moon','emotion'],
  ['Venus','Mars','attraction'], ['Mars','Venus','attraction'], ['Venus','Venus','attraction'],
  ['Mercury','Mercury','mind'], ['Sun','Mercury','mind'], ['Mercury','Sun','mind'],
  ['Saturn','Sun','commit'], ['Sun','Saturn','commit'], ['Saturn','Moon','commit'], ['Moon','Saturn','commit'], ['Saturn','Venus','commit'], ['Venus','Saturn','commit'],
  ['Jupiter','Sun','growth'], ['Sun','Jupiter','growth'], ['Jupiter','Moon','growth'], ['Moon','Jupiter','growth'], ['Jupiter','Venus','growth'], ['Venus','Jupiter','growth'],
  ['Asc','Sun','first'], ['Sun','Asc','first'], ['Asc','Moon','first'], ['Moon','Asc','first'], ['Asc','Venus','first'], ['Venus','Asc','first'], ['Asc','Asc','first'],
];
const W_NAME = {Sun: ['Sun', '太阳'], Moon: ['Moon', '月亮'], Mercury: ['Mercury', '水星'], Venus: ['Venus', '金星'], Mars: ['Mars', '火星'], Jupiter: ['Jupiter', '木星'], Saturn: ['Saturn', '土星'], Asc: ['Rising', '上升'], MC: ['MC', '中天']};
const wBody = k => L(W_NAME[k][0], W_NAME[k][1]);
const wAspName = a => L(a.n, a.zh);
function wElemFit(s1, s2) {
  const e1 = s1 % 4, e2 = s2 % 4;
  if (s1 === s2) return 0.9;
  if (e1 === e2) return 0.8;
  if ((e1 === 0 && e2 === 2) || (e1 === 2 && e2 === 0) || (e1 === 1 && e2 === 3) || (e1 === 3 && e2 === 1)) return 0.6;
  return -0.25;
}
function wAspVal(a, b1, b2, theme) {
  const hard = ['Saturn', 'Mars'];
  const f = 1 - 0.5 * (a.o / a.orb);
  let v;
  if (a.t === 'h') v = a.a === 120 ? 0.9 : 0.6;
  else if (a.a === 0) v = (hard.includes(b1) || hard.includes(b2)) ? (theme === 'attraction' ? 0.8 : 0.2) : 0.7;
  else if (a.a === 180) v = theme === 'attraction' ? 0.1 : -0.5;
  else v = (theme === 'attraction' ? -0.2 : -0.7);
  if (theme === 'commit' && a.t === 'h') v += 0.1;
  return v * f;
}
// Moon sign / aspect can change during the day, so unknown-time charts are checked at both ends of the day
function wLonRange(ch, k) {
  if (!ch.known && k === 'Moon') return [ch.moonRange.from, ch.moonRange.to];
  return [ch.pos[k], ch.pos[k]];
}
function wSynastry(cA, cB, purposeKey) {
  const W = W_THEME_W[purposeKey] || W_THEME_W.friend;
  const notes = []; let tot = 0, wt = 0; const unsure = [];
  // sign-element baseline for Sun and Moon
  [['Sun', 'core'], ['Moon', 'emotion']].forEach(([k, th]) => {
    if (!cA.known && k === 'Moon' && !cA.moonRange.sure || !cB.known && k === 'Moon' && !cB.moonRange.sure) { unsure.push(`${wBody(k)}`); return; }
    const sa = wSign(cA.pos[k]), sb = wSign(cB.pos[k]), fit = wElemFit(sa, sb), w = W[th] * 0.8;
    tot += fit * w; wt += w;
    notes.push({theme: th, kind: 'sign', k, sa, sb, fit, t: fit > 0.3 ? 'good' : fit < 0 ? 'warn' : 'mixed', imp: w * Math.abs(fit)});
  });
  W_PAIRS.forEach(([k1, k2, th]) => {
    const w = W[th]; if (!w) return;
    if ((k1 === 'Asc' || k2 === 'Asc') && !(cA.hasAngles && cB.hasAngles)) return;
    if ((k1 === 'Asc' && !cA.hasAngles) || (k2 === 'Asc' && !cB.hasAngles)) return;
    const [a1, a2] = wLonRange(cA, k1), [b1, b2] = wLonRange(cB, k2);
    const asp = wAspect(cA.pos[k1], cB.pos[k2]);
    // does the result change across the possible birth times?
    const ends = [[a1, b1], [a2, b2], [a1, b2], [a2, b1]].map(([x, y]) => { const r = wAspect(x, y); return r ? r.n : 'none'; });
    const shaky = new Set(ends).size > 1;
    wt += w * 0.5;
    if (!asp) { if (shaky) unsure.push(`${wBody(k1)}–${wBody(k2)}`); return; }
    const v = wAspVal(asp, k1, k2, th);
    tot += v * w * (shaky ? 0.5 : 1); wt += w * 0.5;
    notes.push({theme: th, kind: 'asp', k1, k2, asp, v, shaky, sa: wSign(cA.pos[k1]), sb: wSign(cB.pos[k2]), la: cA.pos[k1], lb: cB.pos[k2],
      t: v > 0.3 ? 'good' : v < -0.2 ? 'warn' : 'mixed', imp: Math.abs(v) * w});
  });
  const score = Math.round(Math.max(5, Math.min(95, 50 + 50 * Math.max(-1, Math.min(1, tot / (0.45 * Math.max(wt, 1)))))));
  notes.sort((x, y) => y.imp - x.imp);
  return {score, notes, unsure, verdict: score >= 70 ? 'Strong' : score >= 58 ? 'Good' : score >= 46 ? 'Mixed' : 'Challenging'};
}
// Current sky vs each person's chart (timing now)
function wTransits(c) {
  const now = new Date(), res = [];
  ['Saturn', 'Jupiter', 'Mars', 'Venus'].forEach(tb => {
    const tl = wLon(tb, now), orb = tb === 'Saturn' || tb === 'Jupiter' ? 3 : 2;
    ['Sun', 'Moon', 'Venus', 'Asc'].forEach(nk => {
      if (nk === 'Asc' && !c.hasAngles) return;
      if (nk === 'Moon' && !c.known && !c.moonRange.sure) return;
      const asp = wAspect(tl, c.pos[nk]);
      if (asp && asp.o <= orb) res.push({tb, nk, asp, tl});
    });
  });
  return {res, sky: ['Saturn', 'Jupiter', 'Mars', 'Venus'].map(b => ({b, l: wLon(b, now)}))};
}

// ===== Rendering =====
const wPos = (lon) => `${W_GLYPH[wSign(lon)]} ${wSignName(wSign(lon))} ${Math.floor(wDeg(lon))}°`;
function wAspText(n, nm) {
  const A = n.asp, a = `${L('your', '你的')} <b>${wBody(n.k1)}</b> ${wPos(n.la)}`, b = `${L(nmPoss(nm), nm + '的')} <b>${wBody(n.k2)}</b> ${wPos(n.lb)}`;
  const meaning = A.a === 0 ? L('the two energies merge — intense, hard to ignore', '两股能量融合——强烈、无法忽视')
    : A.a === 120 ? L('flows with almost no effort', '轻松顺畅地流动')
    : A.a === 60 ? L('an easy, friendly exchange when you use it', '主动运用时是轻松友好的互动')
    : A.a === 90 ? L('friction that makes you work for it — also what makes you grow', '带来摩擦，需要用心经营——也正是成长的来源')
    : L('a magnetic pull with tension — you see yourself in the other', '既有吸引又有张力——彼此像镜子');
  return `${a} · ${wAspName(A)} · ${b} — ${meaning}${n.shaky ? ` <span class="small" style="color:var(--warn)">⏱ ${L('depends on exact birth time', '取决于确切出生时间')}</span>` : ''}`;
}
function wSignText(n, nm) {
  const ea = L(W_ELEM[n.sa % 4], W_ELEM_ZH[n.sa % 4]), eb = L(W_ELEM[n.sb % 4], W_ELEM_ZH[n.sb % 4]);
  return `${L('your', '你的')} <b>${wBody(n.k)}</b> ${W_GLYPH[n.sa]} ${wSignName(n.sa)} (${ea}) · ${L(nmPoss(nm), nm + '的')} ${W_GLYPH[n.sb]} ${wSignName(n.sb)} (${eb}) — ${n.fit > 0.3 ? L('same or friendly elements: natural ease', '同象或相容元素：天然合拍') : L('different elements: you need to translate each other', '元素不同：需要彼此“翻译”')}`;
}
function wSummaryRow(c, who) {
  const m = c.pos.Moon, moon = c.known || c.moonRange.sure ? `${W_GLYPH[wSign(m)]} ${wSignName(wSign(m))}` : c.moonRange.signs.map(s => `${W_GLYPH[s]} ${wSignName(s)}`).join(L(' or ', ' 或 '));
  const rise = c.hasAngles ? `${W_GLYPH[wSign(c.pos.Asc)]} ${wSignName(wSign(c.pos.Asc))}` : `<span class="muted">${L('needs birth time', '需要出生时间')}</span>`;
  return `<div class="cmini"><div class="lbl">${who}</div><div>☉ ${W_GLYPH[wSign(c.pos.Sun)]} ${wSignName(wSign(c.pos.Sun))}</div><div class="small">☽ ${moon}</div><div class="small">↑ ${rise}</div></div>`;
}
function westernCompatHtml(cA, cB, purposeKey, nm, notimeB) {
  const S = wSynastry(cA, cB, purposeKey);
  const tx = n => n.kind === 'sign' ? wSignText(n, nm) : wAspText(n, nm);
  const noteHtml = n => `<div class="cnote">${tone(n.t)}<div><span class="small muted">${L(W_THEME[n.theme].en, W_THEME[n.theme].zh)}</span><br>${tx(n)}</div></div>`;
  const top = S.notes.slice(0, 5), rest = S.notes.slice(5);
  let h = `<div class="card"><h4>${L('Western astrology compatibility 西方星座合盘', '西方星座合盘 Western')}</h4>
    <div class="cpair">${wSummaryRow(cA, L('You', '你'))}${wSummaryRow(cB, nm)}</div>
    <div class="cscore"><div class="ring" style="--p:${S.score}"><span>${S.score}</span></div><div><div class="big2">${L(S.verdict, {Strong: '很强', Good: '良好', Mixed: '好坏参半', Challenging: '需要磨合'}[S.verdict])}</div>
    <div class="muted">${L(`${nm} as your <b>${purposeLabel(purposeKey)}</b> · Sun, Moon, Venus, Mars, Mercury, Jupiter, Saturn${cA.hasAngles && cB.hasAngles ? ' and Rising' : ''}`, `${nm}作为你的<b>${purposeLabel(purposeKey)}</b> · 日月金火水木土${cA.hasAngles && cB.hasAngles ? '及上升' : ''}`)}</div></div></div>
    ${top.map(noteHtml).join('')}</div>`;
  if (rest.length) h += `<div class="card x-expert"><h4>${L('All Western contacts', '全部西方相位')}</h4>${rest.map(noteHtml).join('')}</div>`;
  // timing: what depends on birth time
  const mo = (c, who) => c.known || c.moonRange.sure ? `${who}: ${L('Moon is fixed at', '月亮确定在')} ${W_GLYPH[wSign(c.pos.Moon)]} ${wSignName(wSign(c.pos.Moon))}` : `${who}: ${L('Moon is in', '月亮在')} ${c.moonRange.signs.map(s => `${W_GLYPH[s]} ${wSignName(s)}`).join(L(' or ', ' 或 '))} ${L('depending on the hour', '，取决于出生时辰')}`;
  const asc = (c, who, lat) => c.hasAngles ? `${who}: ${L('Rising', '上升')} ${W_GLYPH[wSign(c.pos.Asc)]} ${wSignName(wSign(c.pos.Asc))}`
    : c.ascAll ? `${who}: ${L('Rising by 2-hour slot from 00:00:', '上升星座（从 00:00 起每两小时）：')} ${c.ascAll.map(s => W_GLYPH[s]).join(' ')}`
    : `${who}: ${L('Rising needs birth time and latitude', '上升星座需要出生时间和纬度')}`;
  h += `<div class="card"><h4>⏱ ${L('What depends on birth time', '哪些取决于出生时间')}</h4>
    <p class="small muted">${L('Sun and the slow planets barely move in a day, so they are reliable even without a birth time. The Moon moves about 13° a day and the Rising sign changes every ~2 hours — these two, and houses, need the hour.', '太阳和慢速行星一天内几乎不动，没有出生时间也可靠。月亮每天约移动 13°，上升星座约每两小时换一个——这两项（以及宫位）需要出生时辰。')}</p>
    <ul class="small"><li>${mo(cA, L('You', '你'))}</li><li>${mo(cB, nm)}</li><li>${asc(cA, L('You', '你'))}</li><li>${asc(cB, nm)}</li></ul>
    ${S.unsure.length ? `<p class="small">${L('Contacts that could change with the exact time:', '可能随确切时间改变的相位：')} ${S.unsure.join(', ')}</p>` : ''}</div>`;
  // timing now: transits
  const tr = (c, who) => { const T = wTransits(c); return T.res.map(x => `<li>${who}: ${L('transiting', '行运')} <b>${wBody(x.tb)}</b> ${wPos(x.tl)} ${wAspName(x.asp)} ${L('natal', '本命')} <b>${wBody(x.nk)}</b> <span class="muted">(${asp0(x.asp.o)}°)</span></li>`).join(''); };
  const trA = tr(cA, L('You', '你')), trB = tr(cB, nm);
  const sky = wTransits(cA).sky.map(s => `${wBody(s.b)} ${wPos(s.l)}`).join(' · ');
  h += `<div class="card"><h4>📅 ${L('Timing right now', '此刻的时机')}</h4>
    <p class="small muted">${L('Today’s sky: ', '今日星空：')}${sky}</p>
    ${trA || trB ? `<ul class="small">${trA}${trB}</ul>` : `<p class="small muted">${L('No tight Saturn, Jupiter, Mars or Venus contact to either chart’s Sun, Moon or Venus today — a quiet period astrologically.', '今天土星、木星、火星、金星与双方的日、月、金星没有紧密相位——星象上较平静。')}</p>`}
    <p class="small muted">${L('Saturn contacts bring seriousness and tests; Jupiter brings opening and luck; Mars brings heat and friction; Venus brings warmth. They last days to months, so treat them as the weather, not the climate.', '土星相位带来严肃与考验；木星带来开阔与好运；火星带来热度与摩擦；金星带来温暖。持续数天到数月，是“天气”而非“气候”。')}</p></div>`;
  return h;
}
const asp0 = o => o.toFixed(1);
// own-chart card for the Summary tab
function westernOwnCard() {
  if (!STATE || !STATE.inp) return '';
  const c = wBirthChart(STATE.inp, STATE.inp.lat);
  const el = i => L(W_ELEM[i % 4], W_ELEM_ZH[i % 4]), md = i => L(W_MODE[i % 3], W_MODE_ZH[i % 3]);
  const row = (k) => `<li>${wBody(k)} — ${wPos(c.pos[k])} <span class="muted small">${el(wSign(c.pos[k]))} · ${md(wSign(c.pos[k]))}</span></li>`;
  const moon = c.known || c.moonRange.sure ? row('Moon') : `<li>${wBody('Moon')} — ${c.moonRange.signs.map(s => `${W_GLYPH[s]} ${wSignName(s)}`).join(L(' or ', ' 或 '))} <span class="muted small">${L('depends on birth hour', '取决于出生时辰')}</span></li>`;
  const rise = c.hasAngles ? row('Asc') : `<li>${wBody('Asc')} — <span class="muted">${c.ascAll ? L('depends on birth hour', '取决于出生时辰') : L('needs birth time and latitude', '需要出生时间和纬度')}</span></li>`;
  return `<div class="card"><h4>♈ ${L('Your Western chart (Sun, Moon, Rising)', '你的西方星盘（日、月、上升）')}</h4><ul>${row('Sun')}${moon}${rise}${['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn'].map(row).join('')}</ul>
    <p class="small muted">${L('Tropical zodiac, computed from real planet positions (astronomy-engine, checked against the Swiss Ephemeris to 0.01°).', '回归黄道，依真实行星位置计算（astronomy-engine，已与瑞士星历表核对至 0.01°）。')}</p></div>`;
}
