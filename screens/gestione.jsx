// Gestione Finanziaria — cockpit decisionale centrato sul MARGINE DI CONTRIBUZIONE
const GF_INIT_COSTI = [
  // Costi strutturali (il personale arriva dinamicamente dalla tab "Personale e ore")
  { id: 'c2', group: 'strutturali', cat: 'Utenze',                voce: 'Luce, gas, acqua, internet',    annuo:  45600, stato: 'ok',        note: 'In linea con benchmark settore' },
  { id: 'c3', group: 'strutturali', cat: 'Affitti',               voce: 'Locazione + spese condominiali',annuo:  38000, stato: 'ok',        note: 'Contratto pluriennale' },
  { id: 'c4', group: 'strutturali', cat: 'Marketing',             voce: 'Pubblicità, social, eventi',    annuo:  25000, stato: 'attention', note: 'Da rivedere mix canali' },
  { id: 'c5', group: 'strutturali', cat: 'Servizi professionali', voce: 'Commercialista, consulenti',    annuo:  13736, stato: 'ok',        note: '' },
  { id: 'c6', group: 'strutturali', cat: 'Sistemi e sicurezza',   voce: 'POS, antifurto, software',      annuo:   9894, stato: 'ok',        note: '' },
];

// Brand palette accents
const C_MC   = '#A17328'; // bronze gold — margine contribuzione
const C_EBIT = '#2F7D4E'; // success — EBITDA
const C_PERS = '#5F7480'; // slate — personale
const C_STR  = '#92938B'; // muted — strutturali
const C_FOOD = '#C9A23F'; // light gold — food/bev
const C_CRIT = '#B14A3B';

function Gestione({ go }) {
  const [tab, setTab] = React.useState('overview');
  const [scenario, setScenario] = React.useState('Base');
  const [periodo, setPeriodo] = React.useState('Annuale');
  const [vista, setVista] = React.useState('Previsione');
  const [costi, setCosti] = React.useState(GF_INIT_COSTI);
  const [addOpen, setAddOpen] = React.useState(false);
  // Personnel state lifted here. Il costo personale nasce bottom-up dai TURNI
  // (dipendenti → orari → turni) e alimenta l'analisi finanziaria come dato fisso.
  const [staff, setStaff] = React.useState(MOCK.staff.map(e => ({ ...e })));
  const [openingRanges, setOpeningRanges] = React.useState(MOCK.openingRanges.map(r => ({ ...r })));
  const [shifts, setShifts] = React.useState(MOCK.proposedShifts.map(s => ({ ...s })));
  const openingDays = MOCK.openingDays; // 365 · 7/7
  // Seed economici derivati da food + beverage reali
  const _foodRev  = MOCK.kpis.fatturato.value;
  const _foodCogs = window.calcWeightedFoodCostPercent(MOCK.dishes) / 100;
  const _bevRev   = (MOCK.beverages || []).reduce((s, b) => s + b.price   * b.sold, 0);
  const _bevCost  = (MOCK.beverages || []).reduce((s, b) => s + b.costNow * b.sold, 0);
  const _totRev   = _foodRev + _bevRev;
  const _cogsPct  = Math.round((_foodRev * _foodCogs + _bevCost) / _totRev * 100);
  const _ticketLordo = Math.round(_totRev / MOCK.kpis.coperti.value * 1.1 * 100) / 100;
  // Editable economic drivers — seeded from food + beverage. Coperti obiettivo is an OUTPUT.
  const [drivers, setDrivers] = React.useState({
    ticketLordo: _ticketLordo, iva: 10,
    foodPct: _cogsPct,           // COGS combinata food+beverage
    giorni: MOCK.openingDays,    // 365 · 7/7
    persTarget: 32, targetEbitda: 30,
  });

  // Costo del personale — BOTTOM-UP dai turni (dipendenti × ore × giorni × €/h).
  // È un dato fisso del business plan: NON dipende dalla % target.
  const pers = window.calcPersonnelCostFromShifts(shifts, staff, openingDays);
  const persYear = Math.round(pers.anno);

  // Costi strutturali (base fissa) + personale fisso = costi da coprire.
  const strutturali = costi.reduce((s, c) => s + c.annuo, 0);

  // Modello finanziario con personale FISSO. La % target guida solo i coperti obiettivo.
  const M = window.calcFinancialModelFixedPersonnel(drivers, strutturali, persYear);
  const persBudget = persYear;
  const totAnnuo = Math.round(M.costiDaCoprire);
  const totMensile = Math.round(totAnnuo / 12);
  const totGiornaliero = Math.round(totAnnuo / drivers.giorni);

  const cpDay  = M.beDay;
  const cpYear = Math.round(M.beDay * drivers.giorni);
  const cpMonth = Math.round(cpYear / 12);

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-title">Gestione Finanziaria</h1>
          <div className="page-sub">Quanto margine lascia ogni coperto, quanti coperti servono per coprire i costi e quanto margine operativo resta sopra il break-even.</div>
        </div>
        <div className="page-actions">
          <button className="btn"><Icon name="download" size={14}/> Esporta</button>
          <button className="btn primary"><Icon name="check" size={13}/> Salva scenario</button>
        </div>
      </div>


      <div className="gf-tabs">
        <button className={`gf-tab ${tab==='overview'?'active':''}`}   onClick={() => setTab('overview')}>Overview finanziaria</button>
        <button className={`gf-tab ${tab==='personale'?'active':''}`}  onClick={() => setTab('personale')}>Personale e ore</button>
      </div>

      {tab === 'overview' && (
        <GfOverview
          model={M} drivers={drivers} setDrivers={setDrivers}
          costi={costi} setCosti={setCosti}
          totAnnuo={totAnnuo} totMensile={totMensile} totGiornaliero={totGiornaliero}
          persBudget={persBudget} strutturali={strutturali}
          cpDay={cpDay} cpMonth={cpMonth} cpYear={cpYear}
          vista={vista} onAdd={() => setAddOpen(true)}
          onGoPersonale={() => setTab('personale')}
        />
      )}
      {tab === 'personale' && <GfPersonale
        drivers={drivers} model={M} pers={pers}
        staff={staff} setStaff={setStaff}
        openingRanges={openingRanges} setOpeningRanges={setOpeningRanges}
        shifts={shifts} setShifts={setShifts}
        openingDays={openingDays} onGoOverview={() => setTab('overview')}/>}

      {addOpen && <GfAddCostModal onClose={() => setAddOpen(false)} totAnnuo={totAnnuo} cpDay={cpDay} mcUnit={M.mcUnit}
        onAdd={(item) => { setCosti(arr => [...arr, item]); setAddOpen(false); }}/>}
    </>
  );
}

