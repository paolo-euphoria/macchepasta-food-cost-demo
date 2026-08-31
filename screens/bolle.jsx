// Bolle fornitori
const BOLLE_STEPS = ['File caricato', 'Lettura PDF', 'Estrazione righe prodotto', 'Matching con ingredienti', 'Confronto prezzi attesi', 'Pronto per la verifica'];

// Small ? tooltip (reuses global .gf-tip styles)
function Tip({ text }) {
  return (
    <span className="gf-tip" tabIndex={0} role="button" aria-label="Spiegazione">
      <span className="gf-tip-icon">?</span>
      <span className="gf-tip-pop">{text}</span>
    </span>
  );
}

const pctLabel = (d) => `${d >= 0 ? '+' : '−'}${Math.abs(d * 100).toFixed(1).replace('.', ',')}%`;

// Recipes impacted by an ingredient — only real existing dishes, computed from data
function recipesForIngredient(ing) {
  if (!ing || !ing.recipes || !ing.recipes.length) return [];
  return window.MOCK.dishes.filter(d => ing.recipes.some(r => d.name.includes(r) || r.includes(d.name)));
}

function Bolle({ go, params }) {
  const M = window.MOCK;
  const imp = M.bollaImport;

  const [imported, setImported] = React.useState(false);
  const [selectedId, setSelectedId] = React.useState((params && params.bollaId) || 'b-2604');
  const [confirmedMap, setConfirmedMap] = React.useState({});
  const [filter, setFilter] = React.useState('Tutte');

  // Upload drawer state
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [phase, setPhase] = React.useState('idle'); // idle | reading | done
  const [step, setStep] = React.useState(0);
  const [dragOver, setDragOver] = React.useState(false);
  const fileInputRef = React.useRef(null);

  const bolle = imported ? [imp.bolla, ...M.bolle] : M.bolle;
  const detailById = { ...M.bollaDetails };
  if (imported) detailById['b-2606'] = imp.detail;

  const sel = bolle.find(b => b.id === selectedId) || bolle[0];
  const det = detailById[sel.id] || null;
  const confirmed = !!confirmedMap[sel.id];

  React.useEffect(() => {
    if (params && params.bollaId) setSelectedId(params.bollaId);
  }, [params]);

  // Simulated reading sequence
  React.useEffect(() => {
    if (phase !== 'reading') return;
    if (step >= BOLLE_STEPS.length - 1) { const t = setTimeout(() => setPhase('done'), 360); return () => clearTimeout(t); }
    const t = setTimeout(() => setStep(s => s + 1), 360);
    return () => clearTimeout(t);
  }, [phase, step]);

  const counts = {
    Tutte: bolle.length,
    Anomalie: bolle.filter(b => b.anomalies > 0).length,
    'Da verificare': bolle.filter(b => b.status === 'verify').length,
    Aggiornate: bolle.filter(b => b.status === 'updated' || confirmedMap[b.id]).length,
  };
  const filtered = bolle.filter(b => {
    if (filter === 'Tutte') return true;
    if (filter === 'Anomalie') return b.anomalies > 0;
    if (filter === 'Da verificare') return b.status === 'verify';
    if (filter === 'Aggiornate') return b.status === 'updated' || confirmedMap[b.id];
    return true;
  });

  const openDrawer = () => { setDrawerOpen(true); setPhase('idle'); setStep(0); setDragOver(false); };
  const closeDrawer = () => setDrawerOpen(false);
  const startSim = () => { if (phase === 'idle') { setStep(0); setPhase('reading'); } };
  const onImport = () => { setImported(true); setSelectedId('b-2606'); setDrawerOpen(false); setPhase('idle'); setStep(0); };

  const effStatus = (b) => (confirmedMap[b.id] ? 'updated' : b.status);

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-title">Bolle fornitori</h1>
          <div className="page-sub">Cosa è cambiato rispetto ai prezzi attesi · {bolle.length} documenti questo mese · revisione post-estrazione AI</div>
        </div>
        <div className="page-actions">
          <button className="btn"><Icon name="filter" size={14}/> Filtri</button>
          <button className="btn primary" onClick={openDrawer}><Icon name="upload" size={14}/> Carica nuova bolla</button>
        </div>
      </div>

      <div style={{display:'grid', gridTemplateColumns: '380px 1fr', gap: 16, alignItems:'start'}}>
        {/* LIST */}
        <div className="card">
          <div className="filter-bar" style={{padding:'10px 12px'}}>
            <div className="search" style={{width:'100%'}}>
              <Icon name="search" size={14}/> <input placeholder="Cerca fornitore o numero…"/>
            </div>
          </div>
          <div className="row gap-4" style={{padding: '8px 12px', borderBottom: '1px solid var(--border-soft)', overflowX:'auto'}}>
            {['Tutte', 'Anomalie', 'Da verificare', 'Aggiornate'].map(f => (
              <button key={f} className={`chip ${filter===f?'active':''}`} onClick={()=>setFilter(f)}>
                {f}<span className="ct">{counts[f]}</span>
              </button>
            ))}
          </div>
          <div style={{maxHeight: '70vh', overflowY: 'auto'}}>
            {filtered.map(b => (
              <div key={b.id}
                onClick={() => setSelectedId(b.id)}
                className={b.id === 'b-2606' ? 'gf-bolla-new' : ''}
                style={{padding: '14px 16px', borderBottom: '1px solid var(--border-soft)', cursor:'pointer', position:'relative',
                        background: selectedId===b.id ? 'var(--surface-2)' : 'transparent'}}>
                {selectedId===b.id && <div style={{position:'absolute', left:0, top:0, bottom:0, width:3, background:'var(--primary)'}}/>}
                <div className="row" style={{justifyContent:'space-between', marginBottom:6}}>
                  <strong style={{fontSize: 13}}>{b.supplier}</strong>
                  <span className="mono" style={{fontSize:11.5, color:'var(--muted)'}}>{b.id.toUpperCase()}</span>
                </div>
                <div className="row" style={{justifyContent:'space-between', marginBottom: 8}}>
                  <span style={{fontSize:12, color:'var(--muted)'}}>{b.date}</span>
                  <span className="mono" style={{fontSize:13, fontWeight:600}}>{FMT_EUR(b.total, 2)}</span>
                </div>
                <div className="row gap-8">
                  <StatusBadge status={effStatus(b)}/>
                  {b.anomalies > 0 && <Badge kind="critical" dot>{b.anomalies} {b.anomalies === 1 ? 'variazione' : 'variazioni'}</Badge>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* DETAIL */}
        <div style={{display:'flex', flexDirection:'column', gap: 14}}>
          {det
            ? <BollaDetail bolla={sel} det={det} confirmed={confirmed}
                onConfirm={() => setConfirmedMap(m => ({...m, [sel.id]: true}))} go={go}/>
            : <BollaDetailLite bolla={sel}/>}
        </div>
      </div>

      {/* Upload drawer */}
      {drawerOpen && (
        <BollaUploadDrawer
          phase={phase} step={step} dragOver={dragOver} fileName={imp.fileName} detail={imp.detail}
          onClose={closeDrawer}
          onPickFile={() => fileInputRef.current && fileInputRef.current.click()}
          onDropFile={() => { setDragOver(false); startSim(); }}
          onDragState={setDragOver}
          onImport={onImport}
        />
      )}
      <input ref={fileInputRef} type="file" accept="application/pdf" style={{display:'none'}}
        onChange={() => startSim()}/>
    </>
  );
}

// ── Compute listino + recipe impact from a detail (only real existing recipes) ──
function computeBollaImpact(det) {
  const M = window.MOCK;
  const changed = det.rows.filter(r => r.linked && r.delta > 0.0005).map(r => {
    const ing = M.ingredients.find(i => i.id === r.linked);
    return { row: r, ing, recipes: recipesForIngredient(ing) };
  });
  const recipes = [];
  changed.forEach(c => c.recipes.forEach(d => { if (!recipes.find(x => x.id === d.id)) recipes.push(d); }));
  return { changed, recipes };
}

// ── Canonical bolla detail (used by EVERY bolla) ────────────────────
function BollaDetail({ bolla, det, confirmed, onConfirm, go }) {
  const { changed, recipes } = computeBollaImpact(det);
  const nVar = changed.length;
  const recipeNames = recipes.map(d => d.name);

  let successMsg;
  if (!recipeNames.length) successMsg = 'Listino aggiornato. Nessuna ricetta attiva collegata agli ingredienti modificati.';
  else if (recipeNames.length === 1) successMsg = `Listino aggiornato. Il prezzo è stato propagato a ${recipeNames[0]}.`;
  else successMsg = `Listino aggiornato. I prezzi sono stati propagati a ${recipeNames.slice(0, -1).join(', ')} e ${recipeNames[recipeNames.length-1]}.`;

  return (
    <>
      {/* Header + alert + table + action bar */}
      <div className="card">
        <div style={{padding: 18}}>
          <div className="row" style={{justifyContent:'space-between', alignItems:'flex-start', gap:16}}>
            <div>
              <div className="row gap-8" style={{marginBottom:6}}>
                <Badge kind="dark">{bolla.id.toUpperCase()}</Badge>
                <StatusBadge status={confirmed ? 'updated' : bolla.status}/>
                {confirmed && <Badge kind="ok" dot>Aggiornata</Badge>}
                <Badge kind="verify">AI confidence {Math.round(bolla.confidence*100)}% <Tip text="Indica quanto il sistema è sicuro della lettura del documento."/></Badge>
              </div>
              <h2 style={{margin:0, fontSize:20, fontWeight:600, letterSpacing:'-0.02em'}}>{bolla.supplier}</h2>
              <div style={{fontSize: 12.5, color:'var(--muted)', marginTop: 4}}>{det.docNumber} · {det.address} · {det.supplierVat}</div>
            </div>
            <div style={{textAlign:'right'}}>
              <div style={{fontSize:11, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'0.05em'}}>Totale documento</div>
              <div className="mono" style={{fontSize: 26, fontWeight: 600, marginTop: 2, fontFeatureSettings:'"tnum"'}}>{FMT_EUR(bolla.total, 2)}</div>
              <div style={{fontSize: 12, color:'var(--muted)'}}>data {det.date}</div>
            </div>
          </div>

          {!confirmed && nVar > 0 && (
            <div style={{marginTop: 16, padding: 14, background: 'var(--warning-soft)', borderRadius: 10, display:'flex', gap: 12, alignItems:'flex-start', border:'1px solid #E5C679'}}>
              <Icon name="info" size={20} style={{color:'#8A6818', marginTop:2}}/>
              <div style={{fontSize: 13, color: 'var(--ink-2)'}}>
                Il sistema ha rilevato <strong>{nVar} {nVar === 1 ? 'variazione di prezzo' : 'variazioni di prezzo'}</strong> rispetto al listino atteso. Verifica le righe segnalate prima di aggiornare il listino e propagare l'impatto sulle ricette collegate.
              </div>
            </div>
          )}
          {confirmed && (
            <div style={{marginTop: 16, padding: 14, background: 'var(--success-soft)', borderRadius: 10, display:'flex', gap: 12, alignItems:'center', border:'1px solid #B6CFB7'}}>
              <Icon name="check" size={20} style={{color:'var(--success)'}}/>
              <div style={{fontSize: 13, color: 'var(--ink-2)'}}><strong>{successMsg}</strong></div>
            </div>
          )}
        </div>

        {/* Comparison table */}
        <div style={{borderTop:'1px solid var(--border-soft)'}}>
          <div className="card-head" style={{borderBottom:'1px solid var(--border-soft)'}}>
            <div>
              <div className="card-title">Confronto prezzo atteso / rilevato</div>
              <div className="card-sub">Estrazione AI da DDT · {det.rows.length} prodotti</div>
            </div>
            <Badge kind="verify">Confidence media {Math.round(det.confidence*100)}%</Badge>
          </div>
          <table className="tbl">
            <thead>
              <tr>
                <th style={{width:30}}>#</th>
                <th>Prodotto</th>
                <th className="right">Quantità</th>
                <th className="right">Atteso <Tip text="Prezzo presente nel listino prima della lettura della bolla."/></th>
                <th className="right">Rilevato <Tip text="Prezzo estratto dalla bolla caricata."/></th>
                <th className="right">Variazione <Tip text="Differenza tra prezzo rilevato e prezzo atteso."/></th>
                <th>Confidence</th>
                <th>Stato</th>
              </tr>
            </thead>
            <tbody>
              {det.rows.map(row => (
                <tr key={row.id} style={{background: row.status==='up' ? 'rgba(214,161,58,0.06)' : 'transparent'}}>
                  <td className="mono muted" style={{fontSize:11}}>{String(row.id).padStart(2,'0')}</td>
                  <td style={{fontWeight: row.status==='up' ? 500 : 400}}>{row.name}</td>
                  <td className="num">{row.qty} {row.unit}</td>
                  <td className="num muted">{FMT_EUR(row.expected, 2)}</td>
                  <td className="num strong" style={{color: row.status==='up' ? 'var(--critical)' : 'var(--ink)'}}>{FMT_EUR(row.detected, 2)}</td>
                  <td className="num">
                    {row.delta > 0 ? <DeltaPill value={row.delta} kind="bad"/> :
                     row.delta < 0 ? <DeltaPill value={row.delta} kind="good"/> :
                     <span className="muted" style={{fontSize:12}}>—</span>}
                  </td>
                  <td>
                    <div className="row gap-4">
                      <div style={{width:60, height:5, background:'var(--border-soft)', borderRadius:3, overflow:'hidden'}}>
                        <div style={{height:'100%', width: `${row.conf*100}%`, background: row.conf>0.95?'var(--success)':row.conf>0.9?'var(--warning)':'var(--critical)'}}/>
                      </div>
                      <span className="mono" style={{fontSize:11, color:'var(--muted)'}}>{Math.round(row.conf*100)}%</span>
                    </div>
                  </td>
                  <td>
                    {row.status==='up' && <Badge kind="critical" dot>Prezzo aumentato</Badge>}
                    {row.status==='verify' && <Badge kind="verify" dot>Da verificare</Badge>}
                    {row.status==='ok' && <Badge kind="ok" dot>Confermato</Badge>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Action bar */}
        <div style={{padding: '14px 18px', borderTop: '1px solid var(--border-soft)', background:'var(--surface-2)', display:'flex', gap: 10, alignItems:'center'}}>
          <div style={{fontSize: 12.5, color: 'var(--muted)', flex:1}}>
            {confirmed
              ? 'Listino aggiornato. Le variazioni sono state propagate alle ricette collegate.'
              : 'Il sistema ha rilevato queste variazioni. Verifica e conferma prima di aggiornare il listino.'}
          </div>
          {recipes.length > 0 && (
            <button className="btn" onClick={() => go('recipe-detail', { id: recipes[0].id })}>Vedi ricette impattate ({recipes.length})</button>
          )}
          {!confirmed && <button className="btn">Segna come da verificare</button>}
          <button className="btn primary" disabled={confirmed || !nVar} onClick={onConfirm}>
            <Icon name="check" size={13}/> {confirmed ? 'Prezzi aggiornati' : 'Conferma aggiornamento prezzi'}
          </button>
        </div>
      </div>

      {/* Impact — two compact cards */}
      <div className="card">
        <div className="card-head">
          <div>
            <div className="card-title">Impatto sul listino e sulle ricette <Tip text="Mostra solo ricette attive già presenti che usano l'ingrediente aggiornato."/></div>
            <div className="card-sub">Cosa cambia confermando questa bolla</div>
          </div>
        </div>
        <div style={{padding: 18, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14}}>
          {/* Listino card */}
          <div style={{padding: 14, background: 'var(--surface-2)', borderRadius: 8}}>
            <div className="row gap-8" style={{marginBottom: 10}}>
              <Icon name="ingredient" size={16} style={{color:'var(--critical)'}}/>
              <strong style={{fontSize: 13}}>Listino · {changed.length} {changed.length === 1 ? 'ingrediente' : 'ingredienti'}</strong>
            </div>
            {changed.length ? changed.map(({ row, ing }) => (
              <div key={row.id} className="row" style={{justifyContent:'space-between', padding:'6px 0', gap: 10}}>
                <span style={{fontSize:13}}>{ing ? ing.name : row.name}</span>
                <span className="mono" style={{fontSize:13, whiteSpace:'nowrap'}}>{FMT_EUR(row.expected, 2).replace(' €','')} → <strong>{FMT_EUR(row.detected, 2)}</strong> <span style={{color:'var(--critical)'}}>{pctLabel(row.delta)}</span></span>
              </div>
            )) : <div style={{fontSize:12.5, color:'var(--muted)', fontStyle:'italic', padding:'6px 0'}}>Nessuna variazione di prezzo</div>}
          </div>
          {/* Ricette card */}
          <div style={{padding: 14, background: 'var(--surface-2)', borderRadius: 8}}>
            <div className="row gap-8" style={{marginBottom: 10}}>
              <Icon name="recipe" size={16} style={{color:'var(--warning)'}}/>
              <strong style={{fontSize: 13}}>Ricette · {recipes.length} {recipes.length === 1 ? 'impattata' : 'impattate'}</strong>
            </div>
            {recipes.length ? recipes.map(d => (
              <div key={d.id} className="row" style={{justifyContent:'space-between', padding:'6px 0', gap: 10, cursor:'pointer'}} onClick={() => go('recipe-detail', { id: d.id })}>
                <span style={{fontSize:13}}>{d.name}</span>
                <span className="mono" style={{fontSize:12.5, color:'var(--muted)'}}>FC {Math.round(d.fcNow*100)}% · da ricalcolare</span>
              </div>
            )) : <div style={{fontSize:12.5, color:'var(--muted)', fontStyle:'italic', padding:'6px 0'}}>Nessuna ricetta attiva collegata</div>}
          </div>
        </div>
      </div>
    </>
  );
}

// Lite detail for bolle without an extracted detail (summary only)
function BollaDetailLite({ bolla }) {
  return (
    <div className="card">
      <div style={{padding: 18}}>
        <div className="row" style={{justifyContent:'space-between', alignItems:'flex-start', gap:16}}>
          <div>
            <div className="row gap-8" style={{marginBottom:6}}>
              <Badge kind="dark">{bolla.id.toUpperCase()}</Badge>
              <StatusBadge status={bolla.status}/>
              <Badge kind="verify">AI confidence {Math.round(bolla.confidence*100)}%</Badge>
            </div>
            <h2 style={{margin:0, fontSize:20, fontWeight:600, letterSpacing:'-0.02em'}}>{bolla.supplier}</h2>
            <div style={{fontSize: 12.5, color:'var(--muted)', marginTop: 4}}>{bolla.date} · {bolla.items} prodotti</div>
          </div>
          <div style={{textAlign:'right'}}>
            <div style={{fontSize:11, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'0.05em'}}>Totale documento</div>
            <div className="mono" style={{fontSize: 26, fontWeight: 600, marginTop: 2}}>{FMT_EUR(bolla.total, 2)}</div>
            <div style={{fontSize: 12, color:'var(--muted)'}}>data {bolla.date}</div>
          </div>
        </div>
        <div style={{marginTop: 16, padding: 24, textAlign:'center', color:'var(--muted)', fontSize: 13, background:'var(--surface-2)', borderRadius: 10}}>
          Dettaglio righe non disponibile per questo documento.
        </div>
      </div>
    </div>
  );
}

// ── Upload drawer ───────────────────────────────────────────────────
function BollaUploadDrawer({ phase, step, dragOver, fileName, detail, onClose, onPickFile, onDropFile, onDragState, onImport }) {
  const progress = phase === 'done' ? 100 : Math.round(((step + 1) / BOLLE_STEPS.length) * 100);
  const variazioni = detail.rows.filter(r => r.delta > 0).length;

  return (
    <div className="gf-drawer-overlay" onClick={onClose}>
      <div className="gf-drawer" onClick={e => e.stopPropagation()}>
        <div className="gf-drawer-head">
          <div>
            <div className="gf-drawer-title">Carica nuova bolla</div>
            <div className="gf-drawer-sub">Importa un PDF e verifica i prezzi rilevati</div>
          </div>
          <button className="gf-icon-btn" onClick={onClose}><Icon name="x" size={15}/></button>
        </div>

        <div className="gf-drawer-body">
          {/* IDLE — dropzone */}
          {phase === 'idle' && (
            <div className={`gf-dropzone ${dragOver ? 'over' : ''}`}
              onDragOver={e => { e.preventDefault(); onDragState(true); }}
              onDragLeave={() => onDragState(false)}
              onDrop={e => { e.preventDefault(); onDropFile(); }}>
              <div className="gf-dropzone-icon"><Icon name="upload" size={26}/></div>
              <div className="gf-dropzone-title">Trascina qui la bolla PDF</div>
              <div className="gf-dropzone-sub">oppure seleziona un file</div>
              <button className="btn primary" onClick={onPickFile}><Icon name="bolla" size={13}/> Seleziona PDF</button>
              <div className="gf-dropzone-meta">PDF · massimo 10 MB</div>
            </div>
          )}

          {/* READING / DONE — file + steps */}
          {phase !== 'idle' && (
            <>
              <div className="gf-file-row">
                <div className="gf-file-ico"><Icon name="bolla" size={18}/></div>
                <div style={{flex:1, minWidth:0}}>
                  <div className="gf-file-name">{fileName}</div>
                  <div className="gf-file-meta">{phase === 'done' ? 'Lettura completata' : BOLLE_STEPS[step] + '…'}</div>
                </div>
                <span className="gf-pdf-badge">PDF</span>
              </div>

              <div className="gf-progress"><div className="gf-progress-bar" style={{width: progress + '%'}}/></div>

              <div className="gf-steps">
                {BOLLE_STEPS.map((s, i) => {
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

          {/* DONE — preview */}
          {phase === 'done' && (
            <div className="gf-preview">
              <div className="gf-preview-head">
                <div className="row gap-8">
                  <Icon name="check" size={18} style={{color:'var(--success)'}}/>
                  <strong style={{fontSize:14}}>Bolla letta correttamente</strong>
                </div>
                <Badge kind="verify">Confidence {Math.round(detail.confidence*100)}%</Badge>
              </div>

              <div className="gf-preview-grid">
                <div><span>Fornitore</span><strong>{detail.supplier}</strong></div>
                <div><span>Documento</span><strong>{detail.docNumber}</strong></div>
                <div><span>Data</span><strong>{detail.date}</strong></div>
                <div><span>Totale</span><strong className="mono">{FMT_EUR(detail.total, 2)}</strong></div>
                <div><span>Righe</span><strong>{detail.rows.length}</strong></div>
                <div><span>Variazioni</span><strong>{variazioni}</strong></div>
              </div>

              <table className="tbl gf-preview-tbl">
                <thead><tr><th>Prodotto</th><th className="right">Qtà</th><th className="right">Atteso</th><th className="right">Rilevato</th><th>Stato</th></tr></thead>
                <tbody>
                  {detail.rows.map(r => (
                    <tr key={r.id}>
                      <td style={{fontSize:12.5}}>{r.name}</td>
                      <td className="num" style={{fontSize:12}}>{r.qty} {r.unit}</td>
                      <td className="num muted" style={{fontSize:12}}>{FMT_EUR(r.expected, 2)}</td>
                      <td className="num strong" style={{fontSize:12, color: r.status==='up'?'var(--critical)':'var(--ink)'}}>{FMT_EUR(r.detected, 2)}</td>
                      <td>
                        {r.status==='up' && <Badge kind="critical" dot>+{(r.delta*100).toFixed(1).replace('.', ',')}%</Badge>}
                        {r.status==='verify' && <Badge kind="verify" dot>+{(r.delta*100).toFixed(1).replace('.', ',')}%</Badge>}
                        {r.status==='ok' && <Badge kind="ok" dot>Confermato</Badge>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="gf-drawer-foot">
          <button className="btn" onClick={onClose}>Annulla</button>
          <button className="btn primary" disabled={phase !== 'done'} onClick={onImport}>
            <Icon name="check" size={13}/> Importa bolla
          </button>
        </div>
      </div>
    </div>
  );
}

window.Bolle = Bolle;
