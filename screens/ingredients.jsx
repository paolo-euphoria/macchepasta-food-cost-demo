// Ingredients & Consumi — listino prezzi + consumi materie prime
const CONSUMI_DATA = [
  { id: 'patate',     name: 'Patate',                cat: 'Base / Verdure',     supplier: 'Agro Vesuviano',     unit: '€/kg', kg: 282.00, prezzoMed: 1.20, prezzoAtt: 1.26, ricette: 4, priorita: 'media', azione: 'Controllare scarti e resa' },
  { id: 'mezza',      name: 'Pasta Mezza Manica',    cat: 'Pasta',              supplier: 'Pastificio Gragnano',unit: '€/kg', kg: 119.47, prezzoMed: 2.10, prezzoAtt: 2.25, ricette: 3, priorita: 'media', azione: 'Trattare prezzo per volume' },
  { id: 'tagliolini', name: 'Pasta Tagliolini',      cat: 'Pasta',              supplier: 'Pastificio Gragnano',unit: '€/kg', kg: 109.07, prezzoMed: 2.40, prezzoAtt: 2.55, ricette: 2, priorita: 'media', azione: 'Verificare alternative fornitore' },
  { id: 'pecorino',   name: 'Pecorino Romano DOP',   cat: 'Formaggi',           supplier: 'Caseificio Tiberino',unit: '€/kg', kg:  79.84, prezzoMed: 13.80, prezzoAtt: 14.60, ricette: 5, priorita: 'alta', azione: 'Trattare prezzo con fornitore' },
  { id: 'guanciale',  name: 'Guanciale',             cat: 'Salumi',             supplier: 'Salumificio Romano', unit: '€/kg', kg:  75.24, prezzoMed: 12.50, prezzoAtt: 14.00, ricette: 3, priorita: 'alta', azione: 'Bloccare prezzo mensile' },
  { id: 'sughi',      name: 'Sughi/Ragù pronti',     cat: 'Semilavorati',       supplier: 'Cucina Centrale',    unit: '€/kg', kg:  73.49, prezzoMed: 4.20, prezzoAtt: 4.35, ricette: 4, priorita: 'media', azione: 'Monitorare prossime bolle' },
  { id: 'carbocrema', name: 'Carbocrema',            cat: 'Semilavorati',       supplier: 'Cucina Centrale',    unit: '€/kg', kg:  67.23, prezzoMed: 5.80, prezzoAtt: 6.10, ricette: 1, priorita: 'media', azione: 'Controllare produzione e resa' },
  { id: 'mistouovo',  name: 'Misto Uovo',            cat: 'Preparazioni',       supplier: 'Cucina Centrale',    unit: '€/kg', kg:  65.80, prezzoMed: 4.50, prezzoAtt: 4.80, ricette: 2, priorita: 'media', azione: 'Verificare scarti' },
  { id: 'scamorza',   name: 'Scamorza',              cat: 'Formaggi',           supplier: 'Caseificio Pugliese',unit: '€/kg', kg:  47.00, prezzoMed: 8.40, prezzoAtt: 8.70, ricette: 2, priorita: 'media', azione: 'Monitorare prezzo' },
  { id: 'polpette',   name: 'Polpette',              cat: 'Semilavorati',       supplier: 'Cucina Centrale',    unit: '€/kg', kg:  32.16, prezzoMed: 7.20, prezzoAtt: 7.50, ricette: 1, priorita: 'bassa', azione: 'Nessuna azione immediata' },
  { id: 'olio',       name: 'Olio EVO',              cat: 'Condimenti',         supplier: 'Frantoio Sabina',    unit: '€/kg', kg:  16.80, prezzoMed: 9.50, prezzoAtt: 10.40, ricette: 8, priorita: 'media', azione: 'Verificare variazioni prezzo da bolle' },
  { id: 'pistacchio', name: 'Pistacchio di Bronte',  cat: 'Frutta secca / Premium', supplier: 'Bronte DOP',     unit: '€/kg', kg:  16.55, prezzoMed: 22.00, prezzoAtt: 24.00, ricette: 2, priorita: 'alta', azione: 'Valutare alternativa fornitore' },
];

