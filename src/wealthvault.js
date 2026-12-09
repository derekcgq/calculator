// ---------- 财库 wealth vault: traditional reading, conditional (not a prediction) ----------
const WV_VAULT = {0: ['未'], 1: ['戌'], 2: ['辰', '戌'], 3: ['丑'], 4: ['辰']};   // vault of each element; Earth is disputed (辰 or 戌)
const WV_EL_ZH = ['木','火','土','金','水'];
function wealthVaultCard() {
  const b = STATE.bazi; if (!b || !b.seasonal || !b.pillars) return '';
  const dmE = b.dmEl, wltE = (dmE + 2) % 5;
  const eN = e => L(EL_EN[e], WV_EL_ZH[e]);
  const ps = b.pillars, cand = WV_VAULT[wltE];
  const pn = p => L(p.en, p.zh);
  const wStemsOf = z => HIDDEN[z].split('').filter(h => stemEl(h) === wltE);
  const shown = ps.filter((p, i) => i !== 2 && stemEl(p.gan) === wltE);        // Wealth on a Heavenly Stem
  const trueV = ps.filter(p => cand.includes(p.zhi));                          // true 财库 pillars
  const kuCai = ps.filter(p => '辰戌丑未'.includes(p.zhi) && !cand.includes(p.zhi) && wStemsOf(p.zhi).length);
  const own = SEASON_MULT[seasonRel(b.dmEl, b.seasonEl)];
  const total = b.seasonal.reduce((x, y) => x + y, 0) - own;
  const share = b.seasonal[wltE] / total;
  const monthZ = ps[1].zhi;
  const fav = (b.favourable || []).includes(wltE);
  const t1 = share >= 0.2, t2 = b.ratio >= 0.35, t3 = fav;
  const chk = (ok, en, zh) => `<li>${ok ? '✅' : '▫️'} ${L(en, zh)}</li>`;
  let body = '';
  if (trueV.length) {
    const vs = trueV.map(p => `<b>${p.zhi}</b> (${pn(p)})`).join(L(' and ', '、'));
    const strongV = trueV.some(p => p.monthCmd || (b.seasonEl === 2 && '辰戌丑未'.includes(p.zhi)));
    body += `<p class="small">${L(`Your ${eN(wltE)} Wealth has a vault in your chart: ${vs}. ${strongV ? 'It sits in an Earth-season month, so it is read as a <b>strong vault 库</b>.' : 'It is not in an Earth-season month, so it may be a weaker <b>grave 墓</b> rather than a lively vault — the schools differ.'}`,
      `你的${eN(wltE)}财星在命局有库：${vs}。${strongV ? '它在土旺月令，按传统视为<b>旺库</b>。' : '它不在土旺月令，可能偏向<b>墓</b>而非有力之库——各派看法不一。'}`)}</p>`;
  } else {
    body += `<p class="small">${L(`No true vault for your ${eN(wltE)} Wealth: the branch ${cand.join(' / ')} does not appear in your chart.`, `你的${eN(wltE)}财星没有真正的财库：命局中未见 ${cand.join('／')}。`)}</p>`;
  }
  if (kuCai.length) body += `<p class="small">${L('Other storage branches that merely hide Wealth (库财, not the true vault): ', '其他只是藏有财星的库（库财，非真正财库）：')}${kuCai.map(p => `<b>${p.zhi}</b> (${pn(p)}, ${wStemsOf(p.zhi).join('')})`).join(', ')}</p>`;
  body += `<p class="small">${shown.length ? L(`Wealth <b>shows</b> on a stem (${shown.map(p => pn(p) + ' ' + p.gan).join(', ')}): it is out in the open, so a clash tends to hurt its root rather than open anything.`, `财星<b>透干</b>（${shown.map(p => pn(p) + p.gan).join('、')}）：财已显露，冲通常伤其根，而不是开库。`) : L('Wealth stays <b>hidden</b> (no Wealth stem shows): the storage idea applies more directly.', '财星<b>藏而不透</b>（天干无财）：库的说法较直接适用。')}</p>
    <div class="small muted">${L('Three tests the teachers use:', '老师们常用的三项检验：')}</div>
    <ul class="small" style="margin:4px 0">${chk(t1, `Wealth is strong enough (about ${Math.round(share * 100)}% of the chart)`, `财星够旺（约占命局 ${Math.round(share * 100)}%）`)}${chk(t2, 'The Day Master can carry it (support ' + Math.round(b.ratio * 100) + '%)', '日主担得起（支持 ' + Math.round(b.ratio * 100) + '%）')}${chk(t3, `${eN(wltE)} is a favourable element for this chart`, `${eN(wltE)}是此盘的喜用`)}</ul>`;
  if (trueV.length) {
    const clz = trueV.map(p => BRANCHES[(BRANCHES.indexOf(p.zhi) + 6) % 12]);
    const strongV = trueV.some(p => p.monthCmd || (b.seasonEl === 2 && '辰戌丑未'.includes(p.zhi)));
    const open = strongV && !shown.length && fav;
    body += `<p class="small"><b>${L('If a year or luck pillar clashes the vault', '若流年或大运冲库')} (${clz.join('/')})</b>: ${open ? L('the traditional reading calls this opening the vault — a possible time for stored resources to come out, though it still needs the three tests above.', '传统上称为开库——储存的资源有机会出来，但仍需上面三项检验。') : L('the conditions are not all met (strong vault, Wealth hidden, Wealth favourable), so the clash is read as shaking the root rather than opening a vault.', '条件未全部满足（库旺、财藏、财为喜），因此冲更像动摇根基，而不是开库。')}</p>`;
  }
  return `<div class="card"><h4>🏦 ${L('Wealth vault 财库', '财库')}</h4>${body}
    <p class="small muted">${L('A traditional reading, not a prediction: having a vault only sets the conditions — strong Wealth, a Day Master that can carry it and the right timing still matter. Schools disagree (for Earth, the vault is 辰 or 戌 depending on the teacher; both are shown). Not financial advice.', '传统论法，并非预测：有库只是具备条件——还要财旺、身能担财和合适的时机。各派说法不同（土的库有辰、戌两说，这里两者都列出）。不构成财务建议。')}</p></div>`;
}