function GfOverview({ model, drivers, setDrivers, costi, setCosti, totAnnuo, totMensile, totGiornaliero, persBudget, strutturali, cpDay, cpMonth, cpYear, vista, onAdd, onGoPersonale }) {
  const M = model;
  const obj = M.copertiObiettivo;
  const delta = obj - M.beDay;
  const sicurezza = M.beDay ? (delta / M.beDay) * 100 : 0;
  const mcTotale = M.mcTotale;
  const strutRows = costi;
  const weightedFC = window.calcWeightedFoodCostPercent(MOCK.dishes);
  // Vista coperti: giorno / mese / anno (per le due card break-even e obiettivo)
  const [coverUnit, setCoverUnit] = React.useState('g');
  const covFmt = (perDay) => {
    if (coverUnit === 'm') return { v: FMT_NUM(Math.round(perDay * drivers.giorni / 12)), u: 'cop/mese' };
    if (coverUnit === 'a') return { v: FMT_NUM(perDay * drivers.giorni), u: 'cop/anno' };
    return { v: perDay, u: 'cop/g' };
  };
  const covBE = covFmt(M.beDay);
  const covOBJ = covFmt(obj);

  const renderRow = (c) => {
    const incidenza = (c.annuo / totAnnuo) * 100;
    return (
      <tr key={c.id}>
        <td><strong>{c.cat}</strong></td>
        <td className="muted">{c.voce}</td>
        <td className="right mono">{FMT_EUR(Math.round(c.annuo/12))}</td>
        <td className="right mono" style={{fontWeight: 600}}>{FMT_EUR(c.annuo)}</td>
        <td className="right mono">
          <div style={{display:'inline-flex', alignItems:'center', gap: 8}}>
            <div style={{width: 60, height: 5, background: 'var(--border-soft)', borderRadius: 999, overflow:'hidden'}}>
              <div style={{width: (incidenza/66)*100 + '%', height:'100%', background: c.group==='personale'?C_PERS:C_MC}}/>
            </div>
            {incidenza.toFixed(1).replace('.', ',')}%
          </div>
        </td>
        <td><StatusPillGf status={c.stato}/></td>
        <td className="muted" style={{fontSize: 12}}>{c.note || '—'}</td>
        <td>
          <div style={{display:'flex', gap: 4, justifyContent:'center'}}>
            <button className="gf-icon-btn" title="Modifica"><Icon name="edit" size={12}/></button>
            <button className="gf-icon-btn gf-icon-btn-danger" title="Elimina"
                    onClick={() => setCosti(arr => arr.filter(x => x.id !== c.id))}>
              <Icon name="x" size={12}/>
            </button>
          </div>
        </td>
      </tr>
    );
  };

  return (
    <>
      {/* KPI principali — MC-centric */}
      <div className="inc-kpi-row" style={{gridTemplateColumns:'repeat(6, 1fr)'}}>
        <IncKpi label={<>Fatturato netto annuo <GfTip text="Proiezione: coperti obiettivo × giorni apertura × ticket netto medio. È il fatturato necessario per centrare i target del modello."/></>}
          value={FMT_EUR(Math.round(M.fatturatoNetto))} sub={`${FMT_EUR(Math.round(M.fatturatoNetto/12))}/mese`} tone="info" strong/>
        <IncKpi label={<>Margine contribuzione totale annuo <GfTip text="Fatturato netto del venduto meno il costo food/beverage del venduto. È il margine che resta per coprire personale e costi strutturali."/></>}
          value={FMT_EUR(Math.round(mcTotale))} sub="Dopo food/beverage ponderato" tone="mc" strong/>
        <IncKpi label={<>MC unitario per coperto <GfTip text="Indica quanto margine resta da ogni coperto dopo il costo food/beverage. Si calcola come ticket netto medio meno food/beverage medio per coperto."/></>}
          value={FMT_EUR(M.mcUnit, 2)} sub="Ticket netto − food/beverage" tone="mc"/>
        <IncKpi label={<>Coperti break-even <GfTip text="Numero minimo di coperti necessari per coprire i costi da coprire. Sotto questa soglia il locale perde marginalità operativa."/></>}
          value={`${M.beDay} cop/g`} sub="Costi da coprire ÷ MC unitario" tone="warn"/>
        <IncKpi label={<>Coperti obiettivo <GfTip text="Coperti necessari perché il personale fisso pesi la % target sul fatturato netto (floor = break-even). Sale se abbassi la % personale, scende se la alzi."/></>}
          value={`${obj} cop/g`} sub={`Vincolo: ${M.binding}`} tone="info"/>
        <IncKpi label={<>EBITDA previsto <GfTip text="Margine operativo prima di imposte, interessi, ammortamenti e svalutazioni. In questa vista misura la sostenibilità economica del locale."/></>}
          value={FMT_EUR(Math.round(M.ebitda))} sub={`${M.ebitdaPct.toFixed(1).replace('.', ',')}% del fatturato`} tone="good" strong/>
      </div>

      {/* COSTI DA COPRIRE + ASSUNZIONI (driver editabili) */}
      <div style={{display:'grid', gridTemplateColumns:'minmax(0,1fr) 320px', gap: 16, marginTop: 16}}>
        <div className="card">
          <div className="card-head">
            <div>
              <div className="card-title">Costi da coprire <GfTip text="Personale (calcolato dai turni) + costi strutturali: è la massa di costi che il margine di contribuzione deve coprire. Il personale è un dato fisso che arriva dalla tab «Personale e ore»."/></div>
            </div>
            <button className="btn primary sm" onClick={onAdd}><Icon name="plus" size={13}/> Aggiungi voce</button>
          </div>
          <table className="tbl inc-cat-tbl">
            <thead>
              <tr>
                <th>Categoria</th>
                <th>Voce</th>
                <th className="right">Mensile</th>
                <th className="right">Annuale</th>
                <th className="right">Incidenza %</th>
                <th>Stato</th>
                <th>Note</th>
                <th style={{width: 132, textAlign:'center'}}>Origine</th>
              </tr>
            </thead>
            <tbody>
              <tr className="gf-group-row"><td colSpan="8"><span className="gf-group-dot" style={{background:C_PERS}}/> Personale (da turni e orari)</td></tr>
              <tr>
                <td><strong>Personale</strong> <GfTip text="Costo fisso da business plan: somma reale dei turni (ore × giorni × costo orario di ruolo). Si modifica solo dalla tab «Personale e ore», non dalla % target."/></td>
                <td className="muted">Costo reale dei turni · dato fisso</td>
                <td className="right mono">{FMT_EUR(Math.round(persBudget/12))}</td>
                <td className="right mono" style={{fontWeight: 600}}>{FMT_EUR(persBudget)}</td>
                <td className="right mono">
                  <div style={{display:'inline-flex', alignItems:'center', gap: 8}}>
                    <div style={{width: 60, height: 5, background: 'var(--border-soft)', borderRadius: 999, overflow:'hidden'}}>
                      <div style={{width: ((persBudget/totAnnuo*100)/66)*100 + '%', height:'100%', background: C_PERS}}/>
                    </div>
                    {(persBudget/totAnnuo*100).toFixed(1).replace('.', ',')}%
                  </div>
                </td>
                <td><StatusPillGf status="ok"/></td>
                <td className="muted" style={{fontSize: 12}}>Fisso · business plan</td>
                <td style={{textAlign:'center'}}><span className="gf-src-badge" onClick={onGoPersonale}>Personale e ore <Icon name="arrow-right" size={10}/></span></td>
              </tr>
              <tr className="gf-group-row"><td colSpan="8"><span className="gf-group-dot" style={{background:C_MC}}/> Costi strutturali</td></tr>
              {strutRows.map(renderRow)}
            </tbody>
            <tfoot>
              <tr className="inc-row-total">
                <td colSpan="2"><strong>Totale costi da coprire</strong></td>
                <td className="right mono"><strong>{FMT_EUR(totMensile)}</strong></td>
                <td className="right mono"><strong>{FMT_EUR(totAnnuo)}</strong></td>
                <td className="right mono"><strong>100,0%</strong></td>
                <td></td><td></td><td></td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* ASSUNZIONI DEL MODELLO — pannello driver editabili */}
        <GfAssunzioniPanel drivers={drivers} setDrivers={setDrivers} model={M}/>
      </div>

      {/* DAL COPERTO ALL'EBITDA — blocco unico */}
      <div className="card" style={{marginTop: 16}}>
        <div className="card-head">
          <div>
            <div className="card-title">Dal coperto all'EBITDA</div>
            <div className="card-sub">MC unitario · coperti necessari · composizione del margine operativo</div>
          </div>
        </div>
        <div style={{padding: 20, display:'flex', flexDirection:'column', gap: 24}}>

          {/* 1 · Costruzione MC unitario */}
          <div className="gf-mc-build">
            <span className="gf-mc-chip">{FMT_EUR(M.ticketLordo, 2)}<em>ticket lordo</em></span>
            <span className="gf-mc-op">→</span>
            <span className="gf-mc-chip">{FMT_EUR(M.ticketNetto, 2)}<em>ticket netto (IVA {M.iva}%)</em></span>
            <span className="gf-mc-op">−</span>
            <span className="gf-mc-chip">{FMT_EUR(M.foodMedio, 2)}<em>food/bev ponderato</em></span>
            <span className="gf-mc-op">=</span>
            <span className="gf-mc-chip gf-mc-chip-result">{FMT_EUR(M.mcUnit, 2)}<em>MC unitario</em></span>
          </div>

          {/* 2 · Coperti: break-even / obiettivo / sicurezza — con vista giorno/mese/anno */}
          <div>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8}}>
              <span style={{fontSize:12.5, fontWeight:600, color:'var(--muted)'}}>Coperti necessari</span>
              <div className="gf-pill-group">
                {[['g','Giorno'],['m','Mese'],['a','Anno']].map(([k, l]) => (
                  <button key={k} className={`gf-pill ${coverUnit===k?'active':''}`} onClick={() => setCoverUnit(k)}>{l}</button>
                ))}
              </div>
            </div>
            <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12}}>
              <div style={{padding:'14px 16px', border:'1px solid var(--border)', borderRadius:10, background:'var(--surface)'}}>
                <div style={{fontSize:11, textTransform:'uppercase', letterSpacing:'.04em', color:'var(--muted)'}}>Coperti break-even</div>
                <div className="mono" style={{fontSize:26, fontWeight:600, color:C_MC, lineHeight:1.15}}>{covBE.v} <span style={{fontSize:13, color:'var(--muted)'}}>{covBE.u}</span></div>
                <div style={{fontSize:11.5, color:'var(--muted)'}}>punto di pareggio · costi reali fissi</div>
              </div>
              <div style={{padding:'14px 16px', border:`1px solid ${C_EBIT}55`, borderRadius:10, background:C_EBIT+'0E'}}>
                <div style={{fontSize:11, textTransform:'uppercase', letterSpacing:'.04em', color:'var(--muted)'}}>Coperti obiettivo</div>
                <div className="mono" style={{fontSize:26, fontWeight:600, color:C_EBIT, lineHeight:1.15}}>{covOBJ.v} <span style={{fontSize:13, color:'var(--muted)'}}>{covOBJ.u}</span></div>
                <div style={{fontSize:11.5, color:'var(--muted)'}}>vincolo {M.binding} · +{delta} cop/g vs break-even</div>
              </div>
              <div style={{padding:'14px 16px', border:'1px solid var(--border)', borderRadius:10, background:'var(--surface)'}}>
                <div style={{fontSize:11, textTransform:'uppercase', letterSpacing:'.04em', color:'var(--muted)'}}>Margine di sicurezza</div>
                <div className="mono" style={{fontSize:26, fontWeight:600, color:C_EBIT, lineHeight:1.15}}>+{sicurezza.toFixed(1).replace('.', ',')}%</div>
                <div style={{fontSize:11.5, color:'var(--muted)'}}>coperti obiettivo sopra il pareggio</div>
              </div>
            </div>
          </div>

          {/* 3 · Barra break-even */}
          {(() => {
            const scale = Math.max(120, Math.ceil(obj * 1.25 / 10) * 10);
            return (
              <div className="gf-be-zones">
                <div className="gf-be-zone gf-be-zone-loss" style={{width: (M.beDay/scale)*100 + '%'}}><span>Sotto break-even</span></div>
                <div className="gf-be-zone gf-be-zone-margin" style={{width: ((scale-M.beDay)/scale)*100 + '%'}}><span>Zona di margine operativo</span></div>
                <div className="gf-be-marker" style={{left: (M.beDay/scale)*100 + '%'}}><div className="gf-be-marker-dot" style={{background:C_MC}}/><div className="gf-be-marker-label" style={{color:C_MC}}>{M.beDay} · pareggio</div></div>
                <div className="gf-be-marker" style={{left: (obj/scale)*100 + '%'}}><div className="gf-be-marker-dot" style={{background:C_EBIT}}/><div className="gf-be-marker-label" style={{color:C_EBIT}}>{obj} · obiettivo</div></div>
              </div>
            );
          })()}

          {/* 4 · Composizione annua del fatturato netto */}
          {(() => {
            const fat = M.fatturatoNetto;
            const pFood = M.foodAnnuo/fat*100, pPers = persBudget/fat*100, pStr = strutturali/fat*100, pEbit = M.ebitda/fat*100;
            return (
              <div>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom:10}}>
                  <span style={{fontSize:13, fontWeight:600}}>Composizione del fatturato netto annuo</span>
                  <span className="mono" style={{fontSize:12.5, color:'var(--muted)'}}>MC {FMT_EUR(Math.round(mcTotale))} · EBITDA {FMT_EUR(Math.round(M.ebitda))}</span>
                </div>
                <div className="gf-bar-stack">
                  <div style={{width: pFood+'%', background:C_FOOD}}><span>{pFood.toFixed(0)}% · Food/beverage</span><strong>{FMT_EUR(Math.round(M.foodAnnuo))}</strong></div>
                  <div style={{width: pPers+'%', background:C_PERS}}><span>{pPers.toFixed(0)}% · Personale</span><strong>{FMT_EUR(persBudget)}</strong></div>
                  <div style={{width: pStr+'%', background:C_STR}}><span>{pStr.toFixed(0)}% · Strutturali</span><strong>{FMT_EUR(strutturali)}</strong></div>
                  <div style={{width: pEbit+'%', background:C_EBIT}}><span>{pEbit.toFixed(0)}% · EBITDA</span><strong>{FMT_EUR(Math.round(M.ebitda))}</strong></div>
                </div>
                <div className="gf-bridge-flow" style={{marginTop:12}}>
                  <span>Fatturato netto <strong className="mono">{FMT_EUR(Math.round(fat))}</strong></span>
                  <span className="gf-bridge-op">− food/beverage</span>
                  <span className="gf-bridge-eq" style={{color:C_MC}}>= MC {FMT_EUR(Math.round(mcTotale))}</span>
                  <span className="gf-bridge-op">− personale − strutturali</span>
                  <span className="gf-bridge-eq" style={{color:C_EBIT}}>= EBITDA {FMT_EUR(Math.round(M.ebitda))}</span>
                </div>
              </div>
            );
          })()}

        </div>
      </div>

      {/* SCENARI */}
      <div className="card" style={{marginTop: 16}}>
        <div className="card-head">
          <div>
            <div className="card-title">Scenari <GfTip text="Confronta quanto cambia il risultato mantenendo uguali coperti, ticket e giorni apertura, ma modificando il costo food/beverage."/></div>
            <div className="card-sub">Impatto del margine unitario a parità di coperti</div>
          </div>
        </div>
        <div style={{padding: 20}}>
          {(() => {
            const common = { copDay: M.copertiObiettivo, giorni: drivers.giorni, ticketNetto: M.ticketNetto, costsToCover: M.costiDaCoprire };
            const mk = (fp) => window.calcMarginScenario(common, fp);
            const base = mk(drivers.foodPct);
            const scenarios = [
              { name:'Costi alti',        badge:'Margine compresso', color:C_CRIT,                 ...mk(Math.min(45, drivers.foodPct + 4)) },
              { name:'Base attuale',      badge:'Riferimento',       color:C_EBIT, highlight:true, ...base },
              { name:'Costi ottimizzati', badge:'Margine migliorato',color:'#3D6F7A',              ...mk(Math.max(15, drivers.foodPct - 3)) },
            ].map(s => ({ ...s, ...window.calcScenarioDeltas(s, base) }));
            const fmtDelta = (v, d, suf) => `${v >= 0 ? '+' : '−'}${FMT_EUR(Math.abs(v), d)}${suf || ''}`;
            return (<>
          {/* Parametri comuni della simulazione */}
          <div className="gf-sc-common">
            <span className="gf-sc-common-title">Simulazione a parità di volume <GfTip text="Gli scenari confrontano margini diversi mantenendo uguali coperti, ticket e giorni apertura."/></span>
            <span>Coperti simulati <strong className="mono">{common.copDay}/g</strong> <GfTip text="Numero di coperti usato in tutti gli scenari per confrontare solo l'effetto del margine unitario. Deriva dai coperti obiettivo del modello."/></span>
            <span>Ticket netto <strong className="mono">{FMT_EUR(common.ticketNetto, 2)}</strong></span>
            <span>Giorni apertura <strong className="mono">{drivers.giorni}</strong></span>
            <span>Fatturato annuo <strong className="mono">{FMT_EUR(Math.round(base.fatturato))}</strong></span>
          </div>

          <div className="gf-sc-grid">
            {scenarios.map(s => <ScenarioCard key={s.name} sc={s} fmtDelta={fmtDelta}/>)}
          </div>

          {/* Confronto dettagliato */}
          <div style={{fontSize: 12.5, fontWeight: 600, color: 'var(--muted)', margin: '20px 0 10px', textTransform:'uppercase', letterSpacing: '0.05em'}}>Confronto dettagliato scenari</div>
          <table className="tbl inc-cat-tbl">
            <thead>
              <tr>
                <th>Scenario</th>
                <th className="right">Food/bev % <GfTip text="Percentuale del ticket netto assorbita da costo food e beverage."/></th>
                <th className="right">MC unitario <GfTip text="Margine generato da ogni coperto dopo il costo food/beverage."/></th>
                <th className="right">Delta MC vs base <GfTip text="Differenza di margine per coperto rispetto allo scenario base."/></th>
                <th className="right">Coperti simulati</th>
                <th className="right">MC totale</th>
                <th className="right">Impatto mese <GfTip text="Delta MC moltiplicato per i coperti simulati del mese."/></th>
                <th className="right">Impatto anno</th>
                <th className="right">EBITDA annuo</th>
                <th className="right">EBITDA %</th>
                <th className="right">Break-even</th>
              </tr>
            </thead>
            <tbody>
              {scenarios.map(s => (
                  <tr key={s.name}>
                    <td><strong>{s.name}</strong></td>
                    <td className="right mono">{s.foodPct}%</td>
                    <td className="right mono" style={{color:C_MC, fontWeight: 700}}>{FMT_EUR(s.mcUnit, 2)}</td>
                    <td className="right mono" style={{color: s.deltaMC > 0.005 ? C_EBIT : s.deltaMC < -0.005 ? C_CRIT : 'var(--muted)'}}>{fmtDelta(s.deltaMC, 2)}</td>
                    <td className="right mono muted">{common.copDay}/g</td>
                    <td className="right mono">{FMT_EUR(Math.round(s.mcTotale))}</td>
                    <td className="right mono" style={{color: s.impattoMese > 0.5 ? C_EBIT : s.impattoMese < -0.5 ? C_CRIT : 'var(--muted)', fontWeight: 600}}>{fmtDelta(s.impattoMese, 0)}</td>
                    <td className="right mono" style={{color: s.impattoAnnuo > 0.5 ? C_EBIT : s.impattoAnnuo < -0.5 ? C_CRIT : 'var(--muted)'}}>{fmtDelta(s.impattoAnnuo, 0)}</td>
                    <td className="right mono" style={{color: s.color, fontWeight: 600}}>{FMT_EUR(Math.round(s.ebitda))}</td>
                    <td className="right mono">{s.ebitdaPct.toFixed(1).replace('.', ',')}%</td>
                    <td className="right mono muted">{Math.round(s.beDay)} cop/g</td>
                  </tr>
              ))}
            </tbody>
          </table>
            </>);
          })()}
        </div>
      </div>
    </>
  );
}

