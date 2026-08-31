// Piano Incentivi — 3-component model (incentivo coperti + up-selling libero + app-selling a target)
// Canonical dataset: Donald, Nicolangelo, Marco — Aprile 2026

const INC_COPERTI_RATE = 0.08;

const TEAM = {
  donald: {
    id: 'donald', name: 'Donald', role: 'Sala', status: 'top',
    coperti: 2472, fatturato: 46968, mediaCoperto: 19.00,
    upselling: [
      { p: 'Focaccia',     qty: 182, prezzo: 5.50, mu: 2.60, inc: 1.50 },
      { p: 'Pasta Fresca', qty: 225, prezzo: 9.00, mu: 4.20, inc: 1.00 },
      { p: 'Contorni',     qty:  98, prezzo: 5.00, mu: 2.40, inc: 0.50 },
      { p: 'Amari',        qty:  37, prezzo: 6.50, mu: 3.80, inc: 0.50 },
      { p: 'Burrata',      qty:  44, prezzo: 8.00, mu: 4.10, inc: 0.50 },
      { p: 'Salse',        qty:  84, prezzo: 2.50, mu: 1.20, inc: 0.50 },
      { p: 'Impasti speciali', qty: 70, prezzo: 7.00, mu: 3.30, inc: 0.50 },
    ],
    appselling: [
      { cat: 'Antipasti',          targetPct: 12, deltaPct: 14, inc: 1.00 },
      { cat: 'Dessert',            targetPct: 10, deltaPct: 30, inc: 1.00 },
      { cat: 'Fritti',             targetPct:  8, deltaPct:  8, inc: 0.50 },
      { cat: 'Soft Drink / Bibite',targetPct: 18, deltaPct:  3, inc: 0.50 },
      { cat: 'Birra alla Spina',   targetPct: 21, deltaPct: 19, inc: 0.50 },
      { cat: 'Aperitivi',          targetPct: 11, deltaPct:  4, inc: 0.50 },
    ],
    incTotalOverride: 905.37,
    incAppSellingOverride: 66.11,
  },
  nicolangelo: {
    id: 'nicolangelo', name: 'Nicolangelo', role: 'Sala', status: 'volume',
    coperti: 2622, fatturato: 47196, mediaCoperto: 18.00,
    upselling: [
      { p: 'Focaccia',          qty: 83, prezzo: 5.50, mu: 2.60, inc: 1.50 },
      { p: 'Pasta Fresca',      qty: 58, prezzo: 9.00, mu: 4.20, inc: 1.00 },
      { p: 'Impasto Integrale', qty: 16, prezzo: 7.00, mu: 3.30, inc: 0.50 },
      { p: 'Impasto Semi',      qty:  9, prezzo: 7.00, mu: 3.30, inc: 0.50 },
    ],
    appselling: [
      { cat: 'Antipasti',          targetPct: 12, deltaPct: 12, inc: 1.00 },
      { cat: 'Dessert',            targetPct: 10, deltaPct: 41, inc: 1.00 },
      { cat: 'Fritti',             targetPct:  8, deltaPct: -3, inc: 0.50 },
      { cat: 'Soft Drink / Bibite',targetPct: 18, deltaPct:  1, inc: 0.50 },
      { cat: 'Birra alla Spina',   targetPct: 21, deltaPct: 25, inc: 0.50 },
      { cat: 'Aperitivi',          targetPct: 11, deltaPct: -2, inc: 0.50 },
    ],
    incTotalOverride: 549.16,
    incAppSellingOverride: 129.40,
  },
  marco: {
    id: 'marco', name: 'Marco', role: 'Sala', status: 'balanced',
    coperti: 2119, fatturato: 39202, mediaCoperto: 18.50,
    upselling: [
      { p: 'Focaccia',         qty: 150, prezzo: 5.50, mu: 2.60, inc: 1.50 },
      { p: 'Pasta Fresca',     qty:  69, prezzo: 9.00, mu: 4.20, inc: 1.00 },
      { p: 'Burrata',          qty:  25, prezzo: 8.00, mu: 4.10, inc: 0.50 },
      { p: 'Salsa Marinara',   qty:  18, prezzo: 2.50, mu: 1.20, inc: 0.50 },
      { p: 'Amari',            qty:  22, prezzo: 6.50, mu: 3.80, inc: 0.50 },
    ],
    appselling: [
      { cat: 'Antipasti',          targetPct: 12, deltaPct:  6, inc: 1.00 },
      { cat: 'Dessert',            targetPct: 10, deltaPct: 26, inc: 1.00 },
      { cat: 'Fritti',             targetPct:  8, deltaPct: 16, inc: 0.50 },
      { cat: 'Soft Drink / Bibite',targetPct: 18, deltaPct:  3, inc: 0.50 },
      { cat: 'Birra alla Spina',   targetPct: 21, deltaPct: 10, inc: 0.50 },
      { cat: 'Aperitivi',          targetPct: 11, deltaPct: -5, inc: 0.50 },
    ],
    incTotalOverride: 585.45,
    incAppSellingOverride: 78.93,
  },
};