const TOT_KG = CONSUMI_DATA.reduce((s, x) => s + x.kg, 0);
const TOT_SPESA = CONSUMI_DATA.reduce((s, x) => s + x.kg * x.prezzoMed, 0);

const LINEE_OP = [
  { name: 'Linea Carbonara',           items: ['Mezza Manica', 'Guanciale', 'Pecorino', 'Carbocrema'], kg: 341.78,
    insight: 'Linea core del locale. Ogni variazione prezzo su Guanciale e Pecorino impatta direttamente la marginalità.' },
  { name: 'Linea Pasta fresca / Tagliolini', items: ['Tagliolini', 'Pesto', 'Scarpariello', 'Sughi/Ragù'], kg: 218.40,
    insight: 'Alta rotazione e molte varianti. Utile per valutare standardizzazione condimenti.' },
  { name: 'Semilavorati',              items: ['Carbocrema', 'Sughi/Ragù', 'Polpette', 'Crema Cacio e Pepe'], kg: 245.88,
    insight: 'Riduce tempi di servizio ma richiede controllo produzione, scorte e scadenze.' },
];

function Ingredients({ go, params }) {
  const [view, setView] = React.useState('listino'); // 'listino' | 'consumi'
  const M = window.MOCK;
  const [filter, setFilter] = React.useState('Tutti');
  const [selected, setSelected] = React.useState((params && params.ingId) || null);
  const [newOpen, setNewOpen] = React.useState(false);

  React.useEffect(() => {
    if (params && params.ingId) setSelected(params.ingId);
  }, [params]);

  const filtered = M.ingredients.filter(i => {
    if (filter === 'Tutti') return true;
    if (filter === 'Aumentati') return i.delta > 0;
    if (filter === 'Critici') return i.status === 'critical';
    if (filter === 'Da verificare') return i.status === 'verify';
    if (filter === 'Impattano ricette') return i.delta > 0 && i.recipes.length > 0;
    return true;
  }).sort((a, b) => b.delta - a.delta);

  const counts = {
    Tutti: M.ingredients.length,
    Aumentati: M.ingredients.filter(i => i.delta > 0).length,
    Critici: M.ingredients.filter(i => i.status === 'critical').length,
    'Da verificare': M.ingredients.filter(i => i.status === 'verify').length,
    'Impattano ricette': M.ingredients.filter(i => i.delta > 0 && i.recipes.length > 0).length,
  };

  const sel = selected ? M.ingredients.find(i => i.id === selected) : null;
  const selCons = selected ? CONSUMI_DATA.find(i => i.id === selected) : null;

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-title">Ingredienti & Consumi</h1>
          <div className="page-sub">Listino prezzi, variazioni fornitore e consumo stimato delle materie prime. <span style={{color:'var(--muted-2)'}}>Le variazioni prezzo aggiornano food cost e marginalità in Gestione Finanziaria.</span></div>
        </div>
        <div className="page-actions">
          <button className="btn"><Icon name="upload" size={14}/> Importa listino</button>
          <button className="btn primary" onClick={() => setNewOpen(true)}><Icon name="plus" size={14}/> Nuovo ingrediente</button>
        </div>
      </div>

      {/* Segmented control */}
      <div className="seg">
        <button className={`seg-btn ${view==='listino'?'active':''}`} onClick={() => setView('listino')}>
          <Icon name="ingredient" size={13}/> Listino prezzi
        </button>
        <button className={`seg-btn ${view==='consumi'?'active':''}`} onClick={() => setView('consumi')}>
          <Icon name="box" size={13}/> Consumi materie prime
        </button>
      </div>

      {view === 'listino' && (
        <ListinoView M={M} filter={filter} setFilter={setFilter} counts={counts} filtered={filtered} setSelected={setSelected}/>
      )}

      {view === 'consumi' && (
        <ConsumiView setSelected={setSelected}/>
      )}

      {sel && <IngredientDrawer ing={sel} cons={selCons} onClose={() => setSelected(null)} go={go}/>}
      {newOpen && <NewIngredientModal onClose={() => setNewOpen(false)}/>}
    </>
  );
}