function GfAssunzioniPanel({ drivers, setDrivers, model }) {
  const M = model;
  const set = (k, v) => setDrivers(d => ({ ...d, [k]: v }));
  const weightedFC = window.calcWeightedFoodCostPercent(MOCK.dishes);

  return (
    <div className="card gf-assun" style={{padding: 18, alignSelf: 'start', position: 'sticky', top: 76}}>
      <div className="gf-assun-head">
        <div className="gf-assun-title">Assunzioni del modello <GfTip text="Driver economici modificabili. Ogni modifica aggiorna in tempo reale break-even, EBITDA, coperti obiettivo e scenari."/></div>
      </div>

      {/* GRUPPO 1 — Ricavi */}
      <div className="gf-assun-group">
        <div className="gf-assun-glabel">Ricavi</div>
        <GfSlider label="Ticket medio lordo" value={drivers.ticketLordo} min={8} max={60} step={0.5}
          display={FMT_EUR(drivers.ticketLordo, 2)} band={[18, 35]} bandLabel="range tipico"
          scale={['8 €', '60 €']} onChange={v => set('ticketLordo', v)}/>
        <div className="gf-pill-row">
          <span className="gf-pill-label">IVA</span>
          <div className="gf-pill-group">
            {[4, 10, 22].map(o => (
              <button key={o} className={`gf-pill ${drivers.iva===o?'active':''}`} onClick={() => set('iva', o)}>{o}%</button>
            ))}
          </div>
        </div>
        <GfCalcRow label="Ticket netto" value={FMT_EUR(M.ticketNetto, 2)}/>
      </div>

      {/* GRUPPO 2 — Food & beverage */}
      <div className="gf-assun-group">
        <div className="gf-assun-glabel">Food &amp; beverage</div>
        <GfSlider label={<>Food/beverage ponderato sul venduto <GfTip text={`Calcolato pesando il costo delle ricette sulle quantità realmente vendute, non come media semplice. Mix venduto attuale: ${weightedFC.toFixed(1).replace('.', ',')}% ponderato.`}/></>}
          value={drivers.foodPct} min={15} max={45} step={1}
          display={`${drivers.foodPct}%`} zones={[[20,29,'ok'],[30,35,'att'],[36,45,'crit']]} zoneMin={15} zoneMax={45}
          scale={['15%', '45%']}
          onChange={v => set('foodPct', v)}/>
        <GfCalcRow label="Food/beverage medio" value={FMT_EUR(M.foodMedio, 2)}/>
        <GfCalcRow label="MC unitario" value={FMT_EUR(M.mcUnit, 2)} accent={C_MC} hero/>
      </div>

      {/* GRUPPO 3 — Operatività */}
      <div className="gf-assun-group">
        <div className="gf-assun-glabel">Operatività</div>
        <GfSlider label="Giorni apertura" value={drivers.giorni} min={180} max={365} step={1}
          display={`${drivers.giorni} gg`} scale={['180', '365']} onChange={v => set('giorni', v)}/>
      </div>

      {/* GRUPPO 4 — Target economici */}
      <div className="gf-assun-group">
        <div className="gf-assun-glabel">Target economici</div>
        <GfSlider label={<>Incidenza target personale <GfTip text="Incidenza desiderata del costo personale (fisso) sul fatturato netto. NON cambia il costo personale: guida solo i coperti obiettivo. Più la abbassi, più coperti servono; più la alzi, meno coperti servono. Prudente ≤ 30%, attenzione 31–35%, elevato > 35%."/></>}
          value={drivers.persTarget} min={20} max={40} step={1}
          display={`${drivers.persTarget}%`} zones={[[20,30,'ok'],[31,35,'att'],[36,40,'crit']]} zoneMin={20} zoneMax={40}
          scale={['20%', '40%']}
          onChange={v => set('persTarget', v)}/>
        <GfSlider label={<>Target EBITDA <GfTip text="Quota di EBITDA desiderata sul fatturato netto. Determina i coperti necessari oltre il break-even."/></>} value={drivers.targetEbitda} min={5} max={40} step={1}
          display={`${drivers.targetEbitda}%`} band={[28, 32]} bandLabel="target forte" accent={C_EBIT}
          scale={['5%', '40%']} onChange={v => set('targetEbitda', v)}/>
      </div>

      <button className="btn primary sm" style={{width: '100%'}}>
        <Icon name="check" size={13}/> Applica assunzioni
      </button>
    </div>
  );
}

