// New Ingredient modal — centered, same vocabulary as NewRecipeModal
function NewIngredientModal({ onClose }) {
  const M = window.MOCK;
  const suppliers = Array.from(new Set(M.ingredients.map(i => i.supplier))).sort();
  const cats = Array.from(new Set(M.ingredients.map(i => i.cat))).sort();

  const [name, setName] = React.useState('');
  const [cat, setCat] = React.useState('');
  const [supplier, setSupplier] = React.useState('');
  const [newSupplier, setNewSupplier] = React.useState('');
  const [supplierMode, setSupplierMode] = React.useState('existing'); // existing | new
  const [unit, setUnit] = React.useState('€/kg');
  const [price, setPrice] = React.useState('');
  const [threshold, setThreshold] = React.useState(5);
  const [sku, setSku] = React.useState('');

  const priceNum = parseFloat((price || '').toString().replace(',', '.')) || 0;
  const finalSupplier = supplierMode === 'new' ? newSupplier.trim() : supplier;

  const canSave = name.trim() && cat && finalSupplier && unit && priceNum > 0;

  return (
    <>
      <div className="scrim" onClick={onClose}/>
      <div className="nr-modal" style={{width: 'min(720px, 96vw)'}} role="dialog" aria-label="Nuovo ingrediente">
        {/* Header */}
        <div className="nr-head">
          <div>
            <div className="nr-eyebrow">Ingredienti · Nuovo</div>
            <div className="nr-title">Aggiungi un nuovo ingrediente</div>
          </div>
          <button className="nr-close" onClick={onClose} aria-label="Chiudi">
            <Icon name="x" size={16}/>
          </button>
        </div>

        {/* Body — single column */}
        <div className="nr-body" style={{gridTemplateColumns: '1fr'}}>
          <div className="nr-col-left" style={{borderRight: 'none'}}>
            <div className="nr-section">
              <div className="nr-section-label">Identificazione</div>

              <div className="nr-field">
                <label>Nome ingrediente</label>
                <input
                  className="nr-input"
                  placeholder="Es. Guanciale di Amatrice"
                  value={name}
                  onChange={e => setName(e.target.value)}
                />
              </div>

              <div className="nr-row-2">
                <div className="nr-field">
                  <label>Categoria</label>
                  <select className="nr-input" value={cat} onChange={e => setCat(e.target.value)}>
                    <option value="">Seleziona…</option>
                    {cats.map(c => <option key={c}>{c}</option>)}
                    <option disabled>──────</option>
                    <option>Altro…</option>
                  </select>
                </div>
                <div className="nr-field">
                  <label>Codice articolo / SKU fornitore</label>
                  <input
                    className="nr-input"
                    placeholder="Es. SAL-GUA-001"
                    value={sku}
                    onChange={e => setSku(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="nr-section">
              <div className="nr-section-label">Fornitore</div>

              <div className="ni-supplier-toggle">
                <button
                  className={`ni-tab ${supplierMode === 'existing' ? 'active' : ''}`}
                  onClick={() => setSupplierMode('existing')}>
                  Fornitore esistente
                </button>
                <button
                  className={`ni-tab ${supplierMode === 'new' ? 'active' : ''}`}
                  onClick={() => setSupplierMode('new')}>
                  <Icon name="plus" size={12}/> Nuovo fornitore
                </button>
              </div>

              {supplierMode === 'existing' ? (
                <div className="nr-field" style={{marginTop: 10}}>
                  <label>Seleziona fornitore</label>
                  <select className="nr-input" value={supplier} onChange={e => setSupplier(e.target.value)}>
                    <option value="">Seleziona…</option>
                    {suppliers.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              ) : (
                <div className="nr-field" style={{marginTop: 10}}>
                  <label>Nome del nuovo fornitore</label>
                  <input
                    className="nr-input"
                    placeholder="Es. Caseificio Tiberino"
                    value={newSupplier}
                    onChange={e => setNewSupplier(e.target.value)}
                  />
                  <div className="ni-hint">
                    <Icon name="info" size={11}/>
                    Verrà creata automaticamente l'anagrafica del fornitore.
                  </div>
                </div>
              )}
            </div>

            <div className="nr-section">
              <div className="nr-section-label">Prezzo e unità</div>

              <div className="nr-row-2">
                <div className="nr-field">
                  <label>Unità di misura</label>
                  <div className="ni-unit-group">
                    {['€/kg', '€/l', '€/cad'].map(u => (
                      <button
                        key={u}
                        className={`ni-unit-btn ${unit === u ? 'active' : ''}`}
                        onClick={() => setUnit(u)}>
                        {u}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="nr-field">
                  <label>Prezzo corrente</label>
                  <div className="nr-input-icon nr-input-icon-lead">
                    <span className="nr-prefix">€</span>
                    <input
                      className="nr-input nr-input-price"
                      placeholder="0,00"
                      value={price}
                      onChange={e => setPrice(e.target.value)}
                    />
                    <span className="nr-suffix">{unit.replace('€', '').trim()}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="nr-section">
              <div className="nr-section-label">Monitoraggio</div>

              <div className="nr-field">
                <label>Soglia di allerta</label>
                <div className="ni-threshold-row">
                  <div className="ni-threshold-slider">
                    <input
                      type="range"
                      min="1"
                      max="20"
                      step="0.5"
                      value={threshold}
                      onChange={e => setThreshold(parseFloat(e.target.value))}
                      className="ni-range"
                    />
                    <div className="ni-range-scale">
                      <span>1%</span>
                      <span>10%</span>
                      <span>20%</span>
                    </div>
                  </div>
                  <div className="ni-threshold-value">
                    <span className="mono">{threshold.toString().replace('.', ',')}%</span>
                    <span className="ni-threshold-label">variazione</span>
                  </div>
                </div>
                <div className="ni-hint">
                  <Icon name="info" size={11}/>
                  Quando il prezzo aumenta oltre questa soglia, ricevi un avviso e vedrai l'ingrediente tra i "Da verificare".
                </div>
              </div>
            </div>

            {/* Live preview of how it'll appear in the listino */}
            {(name.trim() || priceNum > 0) && (
              <div className="nr-section">
                <div className="nr-section-label">Anteprima nel listino</div>
                <div className="ni-preview">
                  <div className="ni-preview-row">
                    <div className="ni-preview-thumb">
                      <Icon name="ingredient" size={14}/>
                    </div>
                    <div className="ni-preview-info">
                      <div className="ni-preview-name">{name || 'Nome ingrediente'}</div>
                      <div className="ni-preview-meta">
                        {cat || 'Categoria'} · {finalSupplier || 'Fornitore'}
                      </div>
                    </div>
                    <div className="ni-preview-price mono">
                      {priceNum > 0 ? FMT_EUR(priceNum, 2) : '—'} <span className="ni-preview-unit">{unit}</span>
                    </div>
                    <div className="ni-preview-status">
                      <span className="ni-pill-ok">Nuovo</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="nr-foot">
          <button className="btn ghost" onClick={onClose}>Annulla</button>
          <div style={{flex: 1}}/>
          <button className="btn" disabled={!name.trim()}>
            Salva come bozza
          </button>
          <button className="btn primary" disabled={!canSave}>
            <Icon name="check" size={13}/> Salva e aggiungi al magazzino
          </button>
        </div>
      </div>
    </>
  );
}

window.NewIngredientModal = NewIngredientModal;