function ListinoView({ M, filter, setFilter, counts, filtered, setSelected }) {
  return (
    <>
      <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12, marginBottom:16}}>
        <SummaryStat label="Ingredienti monitorati" value={String(M.ingredients.length)} sub={`${new Set(M.ingredients.map(i => i.supplier)).size} fornitori attivi`}/>
        <SummaryStat label="Aumentati questo mese"  value={String(M.ingredients.filter(i => i.delta > 0).length)} sub="oltre il prezzo atteso" tone="warn"/>
        <SummaryStat label="Sopra soglia critica"   value={String(M.ingredients.filter(i => i.status === 'critical').length)} sub="Guanciale · Gamberi" tone="crit"/>
        <SummaryStat label="Ricette impattate"      value={String(M.dishes.filter(d => d.impacted).length)} sub="Ricette con ingredienti aumentati" tone="warn"/>
      </div>

      <div className="card">
        <div className="filter-bar">
          <div className="search">
            <Icon name="search" size={14}/> <input placeholder="Cerca ingrediente o fornitore…"/>
          </div>
          <div className="chips">
            {Object.keys(counts).map(f => (
              <button key={f} className={`chip ${filter===f?'active':''}`} onClick={()=>setFilter(f)}>
                {f}<span className="ct">{counts[f]}</span>
              </button>
            ))}
          </div>
          <div style={{marginLeft:'auto'}}>
            <button className="chip">Ordina: variazione ↓</button>
          </div>
        </div>
        <table className="tbl">
          <thead>
            <tr>
              <th>Ingrediente</th>
              <th>Categoria</th>
              <th>Fornitore</th>
              <th className="right">Prezzo precedente</th>
              <th className="right">Prezzo attuale</th>
              <th className="right">Variazione</th>
              <th>Trend 6m</th>
              <th>Ricette impattate</th>
              <th>Stato</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(i => (
              <tr key={i.id} className="row-link" onClick={() => setSelected(i.id)}>
                <td>
                  <div className="name-cell">
                    <div className="thumb" style={{background: i.status==='critical'?'#F5E1DC':i.status==='attention'?'#FAF1DB':'var(--surface-2)'}}>
                      <Icon name="ingredient" size={14}/>
                    </div>
                    <div>
                      <div style={{fontWeight:500}}>{i.name}</div>
                      <div className="meta">{i.unit}</div>
                    </div>
                  </div>
                </td>
                <td className="muted">{i.cat}</td>
                <td>{i.supplier}</td>
                <td className="num muted">{FMT_EUR(i.prev, 2)}</td>
                <td className="num strong">{FMT_EUR(i.current, 2)}</td>
                <td className="num">
                  {i.delta > 0 ? <DeltaPill value={i.delta} kind="bad"/> :
                   i.delta < 0 ? <DeltaPill value={i.delta} kind="good"/> :
                   <span className="muted" style={{fontSize:12}}>—</span>}
                </td>
                <td><Sparkline data={i.history} color={i.delta>0.1?'#B14A3B':i.delta>0.05?'#D6A13A':'#5F7480'} width={80} height={26}/></td>
                <td>
                  {i.recipes.length === 0 ? <span className="muted">—</span> : (
                    <div className="row gap-4" style={{flexWrap:'wrap'}}>
                      {i.recipes.slice(0,2).map(r => <Badge key={r} kind="neutral">{r}</Badge>)}
                      {i.recipes.length > 2 && <span style={{fontSize:11, color:'var(--muted)'}}>+{i.recipes.length-2}</span>}
                    </div>
                  )}
                </td>
                <td><StatusBadge status={i.status}/></td>
                <td><Icon name="chevron-right" size={14} stroke={1.4} className="inc-row-chev"/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function ConsumiView({ setSelected }) {
  // KPI consumi
  const opp = CONSUMI_DATA.filter(d => d.priorita === 'alta' || d.prezzoAtt > d.prezzoMed).length;
  const sortedKg = [...CONSUMI_DATA].sort((a,b) => b.kg - a.kg);
  const sortedSpesa = [...CONSUMI_DATA].sort((a,b) => (b.kg*b.prezzoMed) - (a.kg*a.prezzoMed));

  return (
    <>
      {/* KPI consumi */}
      <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12, marginBottom:16}}>
        <SummaryStat label="Consumo totale ingredienti" value={`${TOT_KG.toFixed(2).replace('.', ',')} kg`} sub="Top materie prime analizzate"/>
        <SummaryStat label="Media per ingrediente"      value={`${(TOT_KG/CONSUMI_DATA.length).toFixed(2).replace('.', ',')} kg`} sub="Su 12 materie prime principali"/>
        <SummaryStat label="Spesa food stimata"         value={FMT_EUR(TOT_SPESA)} sub="KG × prezzo medio pagato" tone="warn"/>
        <SummaryStat label="Opportunità negoziazione"   value={`${opp} ingredienti`} sub="Alta incidenza o prezzo in aumento" tone="warn"/>
      </div>

      {/* Insight card */}
      <div className="card" style={{padding: 18, marginBottom: 16, background: 'linear-gradient(180deg, #FBF8F0 0%, var(--surface) 100%)'}}>
        <div className="row" style={{gap: 14, alignItems: 'flex-start'}}>
          <div style={{width: 40, height: 40, borderRadius: 10, background: '#E8DEC2', color: '#8A6818', display: 'grid', placeItems: 'center', flexShrink: 0}}>
            <Icon name="sparkles" size={18}/>
          </div>
          <div style={{flex: 1}}>
            <div style={{fontSize: 14, fontWeight: 700, color: 'var(--ink)', marginBottom: 4}}>Volume alto non significa sempre costo alto</div>
            <div style={{fontSize: 12.5, color: 'var(--muted)', lineHeight: 1.55, maxWidth: 760}}>
              Patate e pasta dominano i consumi in kg, ma ingredienti come Pecorino, Guanciale, Pistacchio e Olio EVO possono incidere molto di più sulla spesa food anche con volumi inferiori. La priorità non è solo comprare meno, ma capire dove trattare il prezzo al kg produce più margine.
            </div>
            <div className="cons-formula-row" style={{marginTop: 12}}>
              <span className="cons-formula-chip"><strong>Impatto economico</strong> = kg consumati × prezzo medio pagato</span>
              <span className="cons-formula-chip"><strong>Potenziale risparmio</strong> = kg consumati × riduzione prezzo al kg</span>
            </div>
          </div>
        </div>
      </div>

      {/* Two charts */}
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap: 16, marginBottom: 16}}>
        <ConsumoChart title="Consumo in kg per materia prima" sub="Ordinato per quantità" data={sortedKg} mode="kg"/>
        <ConsumoChart title="Incidenza sulla spesa food"     sub="Ordinato per spesa stimata" data={sortedSpesa} mode="spesa"/>
      </div>

      {/* Enriched table */}
      <div className="card">
        <div className="card-head">
          <div>
            <div className="card-title">Tabella consumi e impatto economico</div>
            <div className="card-sub">Incrocio tra volume in kg, spesa stimata e priorità di negoziazione.</div>
          </div>
        </div>
        <table className="tbl inc-cat-tbl">
          <thead>
            <tr>
              <th>Ingrediente</th>
              <th>Categoria</th>
              <th className="right">Consumo kg</th>
              <th className="right">Prezzo medio</th>
              <th className="right">Prezzo attuale</th>
              <th className="right">Variazione</th>
              <th className="right">Spesa stimata</th>
              <th className="right">Inc. kg</th>
              <th className="right">Inc. spesa</th>
              <th>Priorità</th>
              <th>Azione consigliata</th>
              <th style={{width: 32}}></th>
            </tr>
          </thead>
          <tbody>
            {sortedSpesa.map(d => {
              const spesa = d.kg * d.prezzoMed;
              const incKg = (d.kg / TOT_KG) * 100;
              const incSpesa = (spesa / TOT_SPESA) * 100;
              const varPct = (d.prezzoAtt - d.prezzoMed) / d.prezzoMed;
              return (
                <tr key={d.id} className="row-link" onClick={() => setSelected(d.id)}>
                  <td><strong>{d.name}</strong><div className="meta">{d.supplier}</div></td>
                  <td className="muted">{d.cat}</td>
                  <td className="right mono">{d.kg.toFixed(2).replace('.', ',')}</td>
                  <td className="right mono muted">{FMT_EUR(d.prezzoMed, 2)}</td>
                  <td className="right mono">{FMT_EUR(d.prezzoAtt, 2)}</td>
                  <td className="right mono">
                    {varPct > 0 ? <DeltaPill value={varPct} kind="bad"/> : <span className="muted" style={{fontSize:12}}>—</span>}
                  </td>
                  <td className="right mono" style={{fontWeight: 700}}>{FMT_EUR(spesa)}</td>
                  <td className="right mono muted">{incKg.toFixed(1).replace('.', ',')}%</td>
                  <td className="right mono">
                    <div style={{display:'inline-flex', alignItems:'center', gap: 8}}>
                      <div style={{width: 48, height: 5, background: '#E8DEC2', borderRadius: 999, overflow:'hidden'}}>
                        <div style={{width: incSpesa*2 + '%', height:'100%', background: '#3D6F7A'}}/>
                      </div>
                      {incSpesa.toFixed(1).replace('.', ',')}%
                    </div>
                  </td>
                  <td><PrioPill p={d.priorita}/></td>
                  <td className="muted" style={{fontSize: 12}}>{d.azione}</td>
                  <td><Icon name="chevron-right" size={14} className="inc-row-chev"/></td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="inc-row-total">
              <td colSpan="2"><strong>Totale</strong></td>
              <td className="right mono"><strong>{TOT_KG.toFixed(2).replace('.', ',')}</strong></td>
              <td></td><td></td><td></td>
              <td className="right mono"><strong>{FMT_EUR(TOT_SPESA)}</strong></td>
              <td className="right mono"><strong>100,0%</strong></td>
              <td className="right mono"><strong>100,0%</strong></td>
              <td></td><td></td><td></td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Linee operative */}
      <div style={{marginTop: 16}}>
        <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 12}}>
          <div>
            <div style={{fontSize: 15, fontWeight: 600, color: 'var(--ink)'}}>Linee operative ad alto consumo</div>
            <div style={{fontSize: 12.5, color: 'var(--muted)', marginTop: 2}}>Raggruppamenti ricetta che incidono sui consumi totali.</div>
          </div>
        </div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12}}>
          {LINEE_OP.map(l => (
            <div key={l.name} className="card" style={{padding: 16}}>
              <div className="cons-linea-name">{l.name}</div>
              <div className="cons-linea-items">{l.items.join(' · ')}</div>
              <div className="cons-linea-kg mono">{l.kg.toFixed(2).replace('.', ',')} kg consumati</div>
              <div className="cons-linea-insight">{l.insight}</div>
            </div>
          ))}
        </div>
      </div>

      {/* How to read */}
      <div className="card" style={{marginTop: 16, padding: 18}}>
        <div className="row" style={{gap: 14, alignItems: 'flex-start'}}>
          <div style={{width: 36, height: 36, borderRadius: 10, background: '#DDE8EB', color: '#3D6F7A', display: 'grid', placeItems: 'center', flexShrink: 0}}>
            <Icon name="info" size={16}/>
          </div>
          <div style={{flex: 1}}>
            <div style={{fontSize: 13.5, fontWeight: 700, color: 'var(--ink)', marginBottom: 6}}>Come leggere questi dati</div>
            <div style={{fontSize: 12.5, color: 'var(--muted)', lineHeight: 1.6, maxWidth: 880}}>
              I consumi sono stimati incrociando vendite e grammature delle ricette. Il dato non include eventuali scarti, porzioni non standard, sprechi o variazioni manuali in cucina. I prezzi medi derivano dalle bolle/listino e devono essere aggiornati con gli acquisti reali.
            </div>
            <div className="row gap-4" style={{marginTop: 10, flexWrap:'wrap'}}>
              <span className="cons-source-pill">Vendite</span>
              <span className="cons-source-pill">Ricette</span>
              <span className="cons-source-pill">Bolle fornitori</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function ConsumoChart({ title, sub, data, mode }) {
  const max = mode === 'kg'
    ? Math.max(...data.map(d => d.kg))
    : Math.max(...data.map(d => d.kg * d.prezzoMed));
  const display = data.slice(0, 10);
  return (
    <div className="card">
      <div className="card-head">
        <div>
          <div className="card-title">{title}</div>
          <div className="card-sub">{sub}</div>
        </div>
      </div>
      <div style={{padding: '14px 18px 18px'}}>
        {display.map(d => {
          const val = mode === 'kg' ? d.kg : d.kg * d.prezzoMed;
          const pct = (val / max) * 100;
          return (
            <div key={d.id} className="cons-bar-row">
              <div className="cons-bar-label">{d.name}</div>
              <div className="cons-bar-track">
                <div className="cons-bar-fill" style={{width: pct + '%', background: mode === 'kg' ? '#3F6B4A' : '#3D6F7A'}}/>
              </div>
              <div className="cons-bar-value mono">{mode === 'kg' ? val.toFixed(1).replace('.', ',') + ' kg' : FMT_EUR(val)}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PrioPill({ p }) {
  const map = {
    alta:       { label: 'Alta',       bg: '#F4E1DC', color: '#9C4332' },
    media:      { label: 'Media',      bg: '#FBF4E2', color: '#8A6818' },
    bassa:      { label: 'Bassa',      bg: '#ECF2E6', color: '#3F6B4A' },
    monitorare: { label: 'Monitorare', bg: '#DDE8EB', color: '#3D6F7A' },
  }[p] || { label: p, bg: '#F0EFE8', color: 'var(--muted)' };
  return (
    <span style={{display:'inline-flex', alignItems:'center', gap: 6, padding:'3px 9px', borderRadius: 999, background: map.bg, color: map.color, fontSize: 11, fontWeight: 600}}>
      <span style={{width: 6, height: 6, borderRadius:'50%', background: map.color}}/>{map.label}
    </span>
  );
}

function IngredientDrawer({ ing, cons, onClose, go }) {
  const monthImpact = ing.id === 'guanciale' ? -348 : ing.id === 'gamberi' ? -99 : ing.id === 'pistacchio' ? -42 : 0;
  const isImpactful = ing.delta > 0.05;

  // Simulator state
  const [newPrice, setNewPrice] = React.useState(cons ? (cons.prezzoMed - 0.30).toFixed(2) : '');
  const kg = cons ? cons.kg : 0;
  const prezzoMed = cons ? cons.prezzoMed : 0;
  const np = parseFloat((newPrice || '').toString().replace(',', '.')) || 0;
  const riduzione = prezzoMed - np;
  const risparmioPeriod = kg * riduzione;
  const risparmioAnno = risparmioPeriod * 12;
  const incKg = cons ? (cons.kg / TOT_KG) * 100 : 0;
  const incSpesa = cons ? ((cons.kg * cons.prezzoMed) / TOT_SPESA) * 100 : 0;

  return (
    <>
      <div className="scrim" onClick={onClose}/>
      <div className="drawer drawer-wide">
        <div style={{padding: '18px 22px', borderBottom: '1px solid var(--border)', display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap: 12}}>
          <div>
            <div className="row gap-8" style={{marginBottom:8}}>
              <Badge kind={ing.status}>{ing.status === 'critical' ? 'Critico' : ing.status === 'attention' ? 'Attenzione' : ing.status === 'verify' ? 'Da verificare' : 'OK'}</Badge>
              <Badge kind="neutral">{ing.cat}</Badge>
            </div>
            <h2 style={{margin: 0, fontSize: 20, fontWeight: 600, letterSpacing: '-0.02em'}}>{ing.name}</h2>
            <div style={{fontSize: 12.5, color: 'var(--muted)', marginTop:4}}>{ing.supplier} · {ing.unit}</div>
          </div>
          <button className="icon-btn" onClick={onClose}><Icon name="x" size={14}/></button>
        </div>

        <div style={{padding: '20px 22px', overflowY: 'auto', flex: 1}}>
          {/* PREZZO */}
          <div className="dr-section-label">Prezzo</div>
          <div style={{display:'grid', gridTemplateColumns:'1fr auto 1fr', gap:14, alignItems:'center', marginBottom: 14}}>
            <div style={{padding:14, background:'var(--surface-2)', borderRadius:10}}>
              <div style={{fontSize:10.5, textTransform:'uppercase', letterSpacing:'0.05em', color:'var(--muted)', fontWeight:500}}>Medio pagato</div>
              <div className="mono" style={{fontSize:22, fontWeight:600, marginTop:4}}>{FMT_EUR(ing.prev, 2)}</div>
            </div>
            <Icon name="arrow-right" size={18} stroke={1.4} style={{color:'var(--muted)'}}/>
            <div style={{padding:14, background: ing.delta>0.1?'#F5E1DC':ing.delta>0.05?'#FAF1DB':'#E8EEE7', borderRadius:10, border:`1px solid ${ing.delta>0.1?'#E8B5A8':ing.delta>0.05?'#E5C679':'#C9D5C5'}`}}>
              <div style={{fontSize:10.5, textTransform:'uppercase', letterSpacing:'0.05em', color: ing.delta>0.1?'#B14A3B':'#8A6818', fontWeight:500}}>Attuale</div>
              <div className="row" style={{alignItems:'baseline', gap: 8, marginTop: 4}}>
                <div className="mono" style={{fontSize:22, fontWeight:600}}>{FMT_EUR(ing.current, 2)}</div>
                {ing.delta > 0 && <DeltaPill value={ing.delta} kind="bad"/>}
              </div>
            </div>
          </div>

          <div className="card" style={{marginBottom: 14}}>
            <div className="card-head" style={{padding: '10px 14px'}}>
              <div className="card-title" style={{fontSize: 12.5}}>Storico prezzo · 6 mesi</div>
            </div>
            <div style={{padding:12}}>
              <Sparkline data={ing.history} color={ing.delta>0.1?'#B14A3B':ing.delta>0.05?'#D6A13A':'#4F6F52'} width={460} height={70} fill/>
              <div className="row" style={{justifyContent:'space-between', fontSize:11, color:'var(--muted-2)', marginTop:4, padding:'0 4px'}}>
                <span>Nov</span><span>Dic</span><span>Gen</span><span>Feb</span><span>Mar</span><span>Apr</span>
              </div>
            </div>
          </div>

          {/* CONSUMO */}
          {cons && (
            <>
              <div className="dr-section-label">Consumo periodo</div>
              <div className="dr-grid-2" style={{marginBottom: 14}}>
                <div className="dr-tile">
                  <div className="dr-tile-k">Consumo</div>
                  <div className="dr-tile-v mono">{cons.kg.toFixed(2).replace('.', ',')} kg</div>
                  <div className="dr-tile-sub">{incKg.toFixed(1).replace('.', ',')}% dei kg totali</div>
                </div>
                <div className="dr-tile">
                  <div className="dr-tile-k">Spesa stimata</div>
                  <div className="dr-tile-v mono">{FMT_EUR(cons.kg * cons.prezzoMed)}</div>
                  <div className="dr-tile-sub">{incSpesa.toFixed(1).replace('.', ',')}% della spesa food</div>
                </div>
              </div>
            </>
          )}

          {/* RICETTE */}
          <div className="dr-section-label">Ricette collegate · {ing.recipes.length}</div>
          <div style={{display:'flex', flexDirection:'column', gap:6, marginBottom: 14}}>
            {ing.recipes.map(r => (
              <div key={r} className="card" style={{padding: '10px 14px', display:'flex', alignItems:'center', justifyContent:'space-between', cursor:'pointer'}}
                   onClick={() => { const d = window.MOCK.dishes.find(x => x.name === r); if (d) go('recipe-detail', { id: d.id }); }}>
                <div className="row gap-8"><Icon name="recipe" size={14}/><span style={{fontSize: 13, fontWeight: 500}}>{r}</span></div>
                <Icon name="chevron-right" size={13} stroke={1.4}/>
              </div>
            ))}
          </div>

          {/* IMPATTO */}
          {isImpactful && (
            <>
              <div className="dr-section-label">Impatto economico</div>
              <div className="dr-grid-2" style={{marginBottom: 14}}>
                <div className="dr-tile dr-tile-warn">
                  <div className="dr-tile-k">Margine perso / mese</div>
                  <div className="dr-tile-v mono" style={{color:'#9C4332'}}>{FMT_EUR(monthImpact)}</div>
                  <div className="dr-tile-sub">Da aumento prezzo</div>
                </div>
                <div className="dr-tile dr-tile-good">
                  <div className="dr-tile-k">Risparmio per 0,10 €/kg</div>
                  <div className="dr-tile-v mono" style={{color:'#3F6B4A'}}>{cons ? FMT_EUR(cons.kg * 0.10) : '—'}</div>
                  <div className="dr-tile-sub">Negoziati al kg</div>
                </div>
              </div>
            </>
          )}

          {/* SIMULATORE */}
          {cons && (
            <>
              <div className="dr-section-label">Simula trattativa prezzo</div>
              <div className="dr-sim">
                <div className="dr-sim-row">
                  <div className="dr-sim-k">Consumo periodo</div>
                  <div className="dr-sim-v mono">{cons.kg.toFixed(2).replace('.', ',')} kg</div>
                </div>
                <div className="dr-sim-row">
                  <div className="dr-sim-k">Prezzo medio attuale</div>
                  <div className="dr-sim-v mono">{FMT_EUR(cons.prezzoMed, 2)}</div>
                </div>
                <div className="dr-sim-row">
                  <div className="dr-sim-k">Nuovo prezzo negoziato</div>
                  <div className="dr-sim-v">
                    <div className="nr-input-icon nr-input-icon-lead" style={{width: 120, display: 'inline-block'}}>
                      <span className="nr-prefix">€</span>
                      <input className="nr-input nr-input-price" value={newPrice} onChange={e => setNewPrice(e.target.value)} style={{height: 30, fontSize: 13}}/>
                    </div>
                  </div>
                </div>
                <div className="dr-sim-divider"/>
                <div className="dr-sim-row">
                  <div className="dr-sim-k">Riduzione</div>
                  <div className="dr-sim-v mono" style={{color: riduzione > 0 ? '#3F6B4A' : 'var(--muted-2)'}}>
                    {riduzione > 0 ? FMT_EUR(riduzione, 2) + '/kg' : '—'}
                  </div>
                </div>
                <div className="dr-sim-row">
                  <div className="dr-sim-k">Risparmio periodo</div>
                  <div className="dr-sim-v mono" style={{color: risparmioPeriod > 0 ? '#3F6B4A' : 'var(--muted-2)', fontWeight: 600}}>
                    {risparmioPeriod > 0 ? FMT_EUR(risparmioPeriod, 2) : '—'}
                  </div>
                </div>
                <div className="dr-sim-row dr-sim-final">
                  <div className="dr-sim-k">Proiezione annuale</div>
                  <div className="dr-sim-v mono" style={{color: risparmioAnno > 0 ? '#3F6B4A' : 'var(--muted-2)'}}>
                    {risparmioAnno > 0 ? FMT_EUR(risparmioAnno) : '—'}
                  </div>
                </div>
                <div className="dr-sim-note">Anche riduzioni piccole sul prezzo al kg diventano rilevanti quando l'ingrediente è usato su ricette core.</div>
              </div>
            </>
          )}
        </div>

        <div style={{padding: '14px 22px', borderTop: '1px solid var(--border)', display:'flex', gap:8}}>
          <button className="btn primary" style={{flex: 1}}><Icon name="check" size={13}/> Conferma listino</button>
          <button className="btn">Da verificare</button>
          {ing.delta > 0 && <button className="btn" onClick={() => go('bolle', { bollaId: 'b-2604' })}>Apri bolla</button>}
        </div>
      </div>
    </>
  );
}

function SummaryStat({ label, value, sub, tone }) {
  const color = tone==='crit' ? '#B14A3B' : tone==='warn' ? '#8A6818' : 'var(--ink)';
  return (
    <div style={{padding:14, background:'var(--surface)', border:'1px solid var(--border)', borderRadius:10}}>
      <div style={{fontSize:11, textTransform:'uppercase', letterSpacing:'0.05em', color:'var(--muted)', fontWeight:500}}>{label}</div>
      <div style={{fontSize:22, fontWeight:600, fontFamily:'var(--font-display)', letterSpacing:'-0.02em', marginTop:6, color}}>{value}</div>
      <div style={{fontSize:11.5, color:'var(--muted)', marginTop:2}}>{sub}</div>
    </div>
  );
}

window.Ingredients = Ingredients;
