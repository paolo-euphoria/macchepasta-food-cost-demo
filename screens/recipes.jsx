// Recipes list — all recipes with status and impact
function Recipes({ go }) {
  const M = window.MOCK;
  const [filter, setFilter] = React.useState('Tutti');
  const [newOpen, setNewOpen] = React.useState(false);
  const [seg, setSeg] = React.useState('food');
  const dishes = seg === 'food' ? M.dishes : M.beverages;

  const filtered = dishes.filter(d => {
    if (filter === 'Tutti') return true;
    if (filter === 'Impattate') return d.impacted;
    if (filter === 'Critiche') return d.fcNow > 0.30;
    if (filter === 'Stelle') return d.cls === 'star';
    return true;
  });

  const segLabel = seg === 'food' ? 'ricette' : 'referenze beverage';

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-title">Ricette</h1>
          <div className="page-sub">{dishes.length} {segLabel} attive · {dishes.filter(d => d.impacted).length} impattate da variazioni · {M.locale.period}</div>
        </div>
        <div className="page-actions">
          <button className="btn" onClick={() => setNewOpen(true)}><Icon name="plus" size={14}/> Nuova ricetta</button>
          <button className="btn"><Icon name="download" size={14}/> Esporta</button>
        </div>
      </div>

      <div className="seg" style={{marginBottom: 16}}>
        <button className={`seg-btn ${seg==='food'?'active':''}`} onClick={() => { setSeg('food'); setFilter('Tutti'); }}>
          <Icon name="recipe" size={13}/> Food
        </button>
        <button className={`seg-btn ${seg==='beverage'?'active':''}`} onClick={() => { setSeg('beverage'); setFilter('Tutti'); }}>
          <Icon name="box" size={13}/> Beverage
        </button>
      </div>

      {/* SUMMARY STRIP */}
      <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12, marginBottom: 16}}>
        <SummaryStat label={seg==='food' ? 'Ricette totali' : 'Referenze totali'} value={String(dishes.length)} sub={`${new Set(dishes.map(d => d.cat)).size} categorie`}/>
        <SummaryStat label={seg==='food' ? 'Food cost medio ricette' : 'Beverage cost medio'} value={`${window.calcSimpleFoodCostPercent(dishes).toFixed(1).replace('.', ',')}%`} sub={seg==='food' ? 'media non ponderata · target 23%' : 'media non ponderata · target 20%'} tone="warn"/>
        <SummaryStat label="Impattate" value={String(dishes.filter(d => d.impacted).length)} sub="da variazioni prezzo" tone="warn"/>
        <SummaryStat label="Critiche" value={String(dishes.filter(d => d.fcNow > 0.30).length)} sub="costo oltre 30%" tone="crit"/>
      </div>

      <div className="card">
        <div className="filter-bar">
          <div className="search">
            <Icon name="search" size={14}/> <input placeholder="Cerca ricetta…"/>
          </div>
          <div className="chips">
            {[
              ['Tutti', dishes.length],
              ['Impattate', dishes.filter(d => d.impacted).length],
              ['Critiche', dishes.filter(d => d.fcNow > 0.30).length],
              ['Stelle', dishes.filter(d => d.cls === 'star').length],
            ].map(([f, n]) => (
              <button key={f} className={`chip ${filter===f?'active':''}`} onClick={()=>setFilter(f)}>
                {f}<span className="ct">{n}</span>
              </button>
            ))}
          </div>
          <div style={{marginLeft:'auto'}} className="row gap-8">
            <button className="chip">Categoria: tutte</button>
            <button className="chip">Ordina: criticità</button>
          </div>
        </div>
        <table className="tbl">
          <thead>
            <tr>
              <th>Ricetta</th>
              <th>Classe</th>
              <th className="right">Prezzo</th>
              <th className="right">Costo porz.</th>
              <th className="right">FC</th>
              <th className="right">Margine</th>
              <th>Ingredienti impattati</th>
              <th>Stato</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(d => {
              const impactedIngs = d.id==='carbonara' ? ['Guanciale +12%'] :
                                   d.id==='fruttidimare' ? ['Gamberi +17%'] :
                                   d.id==='pistacchio' ? ['Gamberi +17%','Pistacchio +14%'] :
                                   d.id==='cannolo' ? ['Pistacchio +14%'] :
                                   d.id==='tiramisu' ? ['Cioccolato +6%','Uova +7%'] : [];
              return (
                <tr key={d.id} className="clickable" onClick={() => go('recipe-detail', { id: d.id })}>
                  <td>
                    <div className="name-cell">
                      <div className="thumb" style={{background:'var(--surface-2)', border:'1px solid var(--border-soft)'}}>{seg==='beverage' ? '🥤' : (d.cat==='Dolci'?'🍰':'🍝')}</div>
                      <div>
                        <div style={{fontWeight:500}}>{d.name}</div>
                        <div className="meta">{d.cat} · {d.sold} venduti</div>
                      </div>
                    </div>
                  </td>
                  <td><ClsBadge cls={d.cls}/></td>
                  <td className="num strong">{FMT_EUR(d.price, 2)}</td>
                  <td className="num">{FMT_EUR(d.costNow, 2)}</td>
                  <td className="num" style={{color: d.fcNow > 0.30 ? 'var(--critical)' : d.fcNow > 0.25 ? '#8A6818' : 'var(--ink)'}}>
                    {FMT_PCT(d.fcNow*100, 1)}
                    {d.impacted && <div style={{fontSize:10, color:'var(--muted-2)', fontWeight:400}}>↑ {FMT_PCT(d.fcStart*100, 0)}</div>}
                  </td>
                  <td className="num strong">{FMT_EUR(d.marginUnit, 2)}</td>
                  <td>
                    {impactedIngs.length === 0 ? <span className="muted">—</span> : (
                      <div className="row gap-4" style={{flexWrap:'wrap'}}>
                        {impactedIngs.map(t => <Badge key={t} kind="impacted">{t}</Badge>)}
                      </div>
                    )}
                  </td>
                  <td><StatusBadge status={d.fcNow > 0.30 ? 'critical' : d.impacted ? 'attention' : 'ok'}/></td>
                  <td><Icon name="chevron-right" size={14} stroke={1.4}/></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {newOpen && <NewRecipeModal onClose={() => setNewOpen(false)}/>}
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

window.Recipes = Recipes;