function GfSlider({ label, value, min, max, step, display, band, bandLabel, zones, zoneMin, zoneMax, scale, note, accent, onChange }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="gf-sl">
      <div className="gf-sl-top">
        <span className="gf-sl-label">{label}</span>
        <span className="gf-sl-value mono" style={accent ? {color: accent} : null}>{display}</span>
      </div>
      <div className="gf-sl-track-wrap">
        <div className="gf-sl-track">
          {band && (
            <div className="gf-sl-band" style={{
              left: ((band[0]-min)/(max-min))*100 + '%',
              width: ((band[1]-band[0])/(max-min))*100 + '%',
            }}/>
          )}
          {zones && zones.map((z, i) => (
            <div key={i} className={`gf-sl-zone gf-sl-zone-${z[2]}`} style={{
              left: ((z[0]-zoneMin)/(zoneMax-zoneMin))*100 + '%',
              width: ((z[1]-z[0])/(zoneMax-zoneMin))*100 + '%',
            }}/>
          ))}
          <div className="gf-sl-fill" style={{width: pct + '%', background: accent || '#A17328'}}/>
          <div className="gf-sl-thumb" style={{left: pct + '%', borderColor: accent || '#A17328'}}/>
        </div>
        <input type="range" className="gf-sl-input" min={min} max={max} step={step} value={value}
               onChange={e => onChange(parseFloat(e.target.value))}/>
      </div>
      <div className="gf-sl-scale">
        <span>{scale[0]}</span>
        {(band || zones) && <span className="gf-sl-scale-mid">{bandLabel || ''}</span>}
        <span>{scale[1]}</span>
      </div>
      {note && <div className="gf-sl-note">{note}</div>}
    </div>
  );
}

