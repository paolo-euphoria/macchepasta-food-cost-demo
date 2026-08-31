// Magazzino base
function Magazzino({ go }) {
  const M = window.MOCK;
  const totalValue = M.magazzino.reduce((s, m) => s + m.value, 0);
  const lowStock = M.magazzino.filter(m => m.stock < m.min).length;

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-title">Magazzino</h1>
          <div className="page-sub">Cosa manca, cosa costa troppo, cosa devo controllare · ultimo inventario 18 Apr 2026</div>
        </div>
        <div className="page-actions">
          <button className="btn"><Icon name="download" size={14}/> Esporta inventario</button>
          <button className="btn primary"><Icon name="plus" size={14}/> Movimento</button>
        </div>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12, marginBottom: 16}}>
        <SummaryStat label="Valore magazzino" value={FMT_EUR(totalValue, 2)} sub={`${M.magazzino.length} ingredienti totali`}/>
        <SummaryStat label="Scorte basse" value={String(lowStock)} sub="sotto soglia minima" tone="warn"/>
        <SummaryStat label="Alert prezzi" value={String(M.magazzino.filter(m => m.delta > 0).length)} sub="ingredienti aumentati" tone="warn"/>
        <SummaryStat label="Coperti coperti dallo stock" value="~9 gg" sub="stima sui consumi" tone="good"/>
      </div>

      <div className="card">
        <div className="filter-bar">
          <div className="search">
            <Icon name="search" size={14}/> <input placeholder="Cerca ingrediente…"/>
          </div>
          <div className="chips">
            <button className="chip active">Tutti<span className="ct">{M.magazzino.length}</span></button>
            <button className="chip">Scorte basse<span className="ct">{lowStock}</span></button>
            <button className="chip">Prezzo aumentato<span className="ct">{M.magazzino.filter(m => m.delta > 0).length}</span></button>
          </div>
          <div style={{marginLeft:'auto'}}><button className="chip">Categoria: tutte</button></div>
        </div>
        <table className="tbl">
          <thead>
            <tr>
              <th>Ingrediente</th>
              <th>Categoria</th>
              <th className="right">Prezzo attuale</th>
              <th className="right">Scorta</th>
              <th>Soglia minima</th>
              <th className="right">Valore stock</th>
              <th>Stato</th>
            </tr>
          </thead>
          <tbody>
            {M.magazzino.map(m => {
              const lowStockRow = m.stock < m.min;
              const ratio = Math.min(1.5, m.stock / m.min);
              return (
                <tr key={m.id} className="row-link" onClick={() => go('ingredients', { ingId: m.id })}>
                  <td>
                    <div className="name-cell">
                      <div className="thumb" style={{background: 'var(--surface-2)', border:'1px solid var(--border-soft)'}}>
                        <Icon name="ingredient" size={13}/>
                      </div>
                      <div>
                        <div style={{fontWeight: 500}}>{m.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="muted">{m.cat}</td>
                  <td className="num strong">{FMT_EUR(m.price, 2)}<span style={{fontSize:11, color:'var(--muted-2)'}}>/{m.unit}</span></td>
                  <td className="num">
                    <span style={{color: lowStockRow ? 'var(--critical)' : 'var(--ink)', fontWeight: lowStockRow ? 600 : 400}}>{m.stock} {m.unit}</span>
                  </td>
                  <td>
                    <div className="row gap-8">
                      <div style={{width: 100, height:6, background: 'var(--border-soft)', borderRadius: 3, overflow:'hidden'}}>
                        <div style={{height:'100%', width: `${(ratio/1.5)*100}%`, background: lowStockRow ? 'var(--critical)' : ratio>1.2 ? 'var(--success)' : 'var(--warning)', borderRadius:3}}/>
                      </div>
                      <span className="mono muted" style={{fontSize:11.5}}>min {m.min} {m.unit}</span>
                    </div>
                  </td>
                  <td className="num strong">{FMT_EUR(m.value, 2)}</td>
                  <td>{lowStockRow ? <StatusBadge status="low"/> : <StatusBadge status="ok"/>}</td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr style={{background:'var(--surface-2)'}}>
              <td colSpan="5" style={{fontWeight: 600}}>Valore totale magazzino</td>
              <td className="num strong" style={{fontSize: 14, fontWeight: 600}}>{FMT_EUR(totalValue, 2)}</td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </>
  );
}

window.Magazzino = Magazzino;