// Derive aggregates per waiter
function derive(w) {
  const incCoperti = +(w.coperti * INC_COPERTI_RATE).toFixed(2);
  const upRows = w.upselling.map(r => ({
    ...r,
    fatturato: r.qty * r.prezzo,
    margine: r.qty * r.mu,
    incTot: r.qty * r.inc,
  }));
  const upTot = upRows.reduce((s, r) => s + r.incTot, 0);

  // App-selling rows: build target pezzi / venduto / delta / incentivo
  const apRows = w.appselling.map(r => {
    const targetPz = Math.round(w.coperti * r.targetPct / 100);
    const vendutoPz = Math.round(targetPz * (1 + r.deltaPct / 100));
    const deltaPz = vendutoPz - targetPz;
    const incPositivo = Math.max(deltaPz, 0) * r.inc;
    const incNegativo = Math.min(deltaPz, 0) * r.inc; // negative
    return {
      ...r,
      targetPz, vendutoPz, deltaPz,
      incCategoria: incPositivo + incNegativo, // can be negative for that single category in raw calc
      incPositivo, incNegativo,
    };
  });
  // App-selling netto = override (provided by spec) — never negative final
  const apNetto = Math.max(0, w.incAppSellingOverride);
  const incTotale = w.incTotalOverride;

  return {
    ...w,
    upRows, apRows,
    incCoperti,
    upTot: +upTot.toFixed(2),
    apNetto,
    incTotale,
    incPerCop: +(incTotale / w.coperti).toFixed(2),
    margineUp: +upRows.reduce((s, r) => s + r.margine, 0).toFixed(0),
  };
}

const TEAM_LIST = ['donald', 'nicolangelo', 'marco'].map(id => derive(TEAM[id]));

const INC_KPIS = {
  totIncentivi: 2040,
  copertiTeam: 7213,
  copertiLocale: 13838,
  incidenzaCop: 0.95,
  margineIncr: 10429,
  roi: 4.3,
};

const STATUS_INC = {
  top:      { label: 'Top performer', bg: '#E1ECDA', color: '#2F5A33', dot: '#3F6B4A' },
  volume:   { label: 'Più coperti',   bg: '#E2E8EB', color: '#3D6F7A', dot: '#3D6F7A' },
  balanced: { label: 'Equilibrato',   bg: '#FBF4E2', color: '#8A6818', dot: '#A07B2A' },
};

