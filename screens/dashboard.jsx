// Dashboard — cabina di controllo
const { useState, useEffect, useMemo, useRef } = React;

function Dashboard({ go, demoStep, setDemoStep }) {
  const M = window.MOCK;
  const [updOpen, setUpdOpen] = React.useState(false);
  const [updated, setUpdated] = React.useState(false);
  const _imp = M.importPreview.apply;
  const carbonara = M.dishes.find(d => d.id === 'carbonara');
  const guanciale = M.ingredients.find(i => i.id === 'guanciale');

  const ingsCritical = M.ingredients.filter(i => i.delta > 0.05).slice(0, 5);

  return (
    <>
      {/* PAGE HEAD */}
      <div className="page-head">
        <div>
          <h1 className="page-title">Buongiorno, Marco.</h1>
          <div className="page-sub">Ecco com'è andato {M.locale.name} ad {updated ? _imp.period : M.locale.period}. <span style={{color:'#B14A3B', fontWeight:500}}>{M.ingredients.filter(i => i.delta > 0).length} alert prezzi attivi</span> · <span style={{color:'#5F7480'}}>{M.bolle.filter(b => b.status !== 'updated').length} bolle in attesa</span></div>
        </div>
        <div className="page-actions">
          <button className="btn"><Icon name="download" size={14}/> Esporta report</button>
          <button className="btn" onClick={() => setUpdOpen(true)}><Icon name="upload" size={14}/> Aggiorna dati</button>
        </div>
      </div>

      {/* HERO ALERT — Guanciale */}
      <div className="alert-hero">
        <div className="icon-blob"><Icon name="alert" size={22} stroke={1.8}/></div>
        <div>
          <div className="row" style={{gap: 10}}>
            <h3>Variazione prezzo critica rilevata · Guanciale</h3>
            <Badge kind="critical" dot>+12% sull'ultima bolla</Badge>
          </div>
          <div className="desc" style={{marginTop: 4}}>
            Il <strong>Guanciale</strong> è passato da <strong className="mono">12,50&nbsp;€/kg</strong> a <strong className="mono">14,00&nbsp;€/kg</strong> nella bolla <strong>Salumificio Romano</strong> del 18 Apr. Questo impatta la <strong>Carbonara</strong>: food cost da 23% → <strong style={{color:'#B14A3B'}}>25%</strong>.
          </div>
          <div className="alert-flow">
            <span className="flow-step"><span className="num">01</span> Bolla ricevuta</span>
            <span className="flow-arrow">→</span>
            <span className="flow-step"><span className="num">02</span> Guanciale +12%</span>
            <span className="flow-arrow">→</span>
            <span className="flow-step"><span className="num">03</span> Carbonara FC 25%</span>
            <span className="flow-arrow">→</span>
            <span className="flow-step"><span className="num">04</span> Margine −348 €/mese</span>
            <span className="flow-arrow">→</span>
            <span className="flow-step" style={{background:'#FFF6E0', borderColor:'#D6A13A', color:'#8A6818'}}><span className="num" style={{color:'#B14A3B'}}>05</span> Azione consigliata</span>
          </div>
        </div>
        <div className="actions" style={{flexDirection:'column'}}>
          <button className="btn warning" onClick={() => go('bolle', { bollaId: 'b-2604' })}><Icon name="bolla" size={14}/> Apri bolla</button>
          <button className="btn" onClick={() => go('recipe-detail', { id: 'carbonara' })}>Vedi Carbonara <Icon name="arrow-right" size={13}/></button>
        </div>
      </div>

      {/* KPI GRID */}
      <div className="kpi-grid">
        <KPI
          label="Fatturato food"
          dotColor="#4F6F52"
          value={FMT_EUR(updated ? _imp.fatturato : M.kpis.fatturato.value, 0)}
          delta={<><span className="chg up"><Icon name="arrow-up" size={10}/>+8%</span><span>vs mese precedente · {FMT_EUR(M.kpis.fatturato.prev)}</span></>}
          spark={<Sparkline data={[39,41,40,43,45,44.9,48.5]} color="#4F6F52" width={88} height={32}/>}
        />
        <KPI
          label="Margine contribuzione totale mensile"
          dotColor="#4F6F52"
          value={FMT_EUR(M.kpis.margine.value, 0)}
          delta={<><span className="chg up"><Icon name="arrow-up" size={10}/>+5%</span><span>fatturato netto − food/beverage</span></>}
          spark={<Sparkline data={[31,32,33,34,35,35.5,36.7]} color="#4F6F52" width={88} height={32}/>}
        />
        <KPI
          label="Coperti serviti"
          dotColor="#5F7480"
          value={FMT_NUM(updated ? _imp.coperti : M.kpis.coperti.value)}
          delta={<><span className="chg up"><Icon name="arrow-up" size={10}/>+3%</span><span>{FMT_EUR(updated ? _imp.perCover : M.kpis.coperti.perCover, 2)} per coperto</span></>}
          spark={<Sparkline data={[2750,2810,2790,2840,2880,2900,2916]} color="#5F7480" width={88} height={32}/>}
        />
        <KPI
          label="Costo personale"
          dotColor="#92938B"
          tag="KPI statico"
          value={FMT_EUR(M.kpis.personale.value)}
          delta={<><span className="chg neutral">29% del fatturato</span><span>incidenza stabile</span></>}
        />
      </div>

      {/* SECONDARY ROW */}
      <div className="grid-2" style={{marginTop: 16}}>
        {/* TOP MARGIN */}
        <div className="card">
          <div className="card-head">
            <div>
              <div className="card-title">Top piatti per margine totale</div>
              <div className="card-sub">Aprile 2026 · ordinato per contributo €</div>
            </div>
            <button className="btn ghost sm" onClick={() => go('menu-engineering')}>Menu Engineering <Icon name="arrow-right" size={12}/></button>
          </div>
          <div style={{padding:'8px 18px 18px'}}>
            {M.topMargin.map((d, i) => (
              <div key={d.name} style={{display:'grid', gridTemplateColumns:'24px 1fr auto auto', gap:14, alignItems:'center', padding:'10px 0', borderBottom: i===M.topMargin.length-1?'none':'1px solid var(--border-soft)'}}>
                <div className="mono" style={{fontSize:11, color:'var(--muted-2)'}}>{String(i+1).padStart(2, '0')}</div>
                <div>
                  <div style={{fontSize:13.5, fontWeight:500}}>{d.name}</div>
                  <div style={{fontSize:11.5, color:'var(--muted)', marginTop:2}}>{d.sold} venduti · {FMT_EUR(d.avg, 2)} medio</div>
                </div>
                <div style={{minWidth: 140, paddingRight: 12}}>
                  <div style={{height:6, background:'var(--border-soft)', borderRadius:3, overflow:'hidden'}}>
                    <div style={{height:'100%', width: `${d.share*100}%`, background: 'linear-gradient(90deg, #4F6F52, #6B8C6E)', borderRadius:3}}/>
                  </div>
                </div>
                <div className="mono" style={{fontSize:14, fontWeight:600, fontFeatureSettings: '"tnum"', minWidth: 80, textAlign: 'right'}}>{FMT_EUR(d.total)}</div>
              </div>
            ))}
          </div>
        </div>

        {/* MENU ENG DISTRIBUTION */}
        <div className="card">
          <div className="card-head">
            <div>
              <div className="card-title">Distribuzione Menu Engineering</div>
              <div className="card-sub">9 piatti classificati</div>
            </div>
          </div>
          <div style={{padding:'14px 18px 16px'}}>
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, marginBottom:14, position:'relative'}}>
              {[
                { cls:'star', label:'Stelle', count:3, color:'#8A6818', bg:'#FAF1DB', desc:'Margine alto, popolari' },
                { cls:'puzzle', label:'Puzzle', count:2, color:'#5F7480', bg:'#E2E8EB', desc:'Margine alto, poco venduti' },
                { cls:'plowhorse', label:'Cavalli', count:2, color:'#3A5640', bg:'#E8EEE7', desc:'Popolari, margine basso' },
                { cls:'dog', label:'Cani', count:2, color:'#6F7169', bg:'#EDEAE0', desc:'Bassi entrambi' },
              ].map(q => (
                <div key={q.cls} style={{padding:14, background:q.bg, borderRadius:10, position:'relative'}}>
                  <div style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
                    <span style={{fontSize:12, fontWeight:500, color:q.color, textTransform:'uppercase', letterSpacing:'0.05em'}}>{q.label}</span>
                    <span className="mono" style={{fontSize:18, fontWeight:600, color:q.color}}>{q.count}</span>
                  </div>
                  <div style={{fontSize:11.5, color:'var(--muted)', marginTop:4}}>{q.desc}</div>
                </div>
              ))}
            </div>
            <button className="btn" style={{width:'100%'}} onClick={() => go('menu-engineering')}>Apri matrice 2×2 <Icon name="arrow-right" size={13}/></button>
          </div>
        </div>
      </div>

      {/* RECOMMENDED ACTIONS + INGREDIENT CRITICAL */}
      <div className="grid-2" style={{marginTop: 16}}>
        <div className="card">
          <div className="card-head">
            <div>
              <div className="card-title">Azioni consigliate</div>
              <div className="card-sub">3 raccomandazioni in ordine di impatto</div>
            </div>
            <Badge kind="dark">Aprile 2026</Badge>
          </div>
          <div style={{padding: 14, display:'flex', flexDirection:'column', gap:10}}>
            <Recommendation
              kind="warn"
              icon="trend-up"
              title="Rivedi prezzo Carbonara"
              reason="Il guanciale è aumentato del 12% e il food cost è salito al 25%."
              impactLabel="Margine mensile stimato"
              impactValue="− 348 €"
              primary="Simula nuovo prezzo"
              secondary="Rivedi grammatura"
              onPrimary={() => go('recipe-detail', { id: 'carbonara', simulate: true })}
              onSecondary={() => go('recipe-detail', { id: 'carbonara' })}
            />
            <Recommendation
              kind="crit"
              icon="alert"
              title="Verifica margine Frutti di Mare"
              reason="Gamberi rossi +17%. FC al 35,2%, fuori soglia critica."
              impactLabel="Margine perso/mese"
              impactValue="− 99 €"
              primary="Apri dettaglio"
              secondary="Vedi bolla"
              onPrimary={() => go('recipes')}
              onSecondary={() => go('bolle')}
            />
            <Recommendation
              kind="primary"
              icon="puzzle"
              title="Promuovi i Puzzle in sala"
              reason="Pistacchio e Gambero ha margine €12,4 ma solo 118 piatti venduti."
              impactLabel="Potenziale upside"
              impactValue="+ 620 €"
              impactPositive
              primary="Crea suggerimento"
              secondary="Apri matrice"
              onPrimary={() => go('menu-engineering')}
              onSecondary={() => go('menu-engineering')}
            />
          </div>
        </div>

        {/* INGREDIENT CRITICAL */}
        <div className="card">
          <div className="card-head">
            <div>
              <div className="card-title">Ingredienti critici</div>
              <div className="card-sub">Variazioni sopra soglia · ultimi 7 giorni</div>
            </div>
            <button className="btn ghost sm" onClick={() => go('ingredients')}>Tutti <Icon name="arrow-right" size={12}/></button>
          </div>
          <div style={{padding:'4px 0 8px'}}>
            {ingsCritical.map((ing, i) => (
              <div key={ing.id} onClick={() => go('ingredients', { ingId: ing.id })} className="row" style={{padding:'12px 18px', borderBottom: i===ingsCritical.length-1?'none':'1px solid var(--border-soft)', cursor:'pointer', gap:14}}>
                <Sparkline data={ing.history} color={ing.delta>0.1?'#B14A3B':ing.delta>0.05?'#D6A13A':'#5F7480'} width={56} height={28}/>
                <div className="flex-1">
                  <div style={{fontSize:13.5, fontWeight:500}}>{ing.name}</div>
                  <div style={{fontSize:11.5, color:'var(--muted)', marginTop:2}}>{ing.supplier} · {ing.cat}</div>
                </div>
                <div style={{textAlign:'right'}}>
                  <div className="mono" style={{fontSize:13, fontWeight:500}}>{FMT_EUR(ing.current, 2)}<span style={{color:'var(--muted)', fontWeight:400}}>/{ing.unit.split('/')[1]}</span></div>
                  <div style={{marginTop:3}}><DeltaPill value={ing.delta} kind="bad"/></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RECENT BOLLE */}
      <div className="card" style={{marginTop:16}}>
        <div className="card-head">
          <div>
            <div className="card-title">Ultime bolle caricate</div>
            <div className="card-sub">Ordine: data più recente · 7 documenti questo mese</div>
          </div>
          <button className="btn ghost sm" onClick={() => go('bolle')}>Vedi tutte <Icon name="arrow-right" size={12}/></button>
        </div>
        <div style={{padding: 0}}>
          <table className="tbl">
            <thead>
              <tr>
                <th>Fornitore</th>
                <th>Data</th>
                <th className="right">Importo</th>
                <th>Anomalie</th>
                <th>Stato</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {M.recentBolle.map((b, i) => (
                <tr key={i} className="clickable" onClick={() => go('bolle', { bollaId: i===0?'b-2604':null })}>
                  <td>
                    <div className="name-cell">
                      <div className="thumb" style={{background: b.status==='critical'?'#F5E1DC':b.status==='attention'?'#FAF1DB':'#E8EEE7'}}>
                        <Icon name="bolla" size={14} stroke={1.5}/>
                      </div>
                      <div>
                        <div style={{fontWeight:500}}>{b.supplier}</div>
                        <div className="meta">DDT 2026/{428-i}</div>
                      </div>
                    </div>
                  </td>
                  <td className="muted">{b.date} 2026</td>
                  <td className="num strong">{FMT_EUR(b.amount, 2)}</td>
                  <td>{b.anomalies > 0 ? <span className="row gap-4" style={{color:b.status==='critical'?'#B14A3B':'#8A6818'}}><Icon name="alert" size={13}/> {b.anomalies} variazione</span> : <span className="muted">—</span>}</td>
                  <td><StatusBadge status={b.status}/></td>
                  <td><Icon name="chevron-right" size={14} stroke={1.4}/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {updOpen && <UpdateDataDrawer onClose={() => setUpdOpen(false)} onApply={() => { setUpdated(true); setUpdOpen(false); window.scrollTo({top:0, behavior:'smooth'}); }} />}
    </>
  );
}

function KPI({ label, value, delta, spark, dotColor, tag }) {
  return (
    <div className="kpi">
      <div className="label">
        <span className="dot" style={{background: dotColor || '#92938B'}}/>
        <span className="label-text">{label}</span>
      </div>
      <div className="value">{value}</div>
      <div className="kpi-foot">
        <div className="delta">{delta}</div>
        {spark && <div className="spark">{spark}</div>}
        {tag && !spark && <div className="kpi-tag-row"><span className="badge outline kpi-tag">{tag}</span></div>}
      </div>
    </div>
  );
}

function Recommendation({ kind = 'primary', icon, title, reason, impactLabel, impactValue, primary, secondary, onPrimary, onSecondary, impactPositive }) {
  return (
    <div className={`rec ${kind}`}>
      <div className="marker"><Icon name={icon} size={16}/></div>
      <div>
        <h4>{title}</h4>
        <div className="reason">{reason}</div>
        <div className="impact">
          <span className="label">{impactLabel}</span>
          <span className="val" style={{color: impactPositive ? 'var(--success)' : 'var(--critical)'}}>{impactValue}</span>
        </div>
        <div className="actions">
          <button className="btn primary sm" onClick={onPrimary}>{primary}</button>
          <button className="btn sm" onClick={onSecondary}>{secondary}</button>
        </div>
      </div>
    </div>
  );
}

window.Dashboard = Dashboard;

function UpdateDataDrawer({ onClose, onApply }) {
  const P = window.MOCK.importPreview;
  const STEPS = ['Lettura file', 'Riconoscimento colonne', 'Estrazione vendite', 'Calcolo metriche', 'Confronto vs periodo precedente'];
  const [phase, setPhase] = React.useState('idle');
  const [step, setStep]   = React.useState(0);
  const [dragOver, setDragOver] = React.useState(false);
  React.useEffect(() => {
    if (phase !== 'reading') return;
    if (step >= STEPS.length - 1) { const t = setTimeout(() => setPhase('done'), 420); return () => clearTimeout(t); }
    const t = setTimeout(() => setStep(s => s + 1), 420); return () => clearTimeout(t);
  }, [phase, step]);
  const start = () => { setStep(0); setPhase('reading'); };
  const progress = phase === 'done' ? 100 : Math.round(((step + 1) / STEPS.length) * 100);
  const fmtV = (v, f) => f === 'eur' ? FMT_EUR(Math.round(v)) : f === 'eur2' ? FMT_EUR(v, 2) : f === 'pct' ? FMT_PCT(v * 100, 1) : FMT_NUM(v);

  return (
    <div className="gf-drawer-overlay" onClick={onClose}>
      <div className="gf-drawer" onClick={e => e.stopPropagation()}>
        <div className="gf-drawer-head">
          <div>
            <div className="gf-drawer-title">Aggiorna dati</div>
            <div className="gf-drawer-sub">Importa l'export del gestionale (PDF o Excel) per aggiornare le metriche</div>
          </div>
          <button className="gf-icon-btn" onClick={onClose}><Icon name="x" size={15}/></button>
        </div>

        <div className="gf-drawer-body">
          {phase === 'idle' && (
            <div className={`gf-dropzone ${dragOver ? 'over' : ''}`}
              onDragOver={e => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={e => { e.preventDefault(); setDragOver(false); start(); }}>
              <div className="gf-dropzone-icon"><Icon name="upload" size={26}/></div>
              <div className="gf-dropzone-title">Trascina qui il file</div>
              <div className="gf-dropzone-sub">export gestionale · PDF o Excel</div>
              <button className="btn primary" onClick={start}><Icon name="upload" size={13}/> Seleziona file</button>
              <div className="gf-dropzone-meta">PDF · XLSX · CSV — max 10 MB</div>
            </div>
          )}

          {phase !== 'idle' && (
            <>
              <div className="gf-file-row">
                <div className="gf-file-ico"><Icon name="download" size={18}/></div>
                <div style={{flex:1, minWidth:0}}>
                  <div className="gf-file-name">{P.fileName}</div>
                  <div className="gf-file-meta">{phase === 'done' ? 'Lettura completata' : STEPS[step] + '…'}</div>
                </div>
                <span className="gf-pdf-badge">{P.fileType}</span>
              </div>
              <div className="gf-progress"><div className="gf-progress-bar" style={{width: progress + '%'}}/></div>
              <div className="gf-steps">
                {STEPS.map((s, i) => {
                  const done = phase === 'done' || i < step;
                  const active = phase === 'reading' && i === step;
                  return (
                    <div key={s} className={`gf-step ${done ? 'done' : ''} ${active ? 'active' : ''}`}>
                      <span className="gf-step-dot">{done ? <Icon name="check" size={11}/> : i + 1}</span>
                      <span className="gf-step-label">{s}</span>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {phase === 'done' && (
            <div className="gf-preview">
              <div className="gf-preview-head">
                <div className="row gap-8"><Icon name="check" size={18} style={{color:'var(--success)'}}/><strong style={{fontSize:14}}>Dati letti · {P.period}</strong></div>
                <Badge kind="verify">Confidence {Math.round(P.confidence*100)}%</Badge>
              </div>
              <div style={{fontSize:12.5, color:'var(--muted)', margin:'4px 0 10px'}}>Variazioni rilevate sulle metriche principali rispetto al periodo precedente:</div>
              <table className="tbl gf-preview-tbl">
                <thead><tr><th>Metrica</th><th className="right">Periodo prec.</th><th className="right">{P.period}</th><th className="right">Variazione</th></tr></thead>
                <tbody>
                  {P.metrics.map(m => {
                    const delta = m.after - m.before;
                    const good = m.goodDown ? delta < 0 : delta > 0;
                    const col = good ? 'var(--success)' : '#B14A3B';
                    const sign = delta >= 0 ? '+' : '−';
                    const dv = m.fmt === 'pct' ? FMT_PCT(Math.abs(delta)*100, 1) : m.fmt === 'eur2' ? FMT_EUR(Math.abs(delta), 2) : m.fmt === 'eur' ? FMT_EUR(Math.abs(Math.round(delta))) : FMT_NUM(Math.abs(delta));
                    return (
                      <tr key={m.k}>
                        <td><strong>{m.k}</strong></td>
                        <td className="right mono muted">{fmtV(m.before, m.fmt)}</td>
                        <td className="right mono">{fmtV(m.after, m.fmt)}</td>
                        <td className="right mono" style={{color: col, fontWeight: 600}}>{sign}{dv}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <div className="row" style={{gap:8, marginTop:14, justifyContent:'flex-end'}}>
                <button className="btn" onClick={onClose}>Annulla</button>
                <button className="btn primary" onClick={onApply}><Icon name="check" size={13}/> Applica aggiornamento</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

window.UpdateDataDrawer = UpdateDataDrawer;
