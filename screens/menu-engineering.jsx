// Menu Engineering — popolarità × margine (refined)
function MenuEngineering({ go }) {
  const M = window.MOCK;
  const [hovered, setHovered] = React.useState(null);
  const [filter, setFilter] = React.useState('Tutti');

  const dishes = M.dishes;
  const maxMargin = 16;
  const xMid = 0.5;
  const yMid = 9.5;

  // cls → new quadrant key
  // star = top-right (high pop, high margin)        → protect
  // plowhorse = bottom-right (high pop, low margin) → optimize
  // puzzle = top-left (low pop, high margin)        → promote
  // dog = bottom-left (low pop, low margin)         → review
  const Q = {
    protect:  { key:'protect',  label:'Da proteggere', sub:'vendono molto · margine alto', color:'#4F6F52', dark:'#34503A', bg:'#E6EEE7', cls:'star' },
    optimize: { key:'optimize', label:'Da ottimizzare', sub:'vendono molto · margine basso', color:'#C68A2E', dark:'#8A5E18', bg:'#F6E8C9', cls:'plowhorse' },
    promote:  { key:'promote',  label:'Da promuovere', sub:'margine alto · vendono poco',   color:'#3D7079', dark:'#1F4D55', bg:'#D9E5E8', cls:'puzzle' },
    review:   { key:'review',   label:'Da rivedere',   sub:'vendono poco · margine basso',  color:'#B05A3C', dark:'#7E3925', bg:'#F1DBD0', cls:'dog' },
  };
  const clsToQ = { star: Q.protect, plowhorse: Q.optimize, puzzle: Q.promote, dog: Q.review };

  const counts = {
    protect:  dishes.filter(d => d.cls==='star').length,
    optimize: dishes.filter(d => d.cls==='plowhorse').length,
    promote:  dishes.filter(d => d.cls==='puzzle').length,
    review:   dishes.filter(d => d.cls==='dog').length,
  };

  const filtered = filter === 'Tutti' ? dishes : dishes.filter(d => clsToQ[d.cls].label === filter);

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-title">Menu Engineering</h1>
          <div className="page-sub">Analisi dei piatti per popolarità, margine e impatto economico · {M.locale.period}</div>
        </div>
        <div className="page-actions">
          <button className="btn"><Icon name="filter" size={14}/> Filtra</button>
          <button className="btn"><Icon name="download" size={14}/> Esporta</button>
        </div>
      </div>

      {/* MAIN MAP CARD */}
      <div className="card" style={{marginBottom: 16, background:'#FDFBF5'}}>
        <div className="card-head" style={{alignItems:'flex-start'}}>
          <div>
            <div className="card-title">Mappa redditività del menu</div>
            <div className="card-sub">Piatti posizionati per vendite e margine unitario · 9 piatti · 2.916 coperti</div>
          </div>
          <div className="row" style={{gap:14, flexWrap:'wrap', justifyContent:'flex-end'}}>
            <QLegend q={Q.protect}/>
            <QLegend q={Q.optimize}/>
            <QLegend q={Q.promote}/>
            <QLegend q={Q.review}/>
          </div>
        </div>
        <div style={{padding:'12px 24px 20px', width:'100%'}}>
          <ScatterChart
            dishes={dishes}
            hovered={hovered}
            setHovered={setHovered}
            go={go}
            maxMargin={maxMargin}
            xMid={xMid}
            yMid={yMid}
            Q={Q}
            clsToQ={clsToQ}
          />
        </div>
      </div>

      {/* QUADRANT SUMMARIES */}
      <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:12, marginBottom: 16}}>
        {['protect','optimize','promote','review'].map(k => (
          <QuadrantCard key={k} q={Q[k]} count={counts[k]} dishes={dishes.filter(d => clsToQ[d.cls].key === k)} go={go}/>
        ))}
      </div>

      {/* TABLE */}
      <div className="card">
        <div className="filter-bar">
          <div className="search">
            <Icon name="search" size={14}/> <input placeholder="Cerca piatto…"/>
          </div>
          <div className="chips">
            {['Tutti','Da proteggere','Da ottimizzare','Da promuovere','Da rivedere'].map(f => {
              const ct = f==='Tutti' ? dishes.length
                : f==='Da proteggere'  ? counts.protect
                : f==='Da ottimizzare' ? counts.optimize
                : f==='Da promuovere'  ? counts.promote : counts.review;
              return (
                <button key={f} className={`chip ${filter===f?'active':''}`} onClick={()=>setFilter(f)}>
                  {f}<span className="ct">{ct}</span>
                </button>
              );
            })}
          </div>
          <div style={{marginLeft:'auto', display:'flex', gap:6}}>
            <button className="chip">Categoria: tutte</button>
            <button className="chip">Ordina: margine totale</button>
          </div>
        </div>
        <table className="tbl">
          <thead>
            <tr>
              <th>Piatto</th>
              <th>Classificazione</th>
              <th className="right">Venduti</th>
              <th className="right">Prezzo netto</th>
              <th className="right">Food cost</th>
              <th className="right">Margine / piatto</th>
              <th className="right">Margine totale</th>
              <th>Stato</th>
              <th>Azione</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(d => {
              const q = clsToQ[d.cls];
              return (
                <tr key={d.id} className="row-link" onClick={() => go('recipe-detail', { id: d.id })}>
                  <td><div style={{display:'flex', flexDirection:'column'}}><span style={{fontWeight:500}}>{d.name}</span><span style={{fontSize:11.5, color:'var(--muted-2)'}}>{d.cat}</span></div></td>
                  <td><QBadge q={q}/></td>
                  <td className="right mono">{d.sold}</td>
                  <td className="right mono">{FMT_EUR(d.price, 2)}</td>
                  <td className="right mono" style={{color: d.fcNow > 0.30 ? '#B05A3C' : d.fcNow > 0.27 ? '#C68A2E' : 'var(--ink)'}}>{(d.fcNow*100).toFixed(1)}%</td>
                  <td className="right mono">{FMT_EUR(d.marginUnit, 2)}</td>
                  <td className="right mono" style={{fontWeight:600}}>{FMT_EUR(d.marginTotal)}</td>
                  <td><StatusPill status={d.status}/></td>
                  <td><span style={{fontSize:12, color:'var(--muted)'}}>{q.label.replace('Da ','').replace(/^./, c=>c.toUpperCase())}</span></td>
                  <td><Icon name="chevron-right" size={14}/></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

/* ─────────────── SCATTER CHART ─────────────── */
function ScatterChart({ dishes, hovered, setHovered, go, maxMargin, xMid, yMid, Q, clsToQ }) {
  const W = 1000, H = 620;
  const padL = 76, padR = 48, padT = 64, padB = 88;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;

  const xToPx = (x) => padL + ((x - 0.05) / 0.90) * innerW;
  const yToPx = (y) => padT + innerH - (y / maxMargin) * innerH;
  const xMidPx = xToPx(xMid);
  const yMidPx = yToPx(yMid);

  // Per-dish visual nudges to prevent collisions while keeping a uniform
  // "name below the bubble" rule. Pixel space.
  const NUDGE = {
    carbonara:    { dx:  16, dy: -10 },
    ragu:         { dx: -10, dy:  12 },
    trapanese:    { dx:  -4, dy: -10 },
    polpette:     { dx:   6, dy:  10 },
    cacio:        { dx:  -8, dy: -10 },
    fruttidimare: { dx:   6, dy: -12 },
    pistacchio:   { dx:  -4, dy:  16 },
    cannolo:      { dx: -22, dy:  -2 },
    tiramisu:     { dx:  22, dy:   8 },
  };

  const shortName = (n) => n.replace('Pasta alla ','').replace('Pasta al ','').replace('Pasta con ','');

  // Quadrant corner positions
  const corners = [
    { q: Q.promote,  x: padL + 16,        y: padT + 18,        align: 'start' },
    { q: Q.protect,  x: W - padR - 16,    y: padT + 18,        align: 'end'   },
    { q: Q.review,   x: padL + 16,        y: H - padB - 38,    align: 'start' },
    { q: Q.optimize, x: W - padR - 16,    y: H - padB - 38,    align: 'end'   },
  ];

  return (
    <div style={{position:'relative'}}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width:'100%', height:'auto', display:'block' }}>
        <defs>
          <filter id="bubShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="2.6"/>
            <feOffset dx="0" dy="1.6" result="b"/>
            <feComponentTransfer><feFuncA type="linear" slope="0.22"/></feComponentTransfer>
            <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <radialGradient id="sheen" cx="35%" cy="28%" r="70%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.40"/>
            <stop offset="55%" stopColor="#fff" stopOpacity="0.05"/>
            <stop offset="100%" stopColor="#fff" stopOpacity="0"/>
          </radialGradient>
          <radialGradient id="ringGlow" cx="50%" cy="50%" r="50%">
            <stop offset="60%" stopColor="#34503A" stopOpacity="0"/>
            <stop offset="100%" stopColor="#34503A" stopOpacity="0.22"/>
          </radialGradient>
        </defs>

        {/* Quadrant backgrounds */}
        <rect x={padL}    y={padT}    width={xMidPx-padL}     height={yMidPx-padT}     rx="6" fill={Q.promote.bg}  opacity="0.55"/>
        <rect x={xMidPx}  y={padT}    width={W-padR-xMidPx}   height={yMidPx-padT}     rx="6" fill={Q.protect.bg}  opacity="0.60"/>
        <rect x={padL}    y={yMidPx}  width={xMidPx-padL}     height={H-padB-yMidPx}   rx="6" fill={Q.review.bg}   opacity="0.50"/>
        <rect x={xMidPx}  y={yMidPx}  width={W-padR-xMidPx}   height={H-padB-yMidPx}   rx="6" fill={Q.optimize.bg} opacity="0.50"/>

        {/* Subtle dividers (no median labels) */}
        <line x1={xMidPx} y1={padT+4} x2={xMidPx} y2={H-padB-4} stroke="#3A2C20" strokeOpacity="0.10" strokeDasharray="2 5"/>
        <line x1={padL+4} y1={yMidPx} x2={W-padR-4} y2={yMidPx} stroke="#3A2C20" strokeOpacity="0.10" strokeDasharray="2 5"/>

        {/* Quadrant labels in corners */}
        {corners.map(c => (
          <g key={c.q.key} pointerEvents="none">
            <text x={c.x} y={c.y} fontSize="13" fontWeight="700" fill={c.q.dark} textAnchor={c.align} letterSpacing="0.01em">{c.q.label}</text>
            <text x={c.x} y={c.y+15} fontSize="11" fill={c.q.dark} opacity="0.72" textAnchor={c.align}>{c.q.sub}</text>
          </g>
        ))}

        {/* Plot frame */}
        <line x1={padL} y1={H-padB} x2={W-padR} y2={H-padB} stroke="#3A2C20" strokeOpacity="0.22"/>
        <line x1={padL} y1={padT}   x2={padL}   y2={H-padB} stroke="#3A2C20" strokeOpacity="0.22"/>

        {/* Axis labels with subtitle */}
        <g>
          <text x={padL-12} y={padT-26} fontSize="12" fontWeight="700" fill="#3A2C20" letterSpacing="0.02em">Margine</text>
          <text x={padL-12} y={padT-12} fontSize="10.5" fill="#7A6A55">margine per piatto</text>
        </g>
        <g>
          <text x={W-padR} y={H-padB+44} fontSize="12" fontWeight="700" fill="#3A2C20" textAnchor="end" letterSpacing="0.02em">Popolarità</text>
          <text x={W-padR} y={H-padB+58} fontSize="10.5" fill="#7A6A55" textAnchor="end">quota vendite nel mese</text>
        </g>

        {/* Y ticks */}
        {[0, 4, 8, 12, 16].map(t => (
          <g key={t}>
            <text x={padL-10} y={yToPx(t)+4} fontSize="10.5" fill="#9A8A75" textAnchor="end" fontFamily="var(--font-mono)">{t}€</text>
            <line x1={padL-4} y1={yToPx(t)} x2={padL} y2={yToPx(t)} stroke="#3A2C20" strokeOpacity="0.22"/>
          </g>
        ))}
        {/* X ticks */}
        {[0.1, 0.3, 0.5, 0.7, 0.9].map(t => (
          <g key={t}>
            <text x={xToPx(t)} y={H-padB+18} fontSize="10.5" fill="#9A8A75" textAnchor="middle" fontFamily="var(--font-mono)">{Math.round(t*100)}%</text>
            <line x1={xToPx(t)} y1={H-padB} x2={xToPx(t)} y2={H-padB+4} stroke="#3A2C20" strokeOpacity="0.22"/>
          </g>
        ))}

        {/* Bubbles + uniform labels (always below) */}
        {dishes.map(d => {
          const n = NUDGE[d.id] || { dx: 0, dy: 0 };
          const cx = xToPx(d.x) + n.dx;
          const cy = yToPx(d.y) + n.dy;
          const q = clsToQ[d.cls];
          const r = 14 + (d.sold / 48);
          const isH = hovered === d.id;
          const labelGap = 9;
          const lx = cx;
          const ly = cy + r + labelGap + 12;
          const anchor = 'middle';

          return (
            <g key={d.id} style={{cursor:'pointer'}}
               onClick={() => go('recipe-detail', { id: d.id })}
               onMouseEnter={() => setHovered(d.id)}
               onMouseLeave={() => setHovered(null)}>
              {isH && <circle cx={cx} cy={cy} r={r+8} fill="none" stroke={q.dark} strokeOpacity="0.35" strokeWidth="1.2"/>}
              {isH && <circle cx={cx} cy={cy} r={r+4} fill={q.color} fillOpacity="0.15"/>}

              <circle cx={cx} cy={cy} r={r} fill={q.color} stroke={q.dark} strokeWidth={isH?1.4:1} filter="url(#bubShadow)"/>
              <circle cx={cx} cy={cy} r={r} fill="url(#sheen)"/>

              {/* small sold count inside bubble */}
              <text x={cx} y={cy+3.5} fontSize="10" fontWeight="600" fill="#fff" textAnchor="middle" fontFamily="var(--font-mono)" pointerEvents="none" opacity="0.92">{d.sold}</text>

              {/* impact marker */}
              {d.impacted && (
                <g pointerEvents="none">
                  <circle cx={cx + r*0.78} cy={cy - r*0.78} r="5" fill="#B05A3C" stroke="#FDFBF5" strokeWidth="1.4"/>
                </g>
              )}

              {/* dish name — always below, uniform */}
              <g pointerEvents="none">
                <text x={lx} y={ly} fontSize={isH?14:13} fill="#2A2118" fontWeight="700" textAnchor={anchor}
                      style={{paintOrder:'stroke'}} stroke="#FDFBF5" strokeWidth="3.5" strokeLinejoin="round">{shortName(d.name)}</text>
                <text x={lx} y={ly} fontSize={isH?14:13} fill="#2A2118" fontWeight="700" textAnchor={anchor}>{shortName(d.name)}</text>
                <text x={lx} y={ly+14} fontSize="10.5" fill={q.dark} textAnchor={anchor} fontFamily="var(--font-mono)" fontWeight="500"
                      style={{paintOrder:'stroke'}} stroke="#FDFBF5" strokeWidth="3" strokeLinejoin="round">{FMT_EUR(d.marginUnit, 2)} margine</text>
                <text x={lx} y={ly+14} fontSize="10.5" fill={q.dark} textAnchor={anchor} fontFamily="var(--font-mono)" fontWeight="500">{FMT_EUR(d.marginUnit, 2)} margine</text>
              </g>
            </g>
          );
        })}

        {/* Hover panel — rendered LAST so it sits on top of every name/bubble */}
        {hovered && (() => {
          const d = dishes.find(x => x.id === hovered);
          if (!d) return null;
          const n = NUDGE[d.id] || { dx: 0, dy: 0 };
          const cx = xToPx(d.x) + n.dx;
          const cy = yToPx(d.y) + n.dy;
          const q = clsToQ[d.cls];
          const r = 14 + (d.sold / 48);

          if (d.id === 'carbonara') {
            const boxW = 232, boxH = 132;
            const onRight = cx < (padL + innerW/2);
            const bx = onRight ? cx + 36 : cx - 36 - boxW;
            const by = Math.max(padT + 6, Math.min(H - padB - boxH - 6, cy - boxH/2));
            const ax = onRight ? bx : bx + boxW;
            const px = cx + (onRight ? 18 : -18);
            return (
              <g pointerEvents="none">
                <path d={`M ${px} ${cy} Q ${(px+ax)/2} ${cy} ${ax} ${by+22}`} fill="none" stroke={q.dark} strokeOpacity="0.4" strokeWidth="1.2"/>
                <rect x={bx} y={by} width={boxW} height={boxH} rx="10" fill="#FFFDF7" stroke={q.color} strokeOpacity="0.55" filter="url(#bubShadow)"/>
                <rect x={bx} y={by} width="3" height={boxH} fill={q.color} rx="1.5"/>

                <text x={bx+16} y={by+22} fontSize="13.5" fontWeight="700" fill="#2A2118">{shortName(d.name)}</text>
                <text x={bx+boxW-14} y={by+22} fontSize="10" fill={q.dark} fontWeight="700" letterSpacing="0.08em" textAnchor="end">{q.label.toUpperCase()}</text>
                <line x1={bx+16} y1={by+32} x2={bx+boxW-14} y2={by+32} stroke="#E5D8C0"/>

                <text x={bx+16} y={by+50} fontSize="11.5" fill="#5C4A36">Guanciale</text>
                <text x={bx+boxW-14} y={by+50} fontSize="11.5" fill="#B05A3C" fontWeight="600" textAnchor="end" fontFamily="var(--font-mono)">+12%</text>

                <text x={bx+16} y={by+68} fontSize="11.5" fill="#5C4A36">Food cost</text>
                <text x={bx+boxW-14} y={by+68} fontSize="11.5" textAnchor="end" fontFamily="var(--font-mono)">
                  <tspan fill="#7A6A55">23,5%</tspan>
                  <tspan fill="#5C4A36"> → </tspan>
                  <tspan fill="#B05A3C" fontWeight="600">25,0%</tspan>
                </text>

                <text x={bx+16} y={by+86} fontSize="11.5" fill="#5C4A36">Impatto stimato</text>
                <text x={bx+boxW-14} y={by+86} fontSize="11.5" fill="#B05A3C" fontWeight="600" textAnchor="end" fontFamily="var(--font-mono)">−348 €/mese</text>

                <line x1={bx+16} y1={by+96} x2={bx+boxW-14} y2={by+96} stroke="#E5D8C0"/>

                <text x={bx+16} y={by+114} fontSize="10.5" fill="#7A6A55" fontWeight="600" letterSpacing="0.04em">AZIONE CONSIGLIATA</text>
                <text x={bx+16} y={by+128} fontSize="11.5" fill="#2A2118">
                  Prezzo <tspan fontFamily="var(--font-mono)">15,00 €</tspan> → <tspan fontFamily="var(--font-mono)" fontWeight="700" fill={q.dark}>16,00 €</tspan>
                </text>
              </g>
            );
          }

          const tipW = 240, tipH = 132;
          const onRight = cx < (padL + innerW/2);
          const tx = onRight ? cx + r + 14 : cx - r - 14 - tipW;
          const ty = Math.max(padT + 4, Math.min(H - padB - tipH - 4, cy - tipH/2));
          return (
            <g pointerEvents="none">
              <rect x={tx} y={ty} width={tipW} height={tipH} rx="10" fill="#FFFDF7" stroke={q.color} strokeOpacity="0.55" filter="url(#bubShadow)"/>
              <rect x={tx} y={ty} width="3" height={tipH} fill={q.color} rx="1.5"/>
              <text x={tx+16} y={ty+22} fontSize="13" fontWeight="700" fill="#2A2118">{shortName(d.name)}</text>
              <text x={tx+tipW-14} y={ty+40} fontSize="10" fill={q.dark} fontWeight="700" letterSpacing="0.06em" textAnchor="end">{q.label.toUpperCase()}</text>
              <line x1={tx+16} y1={ty+50} x2={tx+tipW-14} y2={ty+50} stroke="#E5D8C0"/>
              <text x={tx+16} y={ty+68} fontSize="11.5" fill="#5C4A36">Venduti</text>
              <text x={tx+tipW-14} y={ty+68} fontSize="11.5" fill="#2A2118" fontWeight="600" fontFamily="var(--font-mono)" textAnchor="end">{d.sold}</text>
              <text x={tx+16} y={ty+86} fontSize="11.5" fill="#5C4A36">Food cost</text>
              <text x={tx+tipW-14} y={ty+86} fontSize="11.5" fill={d.fcNow>0.30?'#B05A3C':d.fcNow>0.27?'#8A5E18':'#2A2118'} fontWeight="600" fontFamily="var(--font-mono)" textAnchor="end">{(d.fcNow*100).toFixed(1)}%</text>
              <text x={tx+16} y={ty+104} fontSize="11.5" fill="#5C4A36">Margine / piatto</text>
              <text x={tx+tipW-14} y={ty+104} fontSize="11.5" fill={q.dark} fontWeight="600" fontFamily="var(--font-mono)" textAnchor="end">{FMT_EUR(d.marginUnit, 2)}</text>
              <text x={tx+16} y={ty+122} fontSize="11.5" fill="#5C4A36">Margine totale</text>
              <text x={tx+tipW-14} y={ty+122} fontSize="11.5" fill={q.dark} fontWeight="700" fontFamily="var(--font-mono)" textAnchor="end">{FMT_EUR(d.marginTotal)}</text>
            </g>
          );
        })()}

      </svg>
    </div>
  );
}

/* ─────────────── Helpers ─────────────── */
function QLegend({ q }) {
  return (
    <span style={{display:'inline-flex', alignItems:'center', gap:7, fontSize:11.5, color:'#5C4A36'}}>
      <span style={{width:10, height:10, borderRadius:'50%', background:q.color, boxShadow:'inset 0 0 0 1px '+q.dark}}/>
      <span style={{fontWeight:600}}>{q.label}</span>
    </span>
  );
}

function QBadge({ q }) {
  return (
    <span style={{display:'inline-flex', alignItems:'center', gap:6, padding:'3px 9px', borderRadius:999, background:q.bg, color:q.dark, fontSize:11, fontWeight:600, whiteSpace:'nowrap'}}>
      <span style={{width:6, height:6, borderRadius:'50%', background:q.color}}/>{q.label}
    </span>
  );
}

function QuadrantCard({ q, count, dishes, go }) {
  const shortName = (n) => n.replace('Pasta alla ','').replace('Pasta al ','').replace('Pasta con ','');
  return (
    <div className="card" style={{padding: 16, borderTop: `3px solid ${q.color}`}}>
      <div style={{display:'flex', alignItems:'baseline', justifyContent:'space-between', marginBottom: 4}}>
        <div style={{fontSize:13.5, fontWeight:700, color:'#2A2118'}}>{q.label}</div>
        <span className="mono" style={{color:q.dark, fontSize:12, fontWeight:600}}>{count}</span>
      </div>
      <div style={{fontSize:11.5, color:'#7A6A55', marginBottom:12}}>{q.sub}</div>
      <div style={{display:'flex', flexDirection:'column', gap:6}}>
        {dishes.map(d => (
          <div key={d.id} className="row" style={{cursor:'pointer', padding:'4px 0'}} onClick={() => go('recipe-detail', { id: d.id })}>
            <span style={{fontSize:12.5, color:'#2A2118'}}>{shortName(d.name)}</span>
            <span className="mono" style={{marginLeft:'auto', fontSize:11.5, color:'#7A6A55'}}>{FMT_EUR(d.marginTotal)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatusPill({ status }) {
  const map = {
    ok:        { label: 'OK',         bg:'#E6EEE7', color:'#34503A' },
    attention: { label: 'Attenzione', bg:'#F6E8C9', color:'#8A5E18' },
    critical:  { label: 'Critico',    bg:'#F1DBD0', color:'#7E3925' },
    verify:    { label: 'Da rivedere',bg:'#D9E5E8', color:'#1F4D55' },
  };
  const s = map[status] || map.ok;
  return (
    <span style={{display:'inline-flex', alignItems:'center', gap:6, padding:'3px 9px', borderRadius:999, background:s.bg, color:s.color, fontSize:11, fontWeight:600, letterSpacing:'0.02em', whiteSpace:'nowrap'}}>
      <span style={{width:6, height:6, borderRadius:'50%', background:s.color}}/>{s.label}
    </span>
  );
}

window.MenuEngineering = MenuEngineering;
