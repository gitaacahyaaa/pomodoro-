import React from 'react';

const mix = (a, b, t) => {
  const p = h => (h.length === 4 ? '#' + [...h.slice(1)].map(c => c + c).join('') : h) && [1, 3, 5].map(i => parseInt((h.length === 4 ? '#' + [...h.slice(1)].map(c => c + c).join('') : h).slice(i, i + 2), 16));
  const x = p(a), y = p(b);
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
};
const TIERS = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary', 'Secret'];
const RC = { Common: '#92a98a', Uncommon: '#78a99e', Rare: '#78a4c5', Epic: '#a28ac5', Legendary: '#d7a84c', Secret: '#d284a1' };
const DRESS = ['#f4b6bd', '#f6d79a', '#b5d6c0', '#b3c4e6', '#d3b6e3', '#f5c48f', '#f0aa98', '#b0d6dc'];
const EYE = ['#6b5a8a', '#4f8a80', '#7a5540', '#4d79b0', '#a0607f'];
const VAR = ['#f0c9a0', '#8a6a5a', '#e7b7c8', '#a9c3d8', '#c9a0d8', '#d9b46a'];
const TYPES = [
  [/anjing laut/, 'misc', '#9db7d3'], [/kucing|macan|singa/, 'cat', '#d9b48f'], [/rubah/, 'fox', '#e38d4f'],
  [/panda/, 'panda', '#45424d'], [/beruang/, 'bear', '#a0725a'], [/kelinci/, 'rabbit', '#f2e6ef'],
  [/anjing/, 'dog', '#bd8f66'], [/katak/, 'frog', '#8fc28b'], [/naga/, 'dragon', '#c9715a'],
  [/rusa/, 'deer', '#bf9264'], [/domba/, 'sheep', '#f5f0e6'], [/tikus|hamster/, 'mouse', '#cdc3d3'],
  [/ayam|bebek|angsa|phoenix/, 'bird', '#f4d26e'],
];