function GfRange({ label, min, max, lo, hi, display, onChange }) {
  const loPct = ((lo - min) / (max - min)) * 100;
  const hiPct = ((hi - min) / (max - min)) * 100;
  return (
    <div className="gf-sl">
      <div className="gf-sl-top">
        <span className="gf-sl-label">{label}</span>
        <span className="gf-sl-value mono">{display}</span>
      </div>
      <div className="gf-sl-track-wrap gf-range-wrap">
        <div className="gf-sl-track">
          <div className="gf-sl-band gf-range-band" style={{left: loPct + '%', width: (hiPct-loPct) + '%'}}/>
          <div className="gf-sl-thumb" style={{left: loPct + '%', borderColor: '#5F7480'}}/>
          <div className="gf-sl-thumb" style={{left: hiPct + '%', borderColor: '#5F7480'}}/>
        </div>
        <input type="range" className="gf-sl-input gf-range-lo" min={min} max={max} step={1} value={lo}
               onChange={e => onChange(Math.min(parseFloat(e.target.value), hi-1), hi)}/>
        <input type="range" className="gf-sl-input gf-range-hi" min={min} max={max} step={1} value={hi}
               onChange={e => onChange(lo, Math.max(parseFloat(e.target.value), lo+1))}/>
      </div>
      <div className="gf-sl-scale"><span>{min}%</span><span className="gf-sl-scale-mid">range sostenibile</span><span>{max}%</span></div>
    </div>
  );
}

function GfCalcRow({ label, value, accent, hero }) {
  return (
    <div className={`gf-calc-row ${hero ? 'gf-calc-hero' : ''}`}>
      <span className="gf-calc-k">{label}</span>
      <span className="gf-calc-v mono" style={accent ? {color: accent} : null}>{value}</span>
      <span className="gf-calc-tag">calcolato</span>
    </div>
  );
}

function ScenarioCard({ sc, fmtDelta }) {
  const isBase = !!sc.highlight;
  const dColor = sc.deltaMC > 0.005 ? C_EBIT : sc.deltaMC < -0.005 ? C_CRIT : 'var(--muted)';
  return (
    <div className={`gf-sc-card ${isBase ? 'gf-sc-card-highlight' : ''}`} style={{borderTop: `3px solid ${sc.color}`}}>
      <div className="gf-sc-head">
        <div className="gf-sc-name">{sc.name}</div>
        <span className="gf-sc-badge" style={{background: sc.color + '20', color: sc.color}}>{sc.badge}</span>
      </div>
      <div className="gf-sc-mc">
        <div className="gf-sc-mc-label">MC unitario <GfTip text="Margine generato da ogni coperto dopo il costo food/beverage."/></div>
        <div className="gf-sc-mc-value mono" style={{color: C_MC}}>{FMT_EUR(sc.mcUnit, 2)}</div>
        <div className="gf-sc-mc-delta mono" style={{color: dColor}}>{isBase ? 'riferimento' : `${fmtDelta(sc.deltaMC, 2)}/coperto vs base`}</div>
      </div>
      <div className="gf-sc-rows">
        <div className="gf-sc-row"><span>Food/beverage %</span><strong className="mono">{sc.foodPct}%</strong></div>
        <div className="gf-sc-row"><span>Coperti simulati <GfTip text="Numero di coperti usato in tutti gli scenari per confrontare solo l'effetto del margine unitario."/></span><strong className="mono muted">{sc.copDay}/g</strong></div>
        <div className="gf-sc-row"><span>Impatto mese <GfTip text="Delta MC moltiplicato per i coperti simulati del mese."/></span><strong className="mono" style={{color: dColor}}>{isBase ? '—' : fmtDelta(sc.impattoMese, 0)}</strong></div>
        <div className="gf-sc-row"><span>Impatto anno</span><strong className="mono" style={{color: dColor}}>{isBase ? '—' : fmtDelta(sc.impattoAnnuo, 0)}</strong></div>
        <div className="gf-sc-row gf-sc-row-utile"><span>EBITDA annuo</span><strong className="mono" style={{color: sc.color}}>{FMT_EUR(Math.round(sc.ebitda))}</strong></div>
        <div className="gf-sc-row"><span>EBITDA %</span><strong className="mono">{sc.ebitdaPct.toFixed(1).replace('.', ',')}%</strong></div>
      </div>
    </div>
  );
}

function GfTip({ text }) {
  return (
    <span className="gf-tip" tabIndex={0} role="button" aria-label="Spiegazione">
      <span className="gf-tip-icon">?</span>
      <span className="gf-tip-pop">{text}</span>
    </span>
  );
}

const fmtH = (h, d = 1) => h.toLocaleString('it-IT', { minimumFractionDigits: d, maximumFractionDigits: d }) + ' h';

const FMIN = window.formatMinutes;
const COVERAGE_OPTS = [
  { v: 'full',    l: 'Obbligatorio tutta apertura' },
  { v: 'partial', l: 'Supporto parziale' },
  { v: 'config',  l: 'Configurabile' },
  { v: 'none',    l: 'Non richiesto' },
];
const statoColor = (s) => s === 'Coperto' ? C_EBIT : s === 'Scoperto' ? '#B03C34' : 'var(--muted)';