/* ═══════════════════ MAIN ═══════════════════ */
function Incentivi({ go }) {
  const [reparto, setReparto] = React.useState('Sala');
  const [vista, setVista] = React.useState('Team');
  const roiStr = INC_KPIS.roi.toFixed(1).replace('.', ',') + '×';

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-title">Piano Incentivi</h1>
          <div className="page-sub">Misura coperti serviti, up-selling, target categoria e sostenibilità economica degli incentivi.</div>
        </div>
        <div className="page-actions">
          <div className="period-picker">
            <span className="dot"/><span>Aprile 2026</span>
            <Icon name="chevron-down" size={12}/>
          </div>
          <button className="btn"><Icon name="download" size={14}/> Esporta</button>
        </div>
      </div>



      {/* Banner formula */}
      <div className="inc-formula-banner">
        <div className="inc-fb-block">
          <div className="inc-fb-label">Incentivo finale</div>
          <div className="inc-fb-formula">
            <span className="inc-fb-chip inc-fb-c1">Incentivo coperti</span>
            <span className="inc-fb-plus">+</span>
            <span className="inc-fb-chip inc-fb-c2">Up-selling libero</span>
            <span className="inc-fb-plus">+</span>
            <span className="inc-fb-chip inc-fb-c3">App-selling netto</span>
          </div>
        </div>
        <div className="inc-fb-note">Il totale non va mai sotto zero: l'app-selling netto è bloccato a 0 se le categorie sotto target compensano le sopra target.</div>
      </div>

      {/* KPI cards */}
      <div className="inc-kpi-row" style={{gridTemplateColumns:'repeat(6, 1fr)'}}>
        <IncKpi label="Incentivi maturati"     value={FMT_EUR(INC_KPIS.totIncentivi)}    sub="Totale riconosciuto al team"        tone="warn"/>
        <IncKpi label="Coperti team"           value={INC_KPIS.copertiTeam.toLocaleString('it-IT')}    sub="Donald + Nicolangelo + Marco" tone="info"/>
        <IncKpi label="Coperti locale"         value={INC_KPIS.copertiLocale.toLocaleString('it-IT')}  sub="Totale periodo, dato gestionale" tone="neutral"/>
        <IncKpi label="Incidenza / coperto"    value={FMT_EUR(INC_KPIS.incidenzaCop, 2)} sub="Incentivo medio per coperto"        tone="info"/>
        <IncKpi label="Margine incrementale"   value={FMT_EUR(INC_KPIS.margineIncr)}     sub="Da up-selling e target"             tone="good"/>
        <IncKpi label="ROI incentivi"          value={roiStr}                            sub="Margine per ogni € di premio"       tone="good" strong/>
      </div>

      {/* Ranking */}
      <div className="card" style={{marginTop: 16}}>
        <div className="card-head">
          <div>
            <div className="card-title">Classifica camerieri</div>
            <div className="card-sub">Incentivo totale come somma di coperti, up-selling libero e app-selling netto. Clicca un nome per il dettaglio.</div>
          </div>
          <span className="badge neutral" style={{fontSize: 11}}>Aprile 2026</span>
        </div>
        <table className="tbl">
          <thead>
            <tr>
              <th>Cameriere</th>
              <th className="right">Coperti</th>
              <th className="right">Fatturato</th>
              <th className="right">Media coperto</th>
              <th className="right">Inc. coperti</th>
              <th className="right">Up-selling</th>
              <th className="right">App-selling</th>
              <th className="right">Inc. totale</th>
              <th className="right">Inc. / cop.</th>
              <th>Stato</th>
              <th style={{width: 32}}></th>
            </tr>
          </thead>
          <tbody>
            {TEAM_LIST.map(w => (
              <tr key={w.id} className="row-link" onClick={() => go('incentivo-detail', { waiterId: w.id })}>
                <td>
                  <div className="row gap-8">
                    <Avatar initials={w.name[0]} size={28} color={STATUS_INC[w.status].dot}/>
                    <div>
                      <div style={{fontWeight: 600}}>{w.name}</div>
                      <div className="meta">{w.role}</div>
                    </div>
                  </div>
                </td>
                <td className="right mono">{w.coperti.toLocaleString('it-IT')}</td>
                <td className="right mono">{FMT_EUR(w.fatturato)}</td>
                <td className="right mono">{FMT_EUR(w.mediaCoperto, 2)}</td>
                <td className="right mono" style={{color:'#5C4A36'}}>{FMT_EUR(w.incCoperti, 2)}</td>
                <td className="right mono" style={{color:'#3F6B4A', fontWeight: 600}}>{FMT_EUR(w.upTot, 2)}</td>
                <td className="right mono" style={{color:'#3D6F7A'}}>{FMT_EUR(w.apNetto, 2)}</td>
                <td className="right mono" style={{fontWeight: 700}}>{FMT_EUR(w.incTotale, 2)}</td>
                <td className="right mono">{FMT_EUR(w.incPerCop, 2)}</td>
                <td><span className="inc-status-pill" style={{background: STATUS_INC[w.status].bg, color: STATUS_INC[w.status].color}}>
                  <span style={{width: 6, height: 6, borderRadius:'50%', background: STATUS_INC[w.status].dot, display:'inline-block', marginRight: 6}}/>
                  {STATUS_INC[w.status].label}
                </span></td>
                <td><Icon name="chevron-right" size={14} className="inc-row-chev"/></td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="inc-row-total">
              <td><strong>Totale team</strong></td>
              <td className="right mono"><strong>7.213</strong></td>
              <td className="right mono"><strong>{FMT_EUR(133366)}</strong></td>
              <td></td>
              <td className="right mono"><strong>577,04 €</strong></td>
              <td className="right mono" style={{color:'#3F6B4A'}}><strong>1.188,50 €</strong></td>
              <td className="right mono" style={{color:'#3D6F7A'}}><strong>274,44 €</strong></td>
              <td className="right mono"><strong>2.039,98 €</strong></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Simulatore +1 */}
      <div className="card" style={{marginTop: 16}}>
        <div className="card-head">
          <div>
            <div className="card-title">Simulatore "+1 proposta al tavolo"</div>
            <div className="card-sub">E se proponessi 1 prodotto in più per tavolo?</div>
          </div>
          <span className="badge updated">Mensile / per venditore</span>
        </div>
        <div className="inc-sim-grid">
          <SimCard title="+1 Focaccia"     incPerVend={150} fatturato={2475} margine={1170} incPagato={450} residuo={720} mediaCop="+0,18 €" color="#A07B2A"/>
          <SimCard title="+1 Pasta Fresca" incPerVend={100} fatturato={2700} margine={1260} incPagato={300} residuo={960} mediaCop="+0,28 €" color="#3F6B4A"/>
          <SimCard title="+1 Dessert"      incPerVend={100} fatturato={1800} margine={1044} incPagato={300} residuo={744} mediaCop="+0,12 €" color="#3D6F7A"/>
          <div className="inc-sim-total">
            <div className="inc-sim-total-label">Potenziale combinato</div>
            <div className="inc-sim-total-value mono">+350 €</div>
            <div className="inc-sim-total-sub">al mese per venditore</div>
            <div className="inc-sim-divider"/>
            <div className="inc-sim-azienda">
              <div className="inc-sim-azienda-row"><span>Fatturato extra</span><strong className="mono">{FMT_EUR(6975)}</strong></div>
              <div className="inc-sim-azienda-row"><span>Margine extra</span><strong className="mono" style={{color:'#3F6B4A'}}>{FMT_EUR(3474)}</strong></div>
              <div className="inc-sim-azienda-row"><span>Incentivo pagato</span><strong className="mono" style={{color:'#8A6818'}}>{FMT_EUR(1050)}</strong></div>
              <div className="inc-sim-azienda-row"><span>Margine residuo</span><strong className="mono" style={{color:'#3F6B4A'}}>{FMT_EUR(2424)}</strong></div>
              <div className="inc-sim-azienda-row"><span>Δ media coperto</span><strong className="mono">+0,58 €</strong></div>
            </div>
          </div>
        </div>
      </div>

      {/* Restaurant Quest box */}
      <div className="inc-quest-box">
        <div className="inc-quest-icon"><Icon name="sparkles" size={16}/></div>
        <div>
          <div className="inc-quest-title">Evoluzione futura: Restaurant Quest</div>
          <div className="inc-quest-text">Gamification, XP, badge, missioni e leaderboard per il personale saranno un modulo successivo.</div>
        </div>
        <span className="badge neutral">Roadmap</span>
      </div>
    </>
  );
}

function SimCard({ title, incPerVend, fatturato, margine, incPagato, residuo, mediaCop, color }) {
  return (
    <div className="inc-sim-card" style={{borderTop: `3px solid ${color}`}}>
      <div className="inc-sim-card-title">{title}</div>
      <div className="inc-sim-card-value mono" style={{color}}>+{incPerVend} €</div>
      <div className="inc-sim-card-sub">al mese per venditore</div>
    </div>
  );
}

/* ═══════════════════ DETAIL ═══════════════════ */
function IncentivoDetail({ go, params }) {
  const id = (params && params.waiterId) || 'donald';
  const w = TEAM_LIST.find(x => x.id === id) || TEAM_LIST[0];
  const s = STATUS_INC[w.status];

  return (
    <>
      <div className="page-head" style={{alignItems:'flex-start'}}>
        <div>
          <div className="row gap-8" style={{color:'var(--muted)', fontSize:13, marginBottom:6}}>
            <span style={{cursor:'pointer'}} onClick={() => go('incentivi')}>Piano Incentivi</span>
            <Icon name="chevron-right" size={12}/>
            <span style={{color:'var(--ink)'}}>{w.name}</span>
          </div>
          <h1 className="page-title">Dettaglio cameriere · {w.name}</h1>
          <div className="page-sub">Incentivo finale come somma di coperti, up-selling libero e app-selling netto.</div>
        </div>
        <div className="page-actions">
          <button className="inc-detail-back" onClick={() => go('incentivi')}>
            <Icon name="arrow-right" size={13} style={{transform: 'rotate(180deg)'}}/> Torna alla classifica
          </button>
        </div>
      </div>

      <div className="inc-detail-header">
        <Avatar initials={w.name[0]} size={56} color={s.dot}/>
        <div className="inc-detail-header-info">
          <div className="inc-detail-header-name">{w.name}</div>
          <div className="inc-detail-header-meta">
            <span>{w.role}</span><span className="pip"/>
            <span>Aprile 2026</span><span className="pip"/>
            <span className="inc-status-pill" style={{background: s.bg, color: s.color}}>
              <span style={{width: 6, height: 6, borderRadius:'50%', background: s.dot, display:'inline-block', marginRight: 6}}/>
              {s.label}
            </span>
          </div>
        </div>
      </div>

      {/* KPI */}
      <div className="inc-kpi-row" style={{gridTemplateColumns:'repeat(5, 1fr)'}}>
        <IncKpi label="Coperti serviti"    value={w.coperti.toLocaleString('it-IT')}      sub="Aprile 2026" tone="neutral"/>
        <IncKpi label="Fatturato generato" value={FMT_EUR(w.fatturato)} sub={`Media coperto ${FMT_EUR(w.mediaCoperto, 2)}`} tone="info"/>
        <IncKpi label="Incentivo totale"   value={FMT_EUR(w.incTotale, 2)}  sub="Somma 3 componenti"           tone="warn" strong/>
        <IncKpi label="Margine generato"   value={FMT_EUR(w.margineUp)} sub="Da up-selling"                tone="good"/>
        <IncKpi label="Incidenza / coperto" value={FMT_EUR(w.incPerCop, 2)} sub="Incentivo medio per coperto" tone="info"/>
      </div>

      {/* Componenti incentivo */}
      <div className="inc-comp-grid">
        <CompCard color="#A07B2A" label="Incentivo coperti" value={FMT_EUR(w.incCoperti, 2)}
          formula={`${w.coperti.toLocaleString('it-IT')} × 0,08 €`}
          note="Riconoscimento automatico legato al volume di servizio gestito."/>
        <CompCard color="#3F6B4A" label="Up-selling libero" value={FMT_EUR(w.upTot, 2)}
          formula={`${w.upRows.length} prodotti · ${w.upRows.reduce((s,r)=>s+r.qty,0)} pezzi venduti`}
          note="Incentivo per ogni unità venduta. Nessun target percentuale."/>
        <CompCard color="#3D6F7A" label="App-selling netto" value={FMT_EUR(w.apNetto, 2)}
          formula={`${w.apRows.filter(r=>r.deltaPz>0).length} sopra target · ${w.apRows.filter(r=>r.deltaPz<0).length} sotto`}
          note="Bonus categorie sopra target meno scostamenti negativi. Mai sotto zero."/>
      </div>

      {/* Up-selling table */}
      <div className="card" style={{marginTop: 16}}>
        <div className="card-head">
          <div>
            <div className="card-title">Up-selling libero</div>
            <div className="card-sub">Ogni unità venduta genera incentivo. Nessun target percentuale.</div>
          </div>
          <span className="badge ok">{FMT_EUR(w.upTot, 2)} maturati</span>
        </div>
        <table className="tbl inc-cat-tbl">
          <thead>
            <tr>
              <th>Prodotto</th>
              <th className="right">Quantità</th>
              <th className="right">Prezzo medio</th>
              <th className="right">Fatturato</th>
              <th className="right">Margine unit.</th>
              <th className="right">Margine generato</th>
              <th className="right">Inc. unit.</th>
              <th className="right">Inc. totale</th>
            </tr>
          </thead>
          <tbody>
            {w.upRows.map(r => (
              <tr key={r.p}>
                <td><strong>{r.p}</strong></td>
                <td className="right mono">{r.qty}</td>
                <td className="right mono">{FMT_EUR(r.prezzo, 2)}</td>
                <td className="right mono">{FMT_EUR(r.fatturato)}</td>
                <td className="right mono">{FMT_EUR(r.mu, 2)}</td>
                <td className="right mono" style={{color:'#3F6B4A', fontWeight: 600}}>{FMT_EUR(r.margine)}</td>
                <td className="right mono muted">{FMT_EUR(r.inc, 2)}</td>
                <td className="right mono" style={{fontWeight: 700}}>{FMT_EUR(r.incTot, 2)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="inc-row-total">
              <td colSpan="5"><strong>Totale up-selling</strong></td>
              <td className="right mono"><strong>{FMT_EUR(w.upRows.reduce((s,r)=>s+r.margine,0))}</strong></td>
              <td></td>
              <td className="right mono"><strong>{FMT_EUR(w.upTot, 2)}</strong></td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* App-selling table */}
      <div className="card" style={{marginTop: 16}}>
        <div className="card-head">
          <div>
            <div className="card-title">App-selling a target</div>
            <div className="card-sub">Performance categoria vs target percentuale sui coperti.</div>
          </div>
          <div className="row gap-8">
            <span className="badge ok">{w.apRows.filter(r=>r.deltaPz>0).length} sopra target</span>
            <span className="badge pending">{w.apRows.filter(r=>r.deltaPz<0).length} sotto target</span>
          </div>
        </div>
        <table className="tbl inc-cat-tbl">
          <thead>
            <tr>
              <th>Categoria</th>
              <th className="right">Target %</th>
              <th className="right">Target pz</th>
              <th className="right">Venduto</th>
              <th className="right">Delta %</th>
              <th className="right">Delta pz</th>
              <th className="right">Inc. unit.</th>
              <th className="right">Inc. categoria</th>
              <th>Stato</th>
            </tr>
          </thead>
          <tbody>
            {w.apRows.map(r => {
              const over = r.deltaPz > 0;
              return (
                <tr key={r.cat} className={over ? '' : 'cat-row-off'}>
                  <td><strong>{r.cat}</strong></td>
                  <td className="right mono">{r.targetPct}%</td>
                  <td className="right mono">{r.targetPz}</td>
                  <td className="right mono" style={{fontWeight: 500}}>{r.vendutoPz}</td>
                  <td className="right mono" style={{color: over ? '#3F6B4A' : '#8A6818', fontWeight: 600}}>
                    {r.deltaPct > 0 ? '+' : ''}{r.deltaPct}%
                  </td>
                  <td className="right mono" style={{color: over ? '#3F6B4A' : '#8A6818', fontWeight: 500}}>
                    {r.deltaPz > 0 ? '+' : ''}{r.deltaPz}
                  </td>
                  <td className="right mono muted">{FMT_EUR(r.inc, 2)}</td>
                  <td className="right mono" style={{color: over ? 'var(--ink)' : '#8A6818', fontWeight: 600}}>
                    {over ? FMT_EUR(r.incCategoria, 2) : FMT_EUR(r.incCategoria, 2)}
                  </td>
                  <td>{over ? <CatPill kind="ok"/> : <CatPill kind="under"/>}</td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="inc-row-total">
              <td colSpan="7"><strong>Totale app-selling netto</strong></td>
              <td className="right mono" style={{color:'#3D6F7A'}}><strong>{FMT_EUR(w.apNetto, 2)}</strong></td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Recap */}
      <div className="card" style={{marginTop: 16, padding: 20}}>
        <div className="inc-recap-head">Riepilogo incentivo finale</div>
        <div className="inc-recap-row">
          <span className="inc-fb-chip inc-fb-c1">Incentivo coperti</span>
          <span className="mono">{FMT_EUR(w.incCoperti, 2)}</span>
        </div>
        <div className="inc-recap-row">
          <span className="inc-fb-chip inc-fb-c2">Up-selling libero</span>
          <span className="mono">{FMT_EUR(w.upTot, 2)}</span>
        </div>
        <div className="inc-recap-row">
          <span className="inc-fb-chip inc-fb-c3">App-selling netto</span>
          <span className="mono">{FMT_EUR(w.apNetto, 2)}</span>
        </div>
        <div className="inc-recap-total">
          <span>Incentivo totale</span>
          <span className="mono">{FMT_EUR(w.incTotale, 2)}</span>
        </div>
      </div>
    </>
  );
}

function CompCard({ color, label, value, formula, note }) {
  return (
    <div className="inc-comp-card" style={{borderTop: `3px solid ${color}`}}>
      <div className="inc-comp-label" style={{color}}>{label}</div>
      <div className="inc-comp-value mono">{value}</div>
      <div className="inc-comp-formula mono">{formula}</div>
      <div className="inc-comp-note">{note}</div>
    </div>
  );
}

/* ════════════════ helpers ════════════════ */
function FilterChip({ label, value, options, onChange }) {
  const [open, setOpen] = React.useState(false);
  const editable = options && onChange;
  return (
    <div className="inc-filter">
      <span className="inc-filter-label">{label}</span>
      {editable ? (
        <div style={{position: 'relative'}}>
          <button className="inc-filter-value" onClick={() => setOpen(o => !o)}>
            {value} <Icon name="chevron-down" size={11}/>
          </button>
          {open && (
            <>
              <div style={{position:'fixed', inset:0, zIndex:5}} onClick={() => setOpen(false)}/>
              <div className="inc-filter-menu">
                {options.map(o => (
                  <button key={o} className={`inc-filter-opt ${o===value?'active':''}`}
                          onClick={() => { onChange(o); setOpen(false); }}>{o}</button>
                ))}
              </div>
            </>
          )}
        </div>
      ) : (
        <span className="inc-filter-value inc-filter-value-static">{value}</span>
      )}
    </div>
  );
}

function IncKpi({ label, value, sub, tone, strong }) {
  const bar = tone === 'good' ? '#2F7D4E' : tone === 'warn' ? '#C9A23F' : tone === 'info' ? '#5F7480' : tone === 'mc' ? '#A17328' : '#92938B';
  let num = value, unit = null;
  if (typeof value === 'string') {
    const m = value.match(/^(.*?)\s*(€(?:\/[a-zA-Zà-ÿ]+)?|cop\/g|%)$/);
    if (m) { num = m[1]; unit = m[2]; }
  }
  return (
    <div className={`inc-kpi ${strong ? 'inc-kpi-strong' : ''}`} style={{borderTop: `3px solid ${bar}`}}>
      <div className="inc-kpi-label">{label}</div>
      <div className="inc-kpi-value mono">{num}{unit && <span className="inc-kpi-unit">{unit}</span>}</div>
      <div className="inc-kpi-sub">{sub}</div>
    </div>
  );
}

function CatPill({ kind }) {
  if (kind === 'ok') return <span className="inc-cat-pill inc-cat-pill-ok"><span className="dot"/> Sopra target</span>;
  return <span className="inc-cat-pill inc-cat-pill-none"><span className="dot"/> Area da migliorare</span>;
}

window.Incentivi = Incentivi;
window.IncentivoDetail = IncentivoDetail;