export default function PetArt({ pet, size = 72 }) {
  const id = pet?.id ?? 0, kind = (pet?.kind || '').toLowerCase(), rare = pet?.rarity || 'Common';
  const tier = Math.max(0, TIERS.indexOf(rare)), accent = RC[rare] || RC.Common;
  const [, type, base] = TYPES.find(t => t[0].test(kind)) || [0, 'misc', '#9db7d3'];
  const hair = mix(base, VAR[id % 6], 0.28), hairD = mix(hair, '#2b2230', 0.38), hairL = mix(hair, '#ffffff', 0.4);
  const inner = type === 'panda' ? '#9a97a3' : '#f2b5b8', dress = DRESS[(id + tier) % DRESS.length], eye = EYE[id % 5], u = `pa${id}`;
  const st = id % 4, long = tier >= 3, gold = '#f1cf7a', tip = tier >= 3 ? mix(hairD, accent, 0.55) : hairD, dr = tier === 5 ? '#5b4a9c' : dress;
  const sp = (x, y, r, f = '#fff3a8') => <path key={`${x}${y}`} d={`M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`} fill={f}/>;

  const ear = {
    cat: <><path d="M45 66 38 22 72 46Z" fill={hair}/><path d="M47 56 45 33 62 46Z" fill={inner}/></>,
    fox: <><path d="M44 66 34 14 74 44Z" fill={hair}/><path d="M47 56 41 29 63 45Z" fill={inner}/></>,
    bear: <><circle cx="47" cy="48" r="15" fill={hair}/><circle cx="47" cy="48" r="8" fill={inner}/></>,
    rabbit: <><ellipse cx="56" cy="22" rx="10" ry="27" transform="rotate(-10 56 22)" fill={hair}/><ellipse cx="56" cy="24" rx="5.5" ry="19" transform="rotate(-10 56 24)" fill={inner}/></>,
    dog: <path d="M46 54Q24 58 30 96Q50 94 54 68Z" fill={hairD}/>,
    frog: <><circle cx="54" cy="44" r="13" fill={hair}/><circle cx="54" cy="44" r="7" fill={hairL}/></>,
    dragon: <path d="M58 50Q50 24 36 18Q42 34 44 58Z" fill="#f1d58a" stroke="#d1b061" strokeWidth="1.5"/>,
    deer: <path d="M58 50Q52 28 40 16M52 32Q44 32 38 36M55 40Q48 40 44 44" stroke="#c49a6a" strokeWidth="5" fill="none" strokeLinecap="round"/>,
    sheep: <><circle cx="45" cy="52" r="12" fill="#fffdf6"/><circle cx="39" cy="68" r="10" fill="#fffdf6"/><circle cx="54" cy="42" r="10" fill="#fffdf6"/></>,
    mouse: <><circle cx="46" cy="50" r="16" fill={hair}/><circle cx="46" cy="50" r="9" fill={inner}/></>,
  }[type];
  const tail = {
    cat: <path d="M104 140Q146 146 138 102" stroke={hair} strokeWidth="10" fill="none" strokeLinecap="round"/>,
    fox: <><path d="M102 142Q152 158 148 98Q128 120 102 126Z" fill={hair}/><path d="M148 98Q146 114 134 120Q144 112 148 98Z" fill="#fff"/></>,
    dog: <path d="M104 140Q128 140 125 114" stroke={hair} strokeWidth="9" fill="none" strokeLinecap="round"/>,
    dragon: <path d="M104 142Q142 152 146 120" stroke={hair} strokeWidth="9" fill="none" strokeLinecap="round"/>,
    mouse: <path d="M104 144Q134 150 130 126" stroke="#f2b5b8" strokeWidth="4" fill="none" strokeLinecap="round"/>,
  }[type] || (['rabbit', 'bear', 'panda', 'sheep'].includes(type) ? <circle cx="108" cy="144" r="8" fill="#fffaf2"/> : null);

  const acc = [
    <><path d="M50 40 36 33v16Zm0 0 14-7v16Z" fill="#f48fa0"/><circle cx="50" cy="40" r="4" fill="#ffd9de"/></>,
    <g transform="translate(46 38)"><circle r="3.5" fill="#fff3c4"/>{[0, 72, 144, 216, 288].map(a => <ellipse key={a} cy="-7" rx="3.6" ry="5" fill="#fff" stroke="#f0c7cf" transform={`rotate(${a})`}/>)}<circle r="3" fill="#f6d070"/></g>,
    <><path d="M44 40Q80 12 116 40" stroke="#8fb07a" strokeWidth="5" fill="none" strokeLinecap="round"/>{[56, 72, 88, 104].map((x, i) => <ellipse key={x} cx={x} cy={26 - (i % 2 ? 0 : 3) + (i % 3) * 2} rx="5" ry="3" fill="#a9c98e" transform={`rotate(${i % 2 ? 30 : -30} ${x} 26)`}/>)}<circle cx="80" cy="22" r="4.5" fill="#fff"/></>,
    <><path d="M54 38 60 20 70 31 80 12 90 31 100 20 106 38Z" fill={gold} stroke="#fff6cf" strokeWidth="1.5" strokeLinejoin="round"/><circle cx="80" cy="27" r="4.5" fill={accent} stroke="#fff" strokeWidth="1.2"/><circle cx="62" cy="32" r="2.5" fill="#fff"/><circle cx="98" cy="32" r="2.5" fill="#fff"/></>,
    <><ellipse cx="80" cy="8" rx="30" ry="7" fill="none" stroke="#fff3b0" strokeWidth="6" opacity=".5"/><ellipse cx="80" cy="8" rx="30" ry="7" fill="none" stroke={gold} strokeWidth="3.5"/><path d="M56 40 60 20 70 31 80 14 90 31 100 20 104 40Z" fill={gold} stroke="#fff6cf" strokeWidth="1.5" strokeLinejoin="round"/><circle cx="80" cy="29" r="5" fill="#ff9fb8" stroke="#fff" strokeWidth="1.2"/></>,
    <><ellipse cx="80" cy="8" rx="32" ry="7.5" fill="none" stroke={`url(#${u}r)`} strokeWidth="4.5"/>{sp(80, 0, 8, '#fff')}{sp(52, 10, 5, '#ffd3ea')}{sp(108, 10, 5, '#a9e6ff')}<path d="M44 52Q16 76 28 112M116 52Q144 76 132 112" stroke={`url(#${u}r)`} strokeWidth="4" fill="none" strokeLinecap="round"/></>,
  ][tier];

  return (
    <svg className={`pet-art pet-art-${rare.toLowerCase()}`} width={size} height={size} viewBox="0 0 160 160" role="img" aria-label={`${pet?.name || 'Karakter'} — ${pet?.kind || ''}`} style={{ overflow: 'visible' }}>
      <defs>
        <radialGradient id={`${u}s`} cx=".38" cy=".28" r=".85"><stop stopColor="#fffaf5"/><stop offset="1" stopColor="#f7d8c6"/></radialGradient>
        <linearGradient id={`${u}h`} x1="0" y1="0" x2="0" y2="1">{tier === 5 ? <><stop stopColor="#ffd3ea"/><stop offset=".5" stopColor="#d9ccff"/><stop offset="1" stopColor="#a9e6ff"/></> : <><stop stopColor={hairL}/><stop offset=".35" stopColor={hair}/><stop offset="1" stopColor={tip}/></>}</linearGradient>
        <linearGradient id={`${u}d`} x1="0" y1="0" x2="0" y2="1"><stop stopColor={mix(dr, '#fff', 0.3)}/><stop offset="1" stopColor={dr}/></linearGradient>
        <radialGradient id={`${u}e`} cx=".4" cy=".2" r=".9"><stop stopColor={mix(eye, '#fff', 0.45)}/><stop offset=".55" stopColor={eye}/><stop offset="1" stopColor={mix(eye, '#1d1626', 0.6)}/></radialGradient>
        <linearGradient id={`${u}r`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffc6e5" stopOpacity=".9"/><stop offset=".5" stopColor="#c9d4ff" stopOpacity=".9"/><stop offset="1" stopColor="#b6f2e0" stopOpacity=".9"/></linearGradient><radialGradient id={`${u}a`}><stop stopColor={accent} stopOpacity=".42"/><stop offset="1" stopColor={accent} stopOpacity="0"/></radialGradient>
      </defs>
      {tier >= 2 && <circle cx="80" cy="84" r="76" fill={`url(#${u}a)`}/>}
      {tier >= 4 && <g className="spin" opacity=".9">{Array.from({ length: 12 }, (_, i) => <path key={i} d="M80 84 74 -16 86 -16Z" transform={`rotate(${i * 30} 80 84)`} fill={tier === 5 ? '#d9ccff' : '#ffe9a0'} opacity=".22"/>)}</g>}
      {(tier >= 3 || pet?.evolved) && <g transform={`translate(80 110) scale(${tier >= 4 ? 1.35 : tier === 3 ? 1 : 0.7}) translate(-80 -110)`} stroke={tier === 5 ? '#fff' : tier === 4 ? '#d9b35a' : accent} strokeWidth="1.5" strokeLinejoin="round">
        {[0, 1].map(m => <g key={m} transform={m ? 'translate(160 0) scale(-1 1)' : ''}><path d="M52 106Q12 56 2 86Q-2 118 46 136Q38 118 52 106Z" fill={tier === 5 ? `url(#${u}r)` : tier === 4 ? '#f7e2a0' : tier === 3 ? mix(accent, '#fff', 0.5) : '#fff'}/><path d="M50 114Q20 90 12 108Q16 126 46 130Z" fill="#fff" fillOpacity=".55" stroke="none"/></g>)}
      </g>}
      {tail}
      <g fill={`url(#${u}h)`}>{long ? <path d="M36 70Q28 24 80 22Q132 24 124 70L138 146Q118 134 112 118H48Q42 134 22 146Z"/> : [
        <path d="M38 72Q34 26 80 24Q126 26 122 72L126 128Q112 138 104 120H56Q48 138 34 128Z"/>,
        <><path d="M38 72Q34 26 80 24Q126 26 122 72L120 108Q100 114 80 108Q60 114 40 108Z"/><path d="M42 74Q12 80 18 124Q34 130 42 106Z"/><path d="M118 74Q148 80 142 124Q126 130 118 106Z"/><circle cx="40" cy="76" r="5" fill={accent}/><circle cx="120" cy="76" r="5" fill={accent}/></>,
        <path d="M36 74Q34 26 80 24Q126 26 124 74L122 106Q100 114 80 106Q60 114 38 106Z"/>,
        <><path d="M36 72Q34 26 80 24Q126 26 124 72L122 112Q100 118 80 110Q60 118 38 112Z"/><path d="M118 60Q152 62 146 122Q132 104 120 86Z"/><circle cx="120" cy="62" r="5" fill={accent}/></>][st]}</g>
      <g fill={`url(#${u}h)`}><g>{ear}</g><g transform="translate(160 0) scale(-1 1)">{ear}</g></g>
      {type === 'bird' && <path d="M70 46Q72 24 80 36Q86 20 90 46Z" fill={hair} stroke={hairD} strokeOpacity=".3"/>}
      <ellipse cx="80" cy="154" rx="30" ry="4" fill="#5a4a40" opacity=".12"/>
      <ellipse cx="68" cy="152" rx="9" ry="5" fill="#e9b9a6"/><ellipse cx="92" cy="152" rx="9" ry="5" fill="#e9b9a6"/>
      {tier >= 2 && <path d="M56 112 28 152Q80 168 132 152L104 112Z" fill={tier === 4 ? mix(gold, '#fff', 0.2) : tier === 5 ? '#7c68c4' : accent} opacity=".65"/>}
      {tier >= 4 && <path d="M52 128 34 158Q80 170 126 158L108 128Z" fill={`url(#${u}d)`} stroke={gold} strokeWidth="2.5"/>}
      <path d="M60 112Q80 104 100 112L110 150Q80 160 50 150Z" fill={`url(#${u}d)`} stroke={tier >= 4 ? gold : '#fff'} strokeOpacity={tier >= 4 ? 1 : 0.6} strokeWidth={tier >= 4 ? 2.5 : 1.5}/>
      {tier === 0 && <g fill="#fff7ed"><circle cx="68" cy="136" r="2"/><circle cx="84" cy="142" r="2"/><circle cx="96" cy="132" r="2"/><circle cx="76" cy="124" r="1.6"/></g>}
      {tier === 1 && <><path d="M68 118H92L98 152Q80 158 62 152Z" fill="#fffaf0"/><path d="M80 126 70 120v12Zm0 0 10-6v12Z" fill={accent}/></>}
      {tier === 2 && <g fill={dress} stroke="#fff" strokeOpacity=".7">{[56, 68, 80, 92, 104].map(x => <circle key={x} cx={x} cy="151" r="6.5"/>)}</g>}
      {tier >= 3 && tier < 5 && <><path d="M56 132Q80 140 104 132" stroke={gold} strokeWidth="5" fill="none"/><circle cx="80" cy="122" r="5.5" fill={accent} stroke={gold} strokeWidth="2"/></>}
      {tier >= 4 && <><circle cx="54" cy="113" r="7" fill={gold}/><circle cx="106" cy="113" r="7" fill={gold}/></>}
      {tier === 5 && <><g fill="#fff">{[[66, 128], [92, 140], [100, 124], [72, 146], [84, 120]].map(([x, y]) => sp(x, y, 3, '#fff'))}</g><path d="M54 134Q80 148 106 132" stroke={`url(#${u}r)`} strokeWidth="6" fill="none" strokeLinecap="round"/></>}
      <path d="M62 124Q80 134 98 124" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="2.5" strokeLinecap="round"/>
      <ellipse cx="55" cy="124" rx="7" ry="9" fill={dr} transform="rotate(14 55 124)"/><ellipse cx="105" cy="124" rx="7" ry="9" fill={dr} transform="rotate(-14 105 124)"/>
      <circle cx="53" cy="134" r="5" fill={`url(#${u}s)`}/><circle cx="107" cy="134" r="5" fill={`url(#${u}s)`}/>
      {pet?.evolved && <path d="m80 128 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#f8dc86" stroke="#d2a850"/>}
      <ellipse cx="80" cy="78" rx="43" ry="38" fill={`url(#${u}s)`} stroke="#e3b9a2" strokeWidth="1.4"/>
      <path d="M38 76Q36 32 80 30Q124 32 122 76Q110 58 98 54Q90 64 80 54Q70 64 62 54Q50 58 38 76Z" fill={`url(#${u}h)`}/>
      <path d="M52 46Q64 34 80 36" stroke="#fff" strokeOpacity=".45" strokeWidth="3" strokeLinecap="round" fill="none"/>
      {[63, 97].map((x, i) => <g key={x}>
        <ellipse cx={x} cy="86" rx="8.5" ry="11" fill={`url(#${u}e)`}/>
        <ellipse cx={x} cy="88" rx="4" ry="6" fill="#1d1626" opacity=".55"/>
        <circle cx={x + 3} cy="81" r="3.4" fill="#fff"/><circle cx={x - 3} cy="91" r="1.7" fill="#fff" opacity=".9"/>
        <path d={i ? 'M88 80Q96 72 107 80' : 'M53 80Q64 72 72 80'} stroke="#3a2a33" strokeWidth="2.4" fill="none" strokeLinecap="round"/>
      </g>)}
      <ellipse cx="50" cy="100" rx="8" ry="4.5" fill="#f08c9a" opacity=".5"/><ellipse cx="110" cy="100" rx="8" ry="4.5" fill="#f08c9a" opacity=".5"/>
      <path d="M75 101Q80 106 85 101" stroke="#a8605f" strokeWidth="2" fill="none" strokeLinecap="round"/>
      {acc}
      {tier >= 3 && <g className="spin slow">{sp(80, 6, 5)}{sp(154, 84, 4)}{sp(80, 160, 5)}{sp(6, 84, 4)}</g>}
      {tier >= 3 && <g fill="#fff3a8"><path d="m26 64 2.4-6 2.4 6 6 2.4-6 2.4-2.4 6-2.4-6-6-2.4z"/><path d="m128 50 2-5 2 5 5 2-5 2-2 5-2-5-5-2z"/></g>}
    </svg>
  );
}
