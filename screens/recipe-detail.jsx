// Recipe detail — Carbonara, with simulator
function RecipeDetail({ go, params, simulate: simulateProp }) {
  const M = window.MOCK;
  const id = (params && params.id) || 'carbonara';
  const dish = M.dishes.find(d => d.id === id)
             || (M.beverages && M.beverages.find(b => b.id === id))
             || M.dishes[0];

  // Full recipe data resolved per dish (carbonara reuses recipeCarbonara)
  const isCarbonara = id === 'carbonara';
  const r = M.recipeDetails[id] || (M.beverageDetails && M.beverageDetails[id]) || null;
  const impactedIngs = r ? r.ingredients.filter(i => i.delta > 0) : [];

  const [simPrice, setSimPrice] = React.useState(dish.price);
  const [showSimulator, setShowSimulator] = React.useState(!!(params && params.simulate));
  const simRef = React.useRef(null);

  React.useEffect(() => {
    if (params && params.simulate && simRef.current) {
      setTimeout(() => simRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
    }
  }, [params]);

  const fcSim = (dish.costNow / simPrice) * 100;
  const marginSim = simPrice - dish.costNow;
  const monthlyImpact = (marginSim - dish.marginUnit) * dish.sold;

  const totalCost = r ? r.ingredients.reduce((s, i) => s + i.costNow, 0) : dish.costNow;

  // Price simulator bounds derived from the dish price (carbonara → 13–18, presets 15–17)
  const simMin = dish.price - 2;
  const simMax = dish.price + 3;
  const simMid = (simMin + simMax) / 2;
  const simPresets = [0, 0.5, 1, 1.5, 2].map(d => dish.price + d);
  const priceForTarget = Math.ceil((dish.costNow / 0.23) * 2) / 2;

  return (
    <>
      <div className="page-head">
        <div>
          <div className="row" style={{gap:8, color:'var(--muted)', fontSize:13, marginBottom:6}}>
            <span style={{cursor:'pointer'}} onClick={() => go('recipes')}>Ricette</span>
            <Icon name="chevron-right" size={12}/>
            <span style={{color:'var(--ink)'}}>{dish.name}</span>
          </div>
          <div className="row" style={{gap: 12, alignItems:'center'}}>
            <h1 className="page-title">{dish.name}</h1>
            <ClsBadge cls={dish.cls}/>
            {dish.impacted && <Badge kind="attention" dot>Ricetta impattata</Badge>}
          </div>
          <div className="page-sub">Categoria {dish.cat} · porzione {r ? r.yieldGr : 350} g · resa 1 piatto · {dish.sold} venduti ad {M.locale.period}</div>
        </div>
        <div className="page-actions">
          <button className="btn"><Icon name="edit-recipe" size={14}/> Modifica</button>
          <button className="btn"><Icon name="history" size={14}/> Storico</button>
          <button className="btn primary" onClick={() => setShowSimulator(true)}><Icon name="sparkles" size={14}/> Simula prezzo</button>
        </div>
      </div>

      {/* KPI ROW */}
      <div className="kpi-grid">
        <KPICompact label="Pezzi venduti" value={FMT_NUM(dish.sold)} sub={`${M.locale.period}`}/>
        <KPICompact label="Prezzo netto" value={FMT_EUR(dish.price, 2)} sub="IVA esclusa"/>
        <KPICompact label="Costo porzione"
          value={FMT_EUR(dish.costNow, 2)}
          sub={dish.impacted ? <span style={{color:'var(--critical)'}}>↑ da {FMT_EUR(dish.costStart, 2)}</span> : 'stabile'}
          tone={dish.impacted ? 'warn' : null}
        />
        <KPICompact
          label="Food cost"
          value={FMT_PCT(dish.fcNow*100, 1)}
          sub={dish.impacted ? <span style={{color:'var(--critical)'}}>↑ da {FMT_PCT(dish.fcStart*100, 1)} · target 23%</span> : 'in target'}
          tone={dish.fcNow > 0.30 ? 'crit' : dish.fcNow > 0.25 ? 'warn' : 'good'}
        />
      </div>

      <div style={{display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:12, marginTop: 12}}>
        <KPICompact label="Margine per piatto" value={FMT_EUR(dish.marginUnit, 2)} sub={`${(dish.marginUnit/dish.price*100).toFixed(0)}% sul venduto`} tone="good"/>
        <KPICompact label="Margine totale mese" value={FMT_EUR(dish.marginTotal)} sub={`primo contributore del menu`} tone="good"/>
      </div>

      {/* IMPACT ALERT */}
      {dish.impacted && isCarbonara && (
        <div style={{marginTop:18}} className="alert-hero">
          <div className="icon-blob"><Icon name="alert" size={22} stroke={1.8}/></div>
          <div>
            <h3>Il guanciale è aumentato del 12% nell'ultima bolla fornitore</h3>
            <div className="desc" style={{marginTop:4}}>
              Il food cost della <strong>Carbonara</strong> è salito da <strong>23,5%</strong> a <strong style={{color:'#B14A3B'}}>25,0%</strong>. Su 424 piatti venduti, l'erosione di margine è stimata <strong className="mono">−348 €/mese</strong>.
            </div>
          </div>
          <div className="actions" style={{flexDirection:'column'}}>
            <button className="btn warning" onClick={() => go('bolle', { bollaId: 'b-2604' })}>Apri bolla</button>
            <button className="btn" onClick={() => setShowSimulator(true)}>Simula prezzo</button>
          </div>
        </div>
      )}
      {dish.impacted && !isCarbonara && impactedIngs.length > 0 && (
        <div style={{marginTop:18}} className="alert-hero">
          <div className="icon-blob"><Icon name="alert" size={22} stroke={1.8}/></div>
          <div>
            <h3>{impactedIngs.length === 1 ? `${impactedIngs[0].name} è rincarato` : `${impactedIngs.length} ingredienti sono rincarati`} nell'ultima bolla fornitore</h3>
            <div className="desc" style={{marginTop:4}}>
              Il food cost di <strong>{dish.name}</strong> è salito da <strong>{FMT_PCT(dish.fcStart*100, 1)}</strong> a <strong style={{color:'#B14A3B'}}>{FMT_PCT(dish.fcNow*100, 1)}</strong>. Su {dish.sold} piatti venduti, l'erosione di margine è stimata <strong className="mono">{FMT_EUR((dish.costNow - dish.costStart) * dish.sold, 0)}/mese</strong>.
            </div>
          </div>
          <div className="actions" style={{flexDirection:'column'}}>
            <button className="btn warning" onClick={() => go('ingredients')}>Vedi ingredienti</button>
            <button className="btn" onClick={() => setShowSimulator(true)}>Simula prezzo</button>
          </div>
        </div>
      )}

      {/* MAIN GRID */}
      <div style={{display:'grid', gridTemplateColumns:'1.6fr 1fr', gap:16, marginTop: 18}}>
        {/* Ingredients table */}
        <div className="card">
          <div className="card-head">
            <div>
              <div className="card-title">Ingredienti & costi</div>
              <div className="card-sub">{r ? r.ingredients.length : 0} ingredienti · costo totale porzione {FMT_EUR(totalCost, 2)}</div>
            </div>
            <button className="btn ghost sm"><Icon name="edit" size={12}/> Modifica grammature</button>
          </div>
          <table className="tbl">
            <thead>
              <tr>
                <th>Ingrediente</th>
                <th className="right">Quantità</th>
                <th className="right">Prezzo</th>
                <th className="right">Costo in ricetta</th>
                <th className="right">Variazione</th>
                <th>Stato</th>
              </tr>
            </thead>
            <tbody>
              {(r ? r.ingredients : []).map(ing => (
                <tr key={ing.id}>
                  <td>
                    <div className="row gap-8">
                      <div style={{width:24, height:24, borderRadius:6, background: ing.status==='critical'?'#F5E1DC':ing.status==='attention'?'#FAF1DB':'var(--surface-2)', display:'grid', placeItems:'center'}}>
                        <Icon name="ingredient" size={12}/>
                      </div>
                      <div>
                        <div style={{fontWeight:500}}>{ing.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="num">{ing.g != null ? `${ing.g} g` : `${ing.qty} ${ing.unit}`}</td>
                  <td className="num muted">{FMT_EUR(ing.pricePerKg, 2)}<span style={{fontSize:11, color:'var(--muted-2)'}}>/{ing.g!=null?'kg':'cad'}</span></td>
                  <td className="num strong">{FMT_EUR(ing.costNow, 2)}</td>
                  <td className="num">
                    {ing.delta > 0 ? <DeltaPill value={ing.delta} kind="bad"/> : <span className="muted" style={{fontSize:12}}>—</span>}
                  </td>
                  <td><StatusBadge status={ing.status}/></td>
                </tr>
              ))}
              {!r && (
                <tr><td colSpan="6" style={{padding:32, textAlign:'center', color:'var(--muted)'}}>Dati di ricetta dettagliati non ancora caricati per questo piatto.</td></tr>
              )}
            </tbody>
            {r && (
              <tfoot>
                <tr style={{background:'var(--surface-2)'}}>
                  <td style={{fontWeight:600}}>Totale costo porzione</td>
                  <td></td>
                  <td></td>
                  <td className="num strong" style={{fontSize:14}}>{FMT_EUR(totalCost, 2)}</td>
                  <td className="num"><DeltaPill value={(totalCost - r.costStart)/r.costStart} kind="bad"/></td>
                  <td></td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>

        {/* Simulator + recommendation */}
        <div style={{display:'flex', flexDirection:'column', gap:16}}>
          {/* Simulator */}
          <div ref={simRef} className="card" style={{borderColor: showSimulator ? 'var(--primary)' : 'var(--border)', boxShadow: showSimulator ? '0 0 0 3px rgba(79,111,82,0.12)' : 'var(--shadow-sm)'}}>
            <div className="card-head">
              <div>
                <div className="card-title row gap-8"><Icon name="sparkles" size={14}/> Simulatore prezzo</div>
                <div className="card-sub">Trascina il prezzo per vedere l'impatto</div>
              </div>
              <Badge kind="updated">Live</Badge>
            </div>
            <div className="card-pad">
              {/* Current vs simulated */}
              <div style={{display:'grid', gridTemplateColumns:'1fr auto 1fr', gap:14, alignItems:'center', marginBottom:18}}>
                <div style={{padding:'12px 14px', background:'var(--surface-2)', borderRadius:8}}>
                  <div style={{fontSize:10.5, textTransform:'uppercase', letterSpacing:'0.05em', color:'var(--muted)', fontWeight:500}}>Attuale</div>
                  <div className="mono" style={{fontSize:22, fontWeight:600, marginTop:4, fontFeatureSettings:'"tnum"'}}>{FMT_EUR(dish.price, 2)}</div>
                  <div style={{fontSize:11.5, color:'var(--muted)', marginTop:2}}>FC <span style={{color:'#B14A3B', fontWeight:500}}>{FMT_PCT(dish.fcNow*100, 1)}</span> · margine {FMT_EUR(dish.marginUnit, 2)}</div>
                </div>
                <Icon name="arrow-right" size={20} stroke={1.4} style={{color:'var(--muted)'}}/>
                <div style={{padding:'12px 14px', background:'#E8EEE7', borderRadius:8, border:'1px solid #C9D5C5'}}>
                  <div style={{fontSize:10.5, textTransform:'uppercase', letterSpacing:'0.05em', color:'var(--primary-ink)', fontWeight:500}}>Simulato</div>
                  <div className="mono" style={{fontSize:22, fontWeight:600, color:'var(--primary-ink)', marginTop:4, fontFeatureSettings:'"tnum"'}}>{FMT_EUR(simPrice, 2)}</div>
                  <div style={{fontSize:11.5, color:'var(--primary-ink)', marginTop:2}}>FC <span style={{fontWeight:600}}>{fcSim.toFixed(1)}%</span> · margine {FMT_EUR(marginSim, 2)}</div>
                </div>
              </div>

              {/* Slider */}
              <div style={{marginBottom: 14}}>
                <div className="row" style={{justifyContent:'space-between', marginBottom:6}}>
                  <span style={{fontSize:11, textTransform:'uppercase', letterSpacing:'0.05em', color:'var(--muted)', fontWeight:500}}>Prezzo netto</span>
                  <span className="mono" style={{fontSize:13, fontWeight:600}}>{FMT_EUR(simPrice, 2)}</span>
                </div>
                <input
                  type="range" min={simMin} max={simMax} step="0.5" value={simPrice}
                  onChange={(e) => setSimPrice(parseFloat(e.target.value))}
                  style={{width:'100%', accentColor:'var(--primary)'}}
                />
                <div className="row" style={{justifyContent:'space-between', fontSize:11, color:'var(--muted-2)', marginTop:2}}>
                  <span>{FMT_EUR(simMin, 2)}</span>
                  <span>{FMT_EUR(simMid, 2)}</span>
                  <span>{FMT_EUR(simMax, 2)}</span>
                </div>
              </div>

              {/* Presets */}
              <div className="row" style={{gap:6, marginBottom:16}}>
                {simPresets.map(p => (
                  <button key={p} className={`chip ${Math.abs(simPrice-p)<0.01?'active':''}`} style={{flex:1}} onClick={() => setSimPrice(p)}>
                    {FMT_EUR(p, 2)}
                  </button>
                ))}
              </div>

              {/* Impact rows */}
              <div style={{padding:'12px 0', borderTop:'1px solid var(--border-soft)', borderBottom:'1px solid var(--border-soft)'}}>
                <ImpactRow label="Food cost" before={FMT_PCT(dish.fcNow*100,1)} after={fcSim.toFixed(1)+'%'} good={fcSim < dish.fcNow*100}/>
                <ImpactRow label="Margine / piatto" before={FMT_EUR(dish.marginUnit, 2)} after={FMT_EUR(marginSim, 2)} good={marginSim > dish.marginUnit}/>
                <ImpactRow label="Margine mensile" before={FMT_EUR(dish.marginTotal)} after={FMT_EUR(marginSim*dish.sold)} good={marginSim*dish.sold > dish.marginTotal}/>
                <div className="row" style={{justifyContent:'space-between', padding:'8px 0', marginTop: 4, borderTop:'1px dashed var(--border)'}}>
                  <span style={{fontSize:12.5, fontWeight:600}}>Δ Margine mensile</span>
                  <span className="mono" style={{fontSize:14, fontWeight:600, color: monthlyImpact >= 0 ? 'var(--success)' : 'var(--critical)'}}>
                    {monthlyImpact >= 0 ? '+' : ''}{FMT_EUR(monthlyImpact, 0)}
                  </span>
                </div>
              </div>

              <div className="row gap-8" style={{marginTop:14}}>
                <button className="btn primary" style={{flex:1}}><Icon name="check" size={13}/> Applica nuovo prezzo</button>
                <button className="btn">Salva scenario</button>
              </div>
            </div>
          </div>

          {/* Recommendation */}
          {isCarbonara && (
          <div className="rec warn">
            <div className="marker"><Icon name="trend-up" size={16}/></div>
            <div>
              <h4>Azione consigliata</h4>
              <div className="reason">
                Il <strong>guanciale +12%</strong> ha portato il food cost al 25%. Per riportare la Carbonara entro target 23%, valuta una di queste due strade:
              </div>
              <div style={{marginTop:10, display:'flex', flexDirection:'column', gap:8}}>
                <div style={{padding:'10px 12px', background:'var(--surface-2)', borderRadius:8, border:'1px solid var(--border-soft)'}}>
                  <div className="row" style={{justifyContent:'space-between', marginBottom:4}}>
                    <strong style={{fontSize:12.5}}>Opzione A · Aumenta prezzo a 16,00 €</strong>
                    <Badge kind="ok">Consigliata</Badge>
                  </div>
                  <div style={{fontSize:11.5, color:'var(--muted)'}}>FC stimato 23,4% · +424 € margine/mese · rischio basso (Stella)</div>
                </div>
                <div style={{padding:'10px 12px', background:'var(--surface-2)', borderRadius:8, border:'1px solid var(--border-soft)'}}>
                  <div className="row" style={{justifyContent:'space-between', marginBottom:4}}>
                    <strong style={{fontSize:12.5}}>Opzione B · Rivedi grammatura guanciale a 50 g</strong>
                    <Badge kind="verify">Da valutare</Badge>
                  </div>
                  <div style={{fontSize:11.5, color:'var(--muted)'}}>FC stimato 23,1% · +252 € margine/mese · rischio percezione qualità</div>
                </div>
              </div>
              <div className="actions" style={{marginTop:14}}>
                <button className="btn primary sm" onClick={() => setSimPrice(16.0)}>Simula 16,00 €</button>
                <button className="btn sm">Rivedi grammatura</button>
              </div>
            </div>
          </div>
          )}

          {/* Recommendation — generic for other impacted dishes */}
          {!isCarbonara && dish.impacted && (
          <div className="rec warn">
            <div className="marker"><Icon name="trend-up" size={16}/></div>
            <div>
              <h4>Azione consigliata</h4>
              <div className="reason">
                {impactedIngs.length > 0 && <>Il rincaro di <strong>{impactedIngs.map(i => i.name).join(', ')}</strong> ha portato il food cost di <strong>{dish.name}</strong> al {FMT_PCT(dish.fcNow*100, 1)}. </>}
                Per rientrare nel target 23% valuta un riposizionamento del prezzo o una revisione della grammatura.
              </div>
              <div style={{marginTop:10, display:'flex', flexDirection:'column', gap:8}}>
                <div style={{padding:'10px 12px', background:'var(--surface-2)', borderRadius:8, border:'1px solid var(--border-soft)'}}>
                  <div className="row" style={{justifyContent:'space-between', marginBottom:4}}>
                    <strong style={{fontSize:12.5}}>Opzione A · Aumenta prezzo a {FMT_EUR(priceForTarget, 2)}</strong>
                    <Badge kind="ok">Consigliata</Badge>
                  </div>
                  <div style={{fontSize:11.5, color:'var(--muted)'}}>FC stimato 23,0% · +{FMT_EUR((priceForTarget - dish.price) * dish.sold, 0)} margine/mese</div>
                </div>
                <div style={{padding:'10px 12px', background:'var(--surface-2)', borderRadius:8, border:'1px solid var(--border-soft)'}}>
                  <div className="row" style={{justifyContent:'space-between', marginBottom:4}}>
                    <strong style={{fontSize:12.5}}>Opzione B · Rivedi grammatura ingredienti rincarati</strong>
                    <Badge kind="verify">Da valutare</Badge>
                  </div>
                  <div style={{fontSize:11.5, color:'var(--muted)'}}>Riduce il costo porzione mantenendo il prezzo · rischio percezione qualità</div>
                </div>
              </div>
              <div className="actions" style={{marginTop:14}}>
                <button className="btn primary sm" onClick={() => setSimPrice(priceForTarget)}>Simula {FMT_EUR(priceForTarget, 2)}</button>
                <button className="btn sm">Rivedi grammatura</button>
              </div>
            </div>
          </div>
          )}
        </div>
      </div>

      {/* COST EVOLUTION */}
      {isCarbonara && (
        <div className="card" style={{marginTop:16}}>
          <div className="card-head">
            <div>
              <div className="card-title">Evoluzione food cost · ultimi 6 mesi</div>
              <div className="card-sub">Linea verde: target 23% · Linea ambra: warning 25%</div>
            </div>
            <div className="row gap-8">
              <Badge kind="ok">Target 23%</Badge>
              <Badge kind="attention">Soglia 25%</Badge>
            </div>
          </div>
          <div style={{padding: '16px 20px 4px'}}>
            <FcChart data={[22,22.5,22.8,23,23,23,23,23,25]} target={23} warn={25}/>
          </div>
        </div>
      )}
    </>
  );
}

function KPICompact({ label, value, sub, tone }) {
  const accentBar = tone === 'crit' ? '#B14A3B' : tone === 'warn' ? '#D6A13A' : tone === 'good' ? '#4F6F52' : '#E2DED4';
  return (
    <div className="kpi" style={{borderTop: `2px solid ${accentBar}`}}>
      <div className="label"><span className="dot" style={{background: accentBar}}/> {label}</div>
      <div className="value">{value}</div>
      <div className="delta">{sub}</div>
    </div>
  );
}

function ImpactRow({ label, before, after, good }) {
  return (
    <div className="row" style={{justifyContent:'space-between', padding:'6px 0', fontSize:13}}>
      <span style={{color:'var(--muted)'}}>{label}</span>
      <div className="mono" style={{fontFeatureSettings:'"tnum"'}}>
        <span style={{color:'var(--muted-2)'}}>{before}</span>
        <Icon name="arrow-right" size={11} stroke={1.4} style={{margin:'0 6px', verticalAlign:'middle', color:'var(--muted-2)'}}/>
        <span style={{fontWeight:600, color: good ? 'var(--success)' : 'var(--critical)'}}>{after}</span>
      </div>
    </div>
  );
}

function FcChart({ data, target, warn }) {
  const W = 880, H = 200, padL = 36, padR = 16, padT = 16, padB = 28;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const min = 18, max = 28;
  const range = max - min;
  const xStep = innerW / (data.length - 1);
  const yToPx = (v) => padT + innerH - ((v - min)/range) * innerH;

  const pts = data.map((v, i) => [padL + i*xStep, yToPx(v)]);
  const path = pts.map((p, i) => i===0 ? `M${p[0]},${p[1]}` : `L${p[0]},${p[1]}`).join(' ');
  const fill = `${path} L${pts[pts.length-1][0]},${H-padB} L${pts[0][0]},${H-padB} Z`;
  const labels = ['Ago','Set','Ott','Nov','Dic','Gen','Feb','Mar','Apr'];

  return (
    <div style={{ width: '100%', overflow: 'hidden' }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto' }}>
        <defs>
          <linearGradient id="fcGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D6A13A" stopOpacity="0.25"/>
            <stop offset="100%" stopColor="#D6A13A" stopOpacity="0"/>
          </linearGradient>
        </defs>
        {/* y grid */}
        {[20, 23, 25, 27].map(y => (
          <g key={y}>
            <line x1={padL} y1={yToPx(y)} x2={W-padR} y2={yToPx(y)} stroke="#E2DED4" strokeDasharray="2 4" opacity="0.6"/>
            <text x={padL-8} y={yToPx(y)+3} fontSize="10" fill="#92938B" textAnchor="end">{y}%</text>
          </g>
        ))}
        {/* target line */}
        <line x1={padL} y1={yToPx(target)} x2={W-padR} y2={yToPx(target)} stroke="#4F6F52" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.85"/>
        <line x1={padL} y1={yToPx(warn)} x2={W-padR} y2={yToPx(warn)} stroke="#D6A13A" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.85"/>
        {/* area */}
        <path d={fill} fill="url(#fcGrad)"/>
        <path d={path} fill="none" stroke="#1F211D" strokeWidth="2" strokeLinejoin="round"/>
        {pts.map((p, i) => (
          <g key={i}>
            <circle cx={p[0]} cy={p[1]} r={i===pts.length-1?5:3} fill={i===pts.length-1?'#B14A3B':'#1F211D'} stroke="#fff" strokeWidth="1.5"/>
            <text x={p[0]} y={H-padB+18} fontSize="10.5" fill="#92938B" textAnchor="middle">{labels[i]}</text>
            {i===pts.length-1 && (
              <g>
                <text x={p[0]+10} y={p[1]-6} fontSize="11.5" fill="#B14A3B" fontWeight="600">25,0%</text>
              </g>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

window.RecipeDetail = RecipeDetail;
