// Settings
function Settings({ go }) {
  const M = window.MOCK;
  const [target, setTarget] = React.useState(23);
  const [warn, setWarn] = React.useState(5);
  const [crit, setCrit] = React.useState(10);

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-title">Impostazioni</h1>
          <div className="page-sub">Configura target food cost, soglie alert prezzo, categorie e fornitori</div>
        </div>
        <div className="page-actions">
          <button className="btn primary"><Icon name="check" size={13}/> Salva modifiche</button>
        </div>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: '220px 1fr', gap: 24}}>
        {/* SIDE NAV */}
        <div style={{position: 'sticky', top: 80, alignSelf: 'start'}}>
          {[
            ['Dati locale', 'home', true],
            ['Target & soglie', 'sparkles', false],
            ['Categorie menu', 'menu', false],
            ['Fornitori', 'box', false],
            ['Preferenze report', 'download', false],
            ['Utenti & ruoli', 'settings', false],
          ].map(([label, ico, active]) => (
            <button key={label} className={`nav-item`} style={{
              background: active ? 'var(--primary-soft)' : 'transparent',
              color: active ? 'var(--primary-ink)' : 'var(--ink-2)',
              fontWeight: active ? 600 : 450,
              padding: '8px 12px', marginBottom: 2,
            }}>
              <Icon name={ico} size={14}/> {label}
            </button>
          ))}
        </div>

        <div style={{display:'flex', flexDirection:'column', gap: 16}}>
          {/* DATI LOCALE */}
          <div className="card">
            <div className="card-head">
              <div>
                <div className="card-title">Dati locale</div>
                <div className="card-sub">Informazioni anagrafiche e contesto operativo</div>
              </div>
            </div>
            <div className="card-pad">
              <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap: 14}}>
                <div className="field">
                  <label>Nome locale</label>
                  <input className="input" defaultValue={M.locale.name}/>
                </div>
                <div className="field">
                  <label>Tipologia</label>
                  <input className="input" defaultValue="Trattoria moderna · 56 coperti"/>
                </div>
                <div className="field">
                  <label>Città</label>
                  <input className="input" defaultValue="Roma · Trastevere"/>
                </div>
                <div className="field">
                  <label>Periodo di riferimento</label>
                  <input className="input" defaultValue={M.locale.period}/>
                </div>
              </div>
            </div>
          </div>

          {/* TARGET & SOGLIE */}
          <div className="card">
            <div className="card-head">
              <div>
                <div className="card-title">Target food cost & soglie alert</div>
                <div className="card-sub">Quando il sistema deve avvisarti</div>
              </div>
            </div>
            <div className="card-pad" style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap: 14}}>
              <ThresholdRow label="Target food cost generale" value={target} setValue={setTarget} suffix="%" min={15} max={35} step={1} tone="good" desc="Soglia di riferimento per la classificazione ricette"/>
              <ThresholdRow label="Warning prezzo ingrediente" value={warn} setValue={setWarn} suffix="%" min={1} max={15} step={1} tone="warn" desc="Variazione minima per generare un avviso"/>
              <ThresholdRow label="Critica prezzo ingrediente" value={crit} setValue={setCrit} suffix="%" min={5} max={30} step={1} tone="crit" desc="Variazione che genera un alert critico"/>
            </div>
          </div>

          {/* CATEGORIE & FORNITORI */}
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16}}>
            <div className="card">
              <div className="card-head"><div className="card-title">Categorie menu</div><button className="btn ghost sm"><Icon name="plus" size={12}/> Aggiungi</button></div>
              <div style={{padding: 6}}>
                {[['Primi', 5], ['Secondi', 0], ['Antipasti', 0], ['Dolci', 2], ['Bevande', 0]].map(([c, n]) => (
                  <div key={c} className="row" style={{justifyContent:'space-between', padding:'10px 14px', borderBottom: '1px solid var(--border-soft)'}}>
                    <div className="row gap-8">
                      <div style={{width:8, height:8, borderRadius: '50%', background: 'var(--primary)'}}/>
                      <span style={{fontSize: 13, fontWeight: 500}}>{c}</span>
                    </div>
                    <span className="mono muted" style={{fontSize: 12}}>{n} ricette</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="card-head"><div className="card-title">Fornitori</div><button className="btn ghost sm"><Icon name="plus" size={12}/> Aggiungi</button></div>
              <div style={{padding: 6}}>
                {[['Salumificio Romano', 'Salumi', '#FAF1DB'], ['Mediterranea SRL', 'Pesce', '#E2E8EB'], ['Pastificio Gragnano', 'Pasta secca', '#E8EEE7'], ['Caseificio Tiberino', 'Formaggi', '#EDEAE0'], ['Bronte DOP', 'Frutta secca', '#FAF1DB'], ['Agro Vesuviano', 'Conserve', '#E8EEE7'], ['Macelleria Fratelli Bovi', 'Carni', '#F4E1DC'], ['Ortofrutta del Mercato', 'Ortofrutta', '#E8EEE7'], ['Enoteca Vinicola Laziale', 'Cantina', '#EDEAE0'], ['Frantoio Pugliese', 'Olio', '#FAF1DB'], ['Forno e Pasticceria Aurora', 'Panetteria', '#E2E8EB']].map(([s, c, bg]) => (
                  <div key={s} className="row" style={{justifyContent:'space-between', padding:'10px 14px', borderBottom: '1px solid var(--border-soft)'}}>
                    <div className="row gap-8">
                      <div style={{width:24, height:24, borderRadius:6, background: bg, display:'grid', placeItems:'center'}}><Icon name="box" size={12}/></div>
                      <div>
                        <div style={{fontSize:13, fontWeight: 500}}>{s}</div>
                        <div style={{fontSize: 11.5, color: 'var(--muted)'}}>{c}</div>
                      </div>
                    </div>
                    <Badge kind="ok">attivo</Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* PREFERENZE */}
          <div className="card">
            <div className="card-head">
              <div className="card-title">Preferenze report</div>
            </div>
            <div className="card-pad" style={{display: 'flex', flexDirection: 'column', gap: 10}}>
              <ToggleRow label="Report mensile via email" desc="Riepilogo margini, food cost e top piatti il primo del mese" defaultOn/>
              <ToggleRow label="Alert variazioni prezzo" desc="Notifiche immediate per ingredienti sopra soglia critica" defaultOn/>
              <ToggleRow label="Report settimanale ricette" desc="Trend food cost e suggerimenti su ricette critiche"/>
              <ToggleRow label="Notifiche bolle in attesa" desc="Promemoria per documenti non ancora confermati" defaultOn/>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function ThresholdRow({ label, value, setValue, suffix, min, max, step, tone, desc }) {
  const color = tone === 'crit' ? '#B14A3B' : tone === 'warn' ? '#D6A13A' : '#4F6F52';
  return (
    <div style={{padding: 14, background: 'var(--surface-2)', borderRadius: 10, border: '1px solid var(--border-soft)'}}>
      <div style={{fontSize: 11.5, textTransform:'uppercase', letterSpacing:'0.05em', color: 'var(--muted)', fontWeight: 500}}>{label}</div>
      <div className="row" style={{alignItems:'baseline', gap: 6, marginTop: 6}}>
        <span className="mono" style={{fontSize: 32, fontWeight: 600, fontFeatureSettings:'"tnum"', color}}>{value}</span>
        <span style={{fontSize: 16, color: 'var(--muted)'}}>{suffix}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => setValue(parseInt(e.target.value))} style={{width:'100%', accentColor: color, marginTop: 6}}/>
      <div style={{fontSize: 11.5, color: 'var(--muted)', marginTop: 4}}>{desc}</div>
    </div>
  );
}

function ToggleRow({ label, desc, defaultOn }) {
  const [on, setOn] = React.useState(!!defaultOn);
  return (
    <div className="row" style={{justifyContent:'space-between', padding: '10px 0', borderBottom: '1px solid var(--border-soft)'}}>
      <div>
        <div style={{fontSize: 13, fontWeight: 500}}>{label}</div>
        <div style={{fontSize: 12, color: 'var(--muted)', marginTop: 2}}>{desc}</div>
      </div>
      <button onClick={() => setOn(!on)} style={{
        width: 38, height: 22, borderRadius: 999, border: 'none', cursor: 'pointer',
        background: on ? 'var(--primary)' : 'var(--border)', position: 'relative',
        transition: 'background 0.15s', padding: 0,
      }}>
        <span style={{
          position: 'absolute', top: 2, left: on ? 18 : 2,
          width: 18, height: 18, borderRadius: '50%', background: '#fff',
          transition: 'left 0.15s',
          boxShadow: '0 1px 2px rgba(0,0,0,0.2)',
        }}/>
      </button>
    </div>
  );
}

window.Settings = Settings;
