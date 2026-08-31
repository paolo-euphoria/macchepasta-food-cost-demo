// New Recipe modal — centered, focus-total. Empty initial state.
// Two-column layout: left = anagrafica + ingredients, right = live cost calculator.
function NewRecipeModal({ onClose }) {
  const M = window.MOCK;

  const [name, setName] = React.useState('');
  const [cat, setCat] = React.useState('');
  const [price, setPrice] = React.useState('');
  const [time, setTime] = React.useState('');
  const [desc, setDesc] = React.useState('');
  const [ings, setIngs] = React.useState([]); // {id, name, g, pricePerKg}
  const [addOpen, setAddOpen] = React.useState(false);
  const [targetFC, setTargetFC] = React.useState(23);

  // Live calcs
  const costTotal = ings.reduce((s, x) => s + (x.g / 1000) * x.pricePerKg, 0);
  const priceNum = parseFloat((price || '').toString().replace(',', '.')) || 0;
  const fcPct = priceNum > 0 ? (costTotal / priceNum) * 100 : 0;
  const margin = priceNum - costTotal;
  const suggestedPrice = costTotal > 0 ? costTotal / (targetFC / 100) : 0;

  const fcTone =
    fcPct === 0 ? 'idle' :
    fcPct > 30 ? 'crit' :
    fcPct > 27 ? 'warn' :
    fcPct > targetFC ? 'warn-soft' :
    'ok';

  const fcColor =
    fcTone === 'crit' ? '#B14A3B' :
    fcTone === 'warn' ? '#8A6818' :
    fcTone === 'warn-soft' ? '#A07B2A' :
    fcTone === 'ok' ? '#3F6B4A' :
    'var(--muted-2)';

  const canPublish = name.trim() && cat && priceNum > 0 && ings.length > 0;

  const removeIng = (i) => setIngs(arr => arr.filter((_, k) => k !== i));

  return (
    <>
      <div className="scrim" onClick={onClose}/>
      <div className="nr-modal" role="dialog" aria-label="Nuova ricetta">
        {/* Header */}
        <div className="nr-head">
          <div>
            <div className="nr-eyebrow">Ricette · Nuova</div>
            <div className="nr-title">Crea nuova ricetta</div>
          </div>
          <button className="nr-close" onClick={onClose} aria-label="Chiudi">
            <Icon name="x" size={16}/>
          </button>
        </div>

        {/* Body — 2 col */}
        <div className="nr-body">
          {/* LEFT */}
          <div className="nr-col-left">
            {/* Section: anagrafica */}
            <div className="nr-section">
              <div className="nr-section-label">Informazioni</div>
              <div className="nr-field">
                <label>Nome ricetta</label>
                <input
                  className="nr-input"
                  placeholder="Es. Spaghetti alla Carbonara"
                  value={name}
                  onChange={e => setName(e.target.value)}
                />
              </div>
              <div className="nr-row-2">
                <div className="nr-field">
                  <label>Categoria</label>
                  <select className="nr-input" value={cat} onChange={e => setCat(e.target.value)}>
                    <option value="">Seleziona…</option>
                    <option>Antipasti</option>
                    <option>Primi</option>
                    <option>Secondi</option>
                    <option>Contorni</option>
                    <option>Dolci</option>
                  </select>
                </div>
                <div className="nr-field">
                  <label>Tempo di preparazione</label>
                  <div className="nr-input-icon">
                    <input
                      className="nr-input"
                      placeholder="—"
                      value={time}
                      onChange={e => setTime(e.target.value)}
                    />
                    <span className="nr-suffix">min</span>
                  </div>
                </div>
              </div>
              <div className="nr-field">
                <label>Prezzo di vendita</label>
                <div className="nr-input-icon nr-input-icon-lead">
                  <span className="nr-prefix">€</span>
                  <input
                    className="nr-input nr-input-price"
                    placeholder="0,00"
                    value={price}
                    onChange={e => setPrice(e.target.value)}
                  />
                </div>
              </div>
              <div className="nr-field">
                <label>Descrizione</label>
                <textarea
                  className="nr-input nr-textarea"
                  rows={3}
                  placeholder="Una breve descrizione del piatto, ingredienti principali, allergeni…"
                  value={desc}
                  onChange={e => setDesc(e.target.value)}
                />
              </div>
            </div>

            {/* Section: ingredients */}
            <div className="nr-section">
              <div className="nr-section-head">
                <div className="nr-section-label">Ingredienti</div>
                <button className="nr-btn-ghost" onClick={() => setAddOpen(true)}>
                  <Icon name="plus" size={13}/> Aggiungi ingrediente
                </button>
              </div>

              {ings.length === 0 ? (
                <div className="nr-empty">
                  <div className="nr-empty-icon">
                    <Icon name="ingredient" size={20} stroke={1.3}/>
                  </div>
                  <div className="nr-empty-title">Nessun ingrediente</div>
                  <div className="nr-empty-sub">
                    Aggiungi ingredienti dal magazzino per calcolare automaticamente il food cost.
                  </div>
                  <button className="nr-btn-primary nr-btn-sm" onClick={() => setAddOpen(true)}>
                    <Icon name="plus" size={13}/> Aggiungi il primo
                  </button>
                </div>
              ) : (
                <table className="nr-ing-table">
                  <thead>
                    <tr>
                      <th>Ingrediente</th>
                      <th className="right">Quantità</th>
                      <th className="right">Costo</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {ings.map((x, i) => {
                      const lineCost = (x.g / 1000) * x.pricePerKg;
                      return (
                        <tr key={i}>
                          <td>
                            <div style={{fontWeight: 500}}>{x.name}</div>
                            <div className="meta">{FMT_EUR(x.pricePerKg, 2)} {x.unit || '/kg'}</div>
                          </td>
                          <td className="right num">{x.g}<span className="meta"> {x.unit === '€/cad' ? 'cad' : 'g'}</span></td>
                          <td className="right num strong">{FMT_EUR(lineCost, 3)}</td>
                          <td>
                            <button className="nr-row-x" onClick={() => removeIng(i)} aria-label="Rimuovi">
                              <Icon name="x" size={13}/>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                    <tr className="nr-ing-total">
                      <td colSpan="2"><strong>Costo porzione</strong></td>
                      <td className="right num strong" colSpan="2" style={{paddingRight: 32}}>{FMT_EUR(costTotal, 2)}</td>
                    </tr>
                  </tbody>
                </table>
              )}
            </div>
          </div>

          {/* RIGHT — live cost calc */}
          <div className="nr-col-right">
            <div className="nr-calc">
              <div className="nr-calc-head">
                <div className="nr-calc-label">Calcolo live</div>
                <span className="nr-calc-pill">in tempo reale</span>
              </div>

              <div className="nr-calc-row">
                <div className="nr-calc-k">Costo porzione</div>
                <div className="nr-calc-v mono">{costTotal > 0 ? FMT_EUR(costTotal, 2) : '—'}</div>
              </div>
              <div className="nr-calc-row">
                <div className="nr-calc-k">Prezzo di vendita</div>
                <div className="nr-calc-v mono">{priceNum > 0 ? FMT_EUR(priceNum, 2) : '—'}</div>
              </div>

              <div className="nr-calc-divider"/>

              <div className="nr-calc-fc">
                <div className="nr-calc-fc-label">Food cost</div>
                <div className="nr-calc-fc-value mono" style={{color: fcColor}}>
                  {fcPct > 0 ? fcPct.toFixed(1) + '%' : '—'}
                </div>
              </div>
              {/* FC bar with target marker */}
              <div className="nr-fc-bar">
                <div className="nr-fc-bar-track">
                  <div
                    className="nr-fc-bar-fill"
                    style={{
                      width: Math.min(100, fcPct) + '%',
                      background: fcColor,
                    }}
                  />
                  <div className="nr-fc-bar-target" style={{left: targetFC + '%'}} title={`Target ${targetFC}%`}/>
                </div>
                <div className="nr-fc-bar-scale">
                  <span>0%</span><span>target {targetFC}%</span><span>50%</span>
                </div>
              </div>

              <div className="nr-calc-row" style={{marginTop: 10}}>
                <div className="nr-calc-k">Margine porzione</div>
                <div className="nr-calc-v mono" style={{color: margin > 0 ? '#3F6B4A' : 'var(--muted-2)', fontWeight: 600}}>
                  {priceNum > 0 && costTotal > 0 ? FMT_EUR(margin, 2) : '—'}
                </div>
              </div>

              {/* Suggested price */}
              <div className="nr-suggest">
                <div className="nr-suggest-head">
                  <Icon name="sparkle" size={12}/> Suggerimento prezzo
                </div>
                <div className="nr-suggest-body">
                  {costTotal > 0 ? (
                    <>
                      <div className="nr-suggest-value mono">{FMT_EUR(suggestedPrice, 2)}</div>
                      <div className="nr-suggest-note">
                        per food cost target <strong className="mono">{targetFC}%</strong>
                      </div>
                      {priceNum > 0 && Math.abs(priceNum - suggestedPrice) > 0.05 && (
                        <button className="nr-suggest-apply" onClick={() => setPrice(suggestedPrice.toFixed(2).replace('.', ','))}>
                          Applica prezzo suggerito →
                        </button>
                      )}
                    </>
                  ) : (
                    <div className="nr-suggest-empty">
                      Aggiungi ingredienti per ricevere un suggerimento di prezzo.
                    </div>
                  )}
                </div>

                <div className="nr-target-tweak">
                  <label>Target FC</label>
                  <div className="nr-target-stepper">
                    <button onClick={() => setTargetFC(v => Math.max(15, v - 1))}>−</button>
                    <span className="mono">{targetFC}%</span>
                    <button onClick={() => setTargetFC(v => Math.min(40, v + 1))}>+</button>
                  </div>
                </div>
              </div>

              {/* Status note */}
              {fcPct > 0 && (
                <div className={`nr-status nr-status-${fcTone}`}>
                  {fcTone === 'crit' && <>⚠ Food cost critico. Rivedi grammature o prezzo.</>}
                  {fcTone === 'warn' && <>Food cost elevato. Considera di alzare il prezzo.</>}
                  {fcTone === 'warn-soft' && <>Leggermente sopra il target. Margine ancora positivo.</>}
                  {fcTone === 'ok' && <>✓ Food cost in linea con il target.</>}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="nr-foot">
          <button className="btn ghost" onClick={onClose}>Annulla</button>
          <div style={{flex: 1}}/>
          <button className="btn" disabled={!name.trim()}>
            <Icon name="eye" size={13}/> Anteprima
          </button>
          <button className="btn" disabled={!name.trim()}>
            Salva come bozza
          </button>
          <button className="btn primary" disabled={!canPublish}>
            <Icon name="check" size={13}/> Pubblica ricetta
          </button>
        </div>
      </div>

      {/* Sub-modal: add ingredient */}
      {addOpen && (
        <AddIngredientModal
          ingredients={M.ingredients}
          onClose={() => setAddOpen(false)}
          onAdd={(ing) => { setIngs(arr => [...arr, ing]); setAddOpen(false); }}
        />
      )}
    </>
  );
}

function AddIngredientModal({ ingredients, onClose, onAdd }) {
  const [q, setQ] = React.useState('');
  const [sel, setSel] = React.useState(null);
  const [g, setG] = React.useState('');

  const filtered = ingredients.filter(i =>
    !q || i.name.toLowerCase().includes(q.toLowerCase()) || i.cat.toLowerCase().includes(q.toLowerCase())
  );

  const gNum = parseFloat((g || '').toString().replace(',', '.')) || 0;
  const lineCost = sel ? (gNum / 1000) * sel.current : 0;

  const canAdd = sel && gNum > 0;
  const submit = () => {
    if (!canAdd) return;
    onAdd({ id: sel.id, name: sel.name, g: gNum, pricePerKg: sel.current, unit: sel.unit });
  };

  return (
    <>
      <div className="scrim nr-scrim-2" onClick={onClose}/>
      <div className="nr-sub" role="dialog" aria-label="Aggiungi ingrediente">
        <div className="nr-sub-head">
          <div className="nr-sub-title">Aggiungi ingrediente</div>
          <button className="nr-close" onClick={onClose} aria-label="Chiudi">
            <Icon name="x" size={14}/>
          </button>
        </div>

        <div className="nr-sub-body">
          <div className="nr-field">
            <label>Cerca dal magazzino</label>
            <div className="nr-input-icon nr-input-icon-lead">
              <span className="nr-prefix nr-prefix-icon"><Icon name="search" size={13}/></span>
              <input
                className="nr-input"
                placeholder="Es. guanciale, pasta, pecorino…"
                value={q}
                onChange={e => { setQ(e.target.value); setSel(null); }}
                autoFocus
              />
            </div>
          </div>

          {!sel && (
            <div className="nr-ing-list">
              {filtered.slice(0, 8).map(i => (
                <button key={i.id} className="nr-ing-item" onClick={() => setSel(i)}>
                  <div>
                    <div className="nr-ing-name">{i.name}</div>
                    <div className="nr-ing-meta">{i.cat} · {i.supplier}</div>
                  </div>
                  <div className="mono nr-ing-price">{FMT_EUR(i.current, 2)} {i.unit}</div>
                </button>
              ))}
              {filtered.length === 0 && (
                <div className="nr-ing-none">Nessun ingrediente corrisponde a "{q}"</div>
              )}
            </div>
          )}

          {sel && (
            <>
              <div className="nr-sel-card">
                <div>
                  <div className="nr-ing-name">{sel.name}</div>
                  <div className="nr-ing-meta">{sel.cat} · {sel.supplier} · <span className="mono">{FMT_EUR(sel.current, 2)} {sel.unit}</span></div>
                </div>
                <button className="nr-link" onClick={() => setSel(null)}>Cambia</button>
              </div>

              <div className="nr-field" style={{marginTop: 14}}>
                <label>Quantità per porzione</label>
                <div className="nr-input-icon">
                  <input
                    className="nr-input"
                    placeholder="0"
                    value={g}
                    onChange={e => setG(e.target.value)}
                    autoFocus
                  />
                  <span className="nr-suffix">{sel.unit === '€/cad' ? 'cad' : 'g'}</span>
                </div>
              </div>

              {gNum > 0 && (
                <div className="nr-line-cost">
                  <span>Costo per porzione</span>
                  <span className="mono strong">{FMT_EUR(lineCost, 3)}</span>
                </div>
              )}
            </>
          )}
        </div>

        <div className="nr-sub-foot">
          <button className="btn ghost" onClick={onClose}>Annulla</button>
          <button className="btn primary" disabled={!canAdd} onClick={submit}>
            <Icon name="plus" size={13}/> Aggiungi alla ricetta
          </button>
        </div>
      </div>
    </>
  );
}

window.NewRecipeModal = NewRecipeModal;
