// ---------- Day Master balance: gauge + support vs drain + "same Ten God, different role" ----------
const BAL_EL_ZH = ['木','火','土','金','水'];
const balEl = e => L(EL_EN[e], BAL_EL_ZH[e]);
const BAL_ZONE = {lo: 0.35, hi: 0.56};   // matches the Weak/Slightly-weak and Slightly-strong/Strong cut-offs in computeBazi
function balGauge(r) {
  const cx = 160, cy = 135, R = 105, rr = 82, lo = 0.08, hi = 0.8;
  const ang = v => Math.PI * (1 - (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo));   // π (left) → 0 (right)
  const pt = (a, rad) => `${(cx + rad * Math.cos(a)).toFixed(1)},${(cy - rad * Math.sin(a)).toFixed(1)}`;
  const arc = (v1, v2, col) => { const a1 = ang(v1), a2 = ang(v2); return `<path d="M${pt(a1, R)} A${R},${R} 0 0 1 ${pt(a2, R)} L${pt(a2, rr)} A${rr},${rr} 0 0 0 ${pt(a1, rr)} Z" fill="${col}"/>`; };
  const a = ang(r);
  return `<svg viewBox="0 0 320 170" width="100%" style="max-width:340px" role="img" aria-label="${L('Day Master balance gauge', '日主平衡仪表')}">
    ${arc(lo, BAL_ZONE.lo, '#5b9bd5')}${arc(BAL_ZONE.lo, BAL_ZONE.hi, '#6cc08b')}${arc(BAL_ZONE.hi, hi, '#e0603d')}
    <line x1="${cx}" y1="${cy}" x2="${(cx + (rr - 6) * Math.cos(a)).toFixed(1)}" y2="${(cy - (rr - 6) * Math.sin(a)).toFixed(1)}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="9" fill="currentColor"/>
    <text x="38" y="158" font-size="12" fill="#5b9bd5" text-anchor="middle">${L('Too little 不足', '不足')}</text>
    <text x="160" y="36" font-size="12" fill="#6cc08b" text-anchor="middle">${L('Well matched 配合得宜', '配合得宜')}</text>
    <text x="282" y="158" font-size="12" fill="#e0603d" text-anchor="middle">${L('Too much 太过', '太过')}</text></svg>`;
}
function strengthBalanceCard() {
  const b = STATE.bazi; if (!b || !b.seasonal) return '';
  const dmE = b.dmEl, resE = (dmE + 4) % 5, outE = (dmE + 1) % 5, wltE = (dmE + 2) % 5, offE = (dmE + 3) % 5;
  const own = SEASON_MULT[seasonRel(dmE, b.seasonEl)];
  const total = b.seasonal.reduce((x, y) => x + y, 0) - own;
  const sh = {peer: (b.seasonal[dmE] - own) / total, resource: b.seasonal[resE] / total, output: b.seasonal[outE] / total, wealth: b.seasonal[wltE] / total, officer: b.seasonal[offE] / total};
  const bar = (key, name, e, col) => `<div style="display:flex;align-items:center;gap:8px;margin:4px 0"><span class="small" style="width:132px">${name} <span class="muted">${balEl(e)}</span></span><span style="flex:1;background:var(--line);border-radius:6px;height:10px"><span style="display:block;height:10px;border-radius:6px;width:${Math.round(sh[key] * 100)}%;background:${col}"></span></span><b class="small" style="width:38px;text-align:right">${Math.round(sh[key] * 100)}%</b></div>`;
  const r = b.ratio, zone = r < BAL_ZONE.lo ? 'low' : r > BAL_ZONE.hi ? 'high' : 'mid';
  const zoneTxt = {low: L('on the <b>too-little</b> side: the chart gives you less support than the pressure around you', '偏向<b>不足</b>：命局给你的支持少于周围的压力'),
    mid: L('in the <b>well-matched</b> zone: support and drain are reasonably balanced', '处于<b>配合得宜</b>区：支持与消耗大致平衡'),
    high: L('on the <b>too-much</b> side: lots of support and little to spend it on — strength turns into stubbornness or restlessness', '偏向<b>太过</b>：支持很多而可发挥的出口少——力量容易变成固执或焦躁')}[zone];
  const f = b.follow && !b.follow.tentative;
  const chk = (ok, en, zh) => `<li>${ok ? '✅' : '▫️'} ${L(en, zh)}</li>`;
  const g = b.groupScore, strong = b.strong;
  const has = k => g[k] >= 0.5;
  const ctx = [];
  const gl = (k, zh, en) => `<b>${L(en, zh)}</b>`;
  if (has('peer')) ctx.push([gl('peer', '比劫', 'Companions 比劫'), strong ? L('too many of the same kind — rivals and money competition; share, don’t fight', '同类偏多——容易有竞争、争财；学会分享而不是硬碰硬') : L('helps the self — friends and allies hold you up', '帮身——朋友与同伴撑住你')]);
  if (has('resource')) ctx.push([gl('resource', '印星', 'Resource 印星'), strong ? L('already strong, so more Resource isn’t always welcome — can make you over-protected or passive', '本已偏强，再多印未必宜——可能过度保护、变得被动') : L('supports and nourishes — study, mentors and rest recharge you', '支持生身——学习、贵人与休息能为你充电')]);
  if (has('output')) ctx.push([gl('output', '食伤', 'Output 食伤'), strong ? L('a strong Day Master can vent and show talent: creativity, speaking, skills pay off', '日主有力可洩秀：创意、表达、技能能发挥') : L('a weak Day Master must watch the drain — don’t overspend energy on output', '身弱要留意洩耗——别把精力过度耗在输出上')]);
  if (has('wealth')) ctx.push([gl('wealth', '财星', 'Wealth 财星'), strong ? L('you can carry it: money chances are usable', '承担得起：财运机会可以用上') : L('it is heavy: an imbalance here isn’t the same as real-world wealth — more responsibility than cash', '偏重：失衡不等于现实财富——责任多过现金')]);
  if (has('officer')) {
    const hasKill = b.pillars.some((p, i) => i !== 2 && p.stemGod === '七杀') || b.pillars.some(p => p.hidden.some(h => h.god === '七杀'));
    const hasEat = b.pillars.some((p, i) => i !== 2 && p.stemGod === '食神') || b.pillars.some(p => p.hidden.some(h => h.god === '食神'));
    ctx.push([gl('officer', '官杀', 'Officer 官杀'), (strong ? L('it depends on control and capacity — strength alone doesn’t turn pressure into authority', '要看制化与承受——光有身强并不会自动把压力变成权力') : L('pressure that needs transforming — Resource (印) or a controller is needed to turn it into position', '压力需要化解——要靠印或制来把压力化为地位')) + (hasKill && hasEat ? L(' You do have a 食神 to control the 七杀, which helps.', ' 你命中有食神制七杀，较有利。') : hasKill ? L(' No 食神 shows to control the 七杀, so it may feel like plain pressure.', ' 命中未见食神制七杀，可能更像单纯的压力。') : '')]);
  }
  return `<div class="card"><h4>⚖️ ${L('Day Master balance 身强身弱', '日主平衡 身强身弱')}</h4>
    <div style="text-align:center">${balGauge(r)}</div>
    <p><b>${b.label}</b> · ${L('support', '支持')} ${Math.round(r * 100)}% — ${f ? L('this chart is read as a <b>follow structure</b> (从格): the usual weak/strong rules reverse.', '此盘按<b>从格</b>论：一般的强弱取用法则会反过来。') : zoneTxt + L('.', '。')}</p>
    <div class="small muted">${L('Not just a count — three things are checked:', '不只是数量——还要看三件事：')}</div>
    <ul class="small" style="margin:4px 0">${chk(b.deLing, `Season 得令: you are born in ${b.seasonEl === 2 ? "an" : "a"} ${EL_EN[b.seasonEl]} month, which ${b.deLing ? 'backs' : 'does not back'} your Day Master`, `季节 得令：你生于${BAL_EL_ZH[b.seasonEl]}月令，${b.deLing ? '月令帮身' : '月令不帮身'}`)}
      ${chk(b.deDi, 'Roots 得地: your element sits hidden in a branch (a root)', '根气 得地：你的五行藏于地支中（有根）')}
      ${chk(b.deShi, 'Allies 得势: two or more other stems are your element or Resource', '帮手 得势：另有两个以上天干是你的同类或印')}</ul>
    <div class="small"><b>${L('Support 生扶', '生扶（支持）')}</b></div>${bar('resource', L('Resource 印', '印星'), resE, '#6cc08b')}${bar('peer', L('Companion 比劫', '比劫'), dmE, '#6cc08b')}
    <div class="small"><b>${L('Drain 剋洩耗', '剋洩耗（消耗）')}</b></div>${bar('output', L('Output 食伤', '食伤'), outE, '#e0603d')}${bar('wealth', L('Wealth 财', '财星'), wltE, '#e0603d')}${bar('officer', L('Officer 官杀', '官杀'), offE, '#e0603d')}
    ${ctx.length ? `<div class="small" style="margin-top:8px"><b>${L('Same Ten God, different role — in your chart:', '同一十神，作用不同——在你的命盘中：')}</b></div>${ctx.map(c => `<div class="small" style="margin:4px 0">${c[0]}: ${c[1]}</div>`).join('')}` : ''}
    <p class="small muted">${L('The gauge is an illustration, not a good-or-bad score: more strength is not automatically better, and weak does not automatically mean a follow structure. Combinations in the chart can also shift how an element behaves.', '仪表只是示意，不是吉凶分数：并非越强越好，身弱也不会自动成为从格。命局中的合也会改变五行的表现。')}</p></div>`;
}