function GfPersonale({ drivers, model, pers, staff, setStaff, openingRanges, setOpeningRanges, shifts, setShifts, openingDays, onGoOverview }) {
  const FE = (v) => FMT_EUR(Math.round(v));
  const target = drivers.persTarget;

  // Dipendenti
  const setEmp = (id, patch) => setStaff(arr => arr.map(e => e.id === id ? { ...e, ...patch } : e));
  const addEmp = () => setStaff(arr => [...arr, { id: 'new_' + arr.length + '_' + arr.reduce((s,e)=>s+e.costoOrario,0), nome: 'Nuovo dipendente', mansione: 'Sala', reparto: 'Sala', costoOrario: 15.80, attivo: true }]);
  const repFor = (m) => (m === 'Chef' || m === 'Produzione pasta' || m === 'Lavaggio') ? 'Cucina' : 'Sala';

  // Orari di apertura
  const setRangeField = (id, patch) => setOpeningRanges(arr => arr.map(r => r.id === id ? { ...r, ...patch } : r));
  const addRange = () => setOpeningRanges(arr => [...arr, { id: 'f' + arr.length, label: 'Fascia', start: '16:00', end: '18:00', enabled: true }]);
  const removeRange = (id) => setOpeningRanges(arr => arr.filter(r => r.id !== id));

  // Turni (editabili) — da qui nasce il costo del personale
  const setShift = (id, patch) => setShifts(arr => arr.map(s => s.id === id ? { ...s, ...patch } : s));
  const addShift = () => setShifts(arr => [...arr, { id: 't' + arr.length + '_' + arr.reduce((s,x)=>s+x.ore,0), reparto: 'Sala', mansione: 'Sala', turno: 'Nuovo turno', start: '12:00', end: '15:00', ore: 3, giorniSett: 7, note: '' }]);
  const removeShift = (id) => setShifts(arr => arr.filter(s => s.id !== id));

  const activeCount = staff.filter(e => e.attivo).length;
  const openMinDay = window.calcOpeningMinutesPerDay(openingRanges);

  return (
    <>
      {/* Intro — spiega la direzione del calcolo */}
      <div className="gf-alert" style={{background:'#EEF2F0', border:'1px solid var(--border)', marginBottom:14, color:'var(--ink)'}}>
        <Icon name="info" size={18}/>
        <div>
          Il <strong>costo del personale nasce qui</strong>, dal basso: prima i <strong>dipendenti</strong> con il loro costo orario,
          poi gli <strong>orari di apertura</strong>, infine i <strong>turni</strong>. La somma dei turni genera il costo
          giornaliero, mensile e annuo — e il <strong>totale annuo</strong> viene portato nell'Analisi Finanziaria come dato fisso.
        </div>
      </div>

      {/* KPI — risultato bottom-up */}
      <div className="inc-kpi-row" style={{gridTemplateColumns:'1.3fr 1fr 1fr 1fr 1fr 1fr'}}>
        <div className="gf-kpi-hero">
          <div className="inc-kpi-label">Costo personale / anno <GfTip text="Somma di tutti i turni: ore × giorni/settimana × costo orario del ruolo, annualizzato sui giorni di apertura. È il valore fisso portato in Analisi Finanziaria."/></div>
          <div className="gf-kpi-hero-value mono">{FE(pers.anno)}</div>
        </div>
        <IncKpi label={<>Costo / mese <GfTip text="Costo personale annuo ÷ 12."/></>} value={FE(pers.mese)} sub="​" tone="mc"/>
        <IncKpi label={<>Costo / giorno <GfTip text="Costo personale annuo ÷ giorni di apertura. I turni lun–ven pesano meno."/></>} value={FE(pers.giorno)} sub={`${openingDays} gg apertura`} tone="mc"/>
        <IncKpi label={<>Dipendenti attivi <GfTip text="Numero di dipendenti attivi che concorrono al costo orario medio di ruolo."/></>} value={`${activeCount}`} sub={`${FMT_EUR(window.calcAverageHourlyCost(staff), 2)}/h medio`} tone="neutral"/>
        <IncKpi label={<>Ore pianificate / sett <GfTip text="Totale ore dei turni a settimana (ore × giorni/settimana di ogni turno)."/></>} value={`${FMT_NUM(pers.oreSett, 1)} h`} sub={`${FMT_NUM(Math.round(pers.oreAnno))} h/anno`} tone="info"/>
        <IncKpi label={<>Incidenza su fatturato <GfTip text="Costo personale ÷ fatturato netto del piano. Confrontala con l'incidenza target impostata nelle Assunzioni."/></>}
          value={`${model.persPct.toFixed(1).replace('.', ',')}%`} sub={`target ${target}%`} tone={model.persPct <= target ? 'good' : 'crit'}/>
      </div>

      {/* STEP 1 — Dipendenti e costo orario */}
      <div className="gf-block-label">1 · Dipendenti e costo orario</div>
      <div className="card">
        <div className="card-head">
          <div>
            <div className="card-title">Dipendenti e costo orario <GfTip text="Il costo orario aziendale è il costo reale sostenuto dal ristoratore per ogni ora lavorata (lordo + contributi + TFR). Non coincide con la paga netta del dipendente."/></div>
            <div className="card-sub">Chi lavora nel locale e quanto costa ogni ora. È la base del costo dei turni.</div>
          </div>
          <button className="btn primary sm" onClick={addEmp}><Icon name="plus" size={13}/> Aggiungi dipendente</button>
        </div>
        <table className="tbl">
          <thead><tr><th>Dipendente</th><th>Mansione</th><th>Reparto</th><th className="right">Costo orario aziendale <GfTip text="Costo reale per ogni ora lavorata. Non coincide con la paga netta del dipendente."/></th><th>Stato</th><th style={{width:64}}></th></tr></thead>
          <tbody>
            {staff.map(e => (
              <tr key={e.id} style={e.attivo ? null : {opacity: 0.5}}>
                <td><strong>{e.nome}</strong></td>
                <td>
                  <select className="gf-inline-select" value={e.mansione}
                    onChange={ev => setEmp(e.id, { mansione: ev.target.value, reparto: repFor(ev.target.value) })}>
                    {MOCK.mansioni.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                </td>
                <td className="muted">{e.reparto}</td>
                <td className="right">
                  <div className="gf-pct-edit">
                    <input type="number" step="0.10" value={e.costoOrario}
                      onChange={ev => setEmp(e.id, { costoOrario: parseFloat(ev.target.value || '0') })}/>
                    <span>€/h</span>
                  </div>
                </td>
                <td><span className="gf-rep-stato" style={e.attivo ? {color:C_EBIT, background:C_EBIT+'18'} : {color:'var(--muted)', background:'rgba(0,0,0,0.06)'}}>{e.attivo ? 'Attivo' : 'Inattivo'}</span></td>
                <td>
                  <div style={{display:'flex', gap: 4}}>
                    <button className="gf-icon-btn" title={e.attivo ? 'Disattiva' : 'Attiva'} onClick={() => setEmp(e.id, { attivo: !e.attivo })}><Icon name={e.attivo ? 'eye' : 'check'} size={12}/></button>
                    <button className="gf-icon-btn gf-icon-btn-danger" title="Elimina" onClick={() => setStaff(arr => arr.filter(x => x.id !== e.id))}><Icon name="x" size={12}/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot><tr className="inc-row-total"><td colSpan="3"><strong>{activeCount} dipendenti attivi</strong></td><td className="right mono"><strong>Media {FMT_EUR(window.calcAverageHourlyCost(staff), 2)}/h</strong></td><td colSpan="2"></td></tr></tfoot>
        </table>
      </div>

      {/* STEP 2 — Orari di apertura */}
      <div className="gf-block-label">2 · Orari di apertura</div>
      <div className="card" style={{padding: 16}}>
        <div className="gf-side-title" style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <span>Quanto sta aperto il locale <GfTip text="Le fasce di apertura definiscono l'arco da coprire ogni giorno. Possono essere continuative o spezzate."/></span>
          <span className="mono" style={{fontSize:13, color:C_EBIT, fontWeight:700}}>{FMIN(openMinDay)}/giorno</span>
        </div>
        <div style={{fontSize:11.5, color:'var(--muted)', marginBottom:10}}>Aperto 7 giorni su 7 · {openingDays} gg/anno</div>
        {openingRanges.map(r => (
          <div key={r.id} className="gf-open-row">
            <button className={`gf-open-toggle ${r.enabled ? 'on' : ''}`} onClick={() => setRangeField(r.id, { enabled: !r.enabled })} title={r.enabled ? 'Disattiva' : 'Attiva'}>
              <Icon name={r.enabled ? 'check' : 'x'} size={11}/>
            </button>
            <input className="gf-open-label" value={r.label} onChange={e => setRangeField(r.id, { label: e.target.value })}/>
            <input type="time" className="gf-open-time" value={r.start} disabled={!r.enabled} onChange={e => setRangeField(r.id, { start: e.target.value })}/>
            <span style={{color:'var(--muted)'}}>–</span>
            <input type="time" className="gf-open-time" value={r.end} disabled={!r.enabled} onChange={e => setRangeField(r.id, { end: e.target.value })}/>
            <span className="gf-open-dur mono">{r.enabled ? FMIN(window.calcTimeRangeMinutes(r.start, r.end)) : '—'}</span>
            <button className="gf-icon-btn gf-icon-btn-danger" onClick={() => removeRange(r.id)} title="Rimuovi"><Icon name="x" size={11}/></button>
          </div>
        ))}
        <button className="btn sm" style={{width:'100%', marginTop:8}} onClick={addRange}><Icon name="plus" size={12}/> Aggiungi fascia</button>
        <div className="gf-open-total"><span>Apertura anno</span><strong className="mono">{FMIN(openMinDay * openingDays)}</strong></div>
      </div>

      {/* STEP 3 — Turni */}
      <div className="gf-block-label">3 · Turni · da qui nasce il costo</div>
      <div className="card">
        <div className="card-head">
          <div>
            <div className="card-title">Turni operativi <GfTip text="Ogni turno ha ore/giorno, giorni a settimana e una mansione. Il costo = ore × giorni/sett × costo orario del ruolo, annualizzato sui giorni di apertura."/></div>
            <div className="card-sub">Costo turno = ore × giorni/sett × €/h del ruolo. La somma alimenta l'Analisi Finanziaria.</div>
          </div>
          <button className="btn primary sm" onClick={addShift}><Icon name="plus" size={13}/> Aggiungi turno</button>
        </div>
        <table className="tbl inc-cat-tbl">
          <thead><tr>
            <th>Turno</th>
            <th>Mansione</th>
            <th className="right">Ore/g <GfTip text="Ore lavorate al giorno da questo turno."/></th>
            <th className="right">Giorni/sett <GfTip text="Quanti giorni a settimana è attivo il turno (7 = tutti i giorni, 5 = lun–ven)."/></th>
            <th className="right">Costo/h</th>
            <th className="right">Costo/giorno <GfTip text="Costo medio giornaliero del turno, spalmato sui giorni di apertura."/></th>
            <th className="right">Costo/anno</th>
            <th style={{width:48}}></th>
          </tr></thead>
          <tbody>
            {pers.rows.map(r => (
              <tr key={r.id}>
                <td>
                  <input className="gf-open-label" style={{width:'100%', minWidth:150}} value={r.turno}
                    onChange={e => setShift(r.id, { turno: e.target.value })}/>
                  <div className="muted" style={{fontSize:11, marginTop:2}}>{r.note}</div>
                </td>
                <td>
                  <select className="gf-inline-select" value={r.mansione}
                    onChange={e => setShift(r.id, { mansione: e.target.value, reparto: repFor(e.target.value) })}>
                    {MOCK.mansioni.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                </td>
                <td className="right">
                  <div className="gf-pct-edit"><input type="number" step="0.5" min="0" value={r.ore} style={{width:56}}
                    onChange={e => setShift(r.id, { ore: Math.max(0, parseFloat(e.target.value || '0')) })}/><span>h</span></div>
                </td>
                <td className="right">
                  <div className="gf-pct-edit"><input type="number" step="1" min="1" max="7" value={r.giorniSett} style={{width:48}}
                    onChange={e => setShift(r.id, { giorniSett: Math.max(1, Math.min(7, parseInt(e.target.value || '1', 10))) })}/><span>g</span></div>
                </td>
                <td className="right mono muted">{r.hourly > 0 ? `${FMT_EUR(r.hourly, 2)}/h` : <span className="gf-missing" title="Nessun dipendente attivo per questa mansione">—</span>}</td>
                <td className="right mono">{FE(r.perDay)}</td>
                <td className="right mono" style={{fontWeight:600}}>{FE(r.perYear)}</td>
                <td><button className="gf-icon-btn gf-icon-btn-danger" title="Elimina" onClick={() => removeShift(r.id)}><Icon name="x" size={12}/></button></td>
              </tr>
            ))}
            <tr className="inc-row-total">
              <td colSpan="2"><strong>Totale turni</strong></td>
              <td className="right mono"><strong>{FMT_NUM(pers.oreSett, 1)} h/sett</strong></td>
              <td></td>
              <td></td>
              <td className="right mono"><strong>{FE(pers.giorno)}</strong></td>
              <td className="right mono"><strong>{FE(pers.anno)}</strong></td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* TOTALE — il numero che va in Analisi Finanziaria */}
      <div className="card" style={{marginTop: 16, borderColor: C_EBIT + '55', background: C_EBIT + '08'}}>
        <div className="card-head">
          <div>
            <div className="card-title">Costo del personale · totale</div>
            <div className="card-sub">Somma dei turni · dato fisso portato nell'Analisi Finanziaria come costo da coprire</div>
          </div>
          <button className="btn primary sm" onClick={onGoOverview}>Vedi in Analisi Finanziaria <Icon name="arrow-right" size={12}/></button>
        </div>
        <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12, padding:'16px 18px'}}>
          <div style={{padding:'16px 18px', border:'1px solid var(--border)', borderRadius:10, background:'var(--surface)'}}>
            <div style={{fontSize:11, textTransform:'uppercase', letterSpacing:'.04em', color:'var(--muted)'}}>Costo / giorno</div>
            <div className="mono" style={{fontSize:28, fontWeight:600, color:C_PERS, lineHeight:1.15}}>{FE(pers.giorno)}</div>
            <div style={{fontSize:11.5, color:'var(--muted)'}}>media sui {openingDays} giorni</div>
          </div>
          <div style={{padding:'16px 18px', border:'1px solid var(--border)', borderRadius:10, background:'var(--surface)'}}>
            <div style={{fontSize:11, textTransform:'uppercase', letterSpacing:'.04em', color:'var(--muted)'}}>Costo / mese</div>
            <div className="mono" style={{fontSize:28, fontWeight:600, color:C_PERS, lineHeight:1.15}}>{FE(pers.mese)}</div>
            <div style={{fontSize:11.5, color:'var(--muted)'}}>annuo ÷ 12</div>
          </div>
          <div style={{padding:'16px 18px', border:`1px solid ${C_EBIT}55`, borderRadius:10, background:C_EBIT + '10'}}>
            <div style={{fontSize:11, textTransform:'uppercase', letterSpacing:'.04em', color:'var(--muted)'}}>Costo / anno → Analisi Finanziaria</div>
            <div className="mono" style={{fontSize:28, fontWeight:700, color:C_EBIT, lineHeight:1.15}}>{FE(pers.anno)}</div>
            <div style={{fontSize:11.5, color:'var(--muted)'}}>incidenza {model.persPct.toFixed(1).replace('.', ',')}% sul fatturato</div>
          </div>
        </div>
      </div>
    </>
  );
}

function GfAddCostModal({ onClose, totAnnuo, cpDay, mcUnit, onAdd }) {
  const [group, setGroup] = React.useState('strutturali');
  const [cat, setCat] = React.useState('');
  const [voce, setVoce] = React.useState('');
  const [mensile, setMensile] = React.useState('');
  const [ricorrenza, setRicorrenza] = React.useState('Mensile');
  const [note, setNote] = React.useState('');
  const [stato, setStato] = React.useState('ok');

  const num = (s) => parseFloat((s || '').toString().replace(',', '.')) || 0;
  const mensileNum = num(mensile);
  const annualeNum = ricorrenza === 'Mensile' ? mensileNum * 12 : mensileNum;
  const newTot = totAnnuo + annualeNum;
  const deltaCp = annualeNum > 0 ? (annualeNum / mcUnit) / 365 : 0;
  const canSave = cat && voce.trim() && mensileNum > 0;

  return (
    <>
      <div className="scrim" onClick={onClose}/>
      <div className="nr-modal" style={{width: 'min(880px, 96vw)'}} role="dialog" aria-label="Nuova voce di costo">
        <div className="nr-head">
          <div>
            <div className="nr-eyebrow">Gestione Finanziaria · Costi da coprire</div>
            <div className="nr-title">Nuova voce di costo</div>
          </div>
          <button className="nr-close" onClick={onClose}><Icon name="x" size={16}/></button>
        </div>

        <div className="nr-body">
          <div className="nr-col-left">
            <div className="nr-section">
              <div className="nr-section-label">Anagrafica</div>
              <div className="nr-row-2">
                <div className="nr-field">
                  <label>Gruppo</label>
                  <select className="nr-input" value={group} onChange={e => setGroup(e.target.value)}>
                    <option value="personale">Personale budget</option>
                    <option value="strutturali">Costi strutturali</option>
                  </select>
                </div>
                <div className="nr-field">
                  <label>Tipo ricorrenza</label>
                  <select className="nr-input" value={ricorrenza} onChange={e => setRicorrenza(e.target.value)}>
                    <option>Mensile</option>
                    <option>Annuale</option>
                    <option>Una tantum</option>
                  </select>
                </div>
              </div>
              <div className="nr-row-2">
                <div className="nr-field">
                  <label>Categoria</label>
                  <input className="nr-input" placeholder="Es. Manutenzioni" value={cat} onChange={e => setCat(e.target.value)}/>
                </div>
                <div className="nr-field">
                  <label>Stato</label>
                  <select className="nr-input" value={stato} onChange={e => setStato(e.target.value)}>
                    <option value="ok">OK</option>
                    <option value="attention">Attenzione</option>
                    <option value="critical">Critico</option>
                  </select>
                </div>
              </div>
              <div className="nr-field">
                <label>Nome voce</label>
                <input className="nr-input" placeholder="Es. Disinfestazione" value={voce} onChange={e => setVoce(e.target.value)}/>
              </div>
            </div>

            <div className="nr-section">
              <div className="nr-section-label">Importo</div>
              <div className="nr-field">
                <label>{ricorrenza === 'Annuale' ? 'Costo annuale' : ricorrenza === 'Una tantum' ? 'Importo una tantum' : 'Costo mensile'}</label>
                <div className="nr-input-icon nr-input-icon-lead">
                  <span className="nr-prefix">€</span>
                  <input className="nr-input nr-input-price" placeholder="0,00" value={mensile} onChange={e => setMensile(e.target.value)}/>
                </div>
              </div>
              <div className="nr-field">
                <label>Note</label>
                <textarea className="nr-input nr-textarea" rows={2} placeholder="Aggiungi una nota interna…" value={note} onChange={e => setNote(e.target.value)}/>
              </div>
            </div>
          </div>

          <div className="nr-col-right">
            <div className="nr-calc">
              <div className="nr-calc-head">
                <div className="nr-calc-label">Impatto sul modello</div>
                <span className="nr-calc-pill">live</span>
              </div>

              <div className="nr-calc-row">
                <div className="nr-calc-k">Costi da coprire attuali</div>
                <div className="nr-calc-v mono">{FMT_EUR(totAnnuo)}</div>
              </div>
              <div className="nr-calc-row">
                <div className="nr-calc-k">Nuovo costo annuo</div>
                <div className="nr-calc-v mono" style={{color: annualeNum > 0 ? '#8A6818' : 'var(--muted-2)', fontWeight: 600}}>
                  {annualeNum > 0 ? '+' + FMT_EUR(annualeNum) : '—'}
                </div>
              </div>

              <div className="nr-calc-divider"/>

              <div className="nr-calc-row">
                <div className="nr-calc-k">Nuovo totale costi da coprire</div>
                <div className="nr-calc-v mono" style={{fontWeight: 700}}>{FMT_EUR(newTot)}</div>
              </div>
              <div className="nr-calc-row">
                <div className="nr-calc-k">Δ Break-even / giorno</div>
                <div className="nr-calc-v mono" style={{color: annualeNum > 0 ? '#8A6818' : 'var(--muted-2)'}}>
                  {annualeNum > 0 ? `+${deltaCp.toFixed(2).replace('.', ',')} coperti` : '—'}
                </div>
              </div>
              <div className="nr-calc-row">
                <div className="nr-calc-k">Δ EBITDA previsto</div>
                <div className="nr-calc-v mono" style={{color: annualeNum > 0 ? '#9C4332' : 'var(--muted-2)', fontWeight: 600}}>
                  {annualeNum > 0 ? `−${FMT_EUR(annualeNum)}` : '—'}
                </div>
              </div>

              {annualeNum > 0 && (
                <div className="nr-status nr-status-warn-soft" style={{marginTop: 14}}>
                  Ogni coperto incrementale dovrà coprire {(annualeNum/365/mcUnit).toFixed(2).replace('.', ',')} € in più di costi sul margine di contribuzione.
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="nr-foot">
          <button className="btn ghost" onClick={onClose}>Annulla</button>
          <div style={{flex: 1}}/>
          <button className="btn primary" disabled={!canSave}
                  onClick={() => onAdd({ id: 'c' + Date.now(), group, cat, voce, annuo: annualeNum, stato, note })}>
            <Icon name="check" size={13}/> Aggiungi voce
          </button>
        </div>
      </div>
    </>
  );
}

function StatusPillGf({ status }) {
  const m = {
    ok:        { label: 'OK', bg: '#ECF2E6', color: '#2F5A33', dot: '#2F7D4E' },
    attention: { label: 'Attenzione', bg: '#F8F0DA', color: '#8A6818', dot: '#C9A23F' },
    critical:  { label: 'Critico', bg: '#F5E1DC', color: '#9C4332', dot: '#B14A3B' },
  }[status] || { label: status, bg: '#F0EFE8', color: 'var(--muted)', dot: 'var(--muted-2)' };
  return (
    <span className="inc-status-pill" style={{background: m.bg, color: m.color}}>
      <span style={{width: 6, height: 6, borderRadius:'50%', background: m.dot, display:'inline-block', marginRight: 6}}/>
      {m.label}
    </span>
  );
}

window.Gestione = Gestione;
