// Main app shell — sidebar + topbar + screen routing
const { useState: useStateApp, useEffect: useEffectApp } = React;

function App() {
  const M = window.MOCK;
  const [view, setView] = useStateApp(() => {
    const h = window.location.hash.replace('#', '');
    return h || 'dashboard';
  });
  const [params, setParams] = useStateApp({});

  const go = (v, p = {}) => {
    setView(v);
    setParams(p);
    window.location.hash = v;
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  useEffectApp(() => {
    const onHash = () => {
      const h = window.location.hash.replace('#', '');
      if (h && h !== view) setView(h);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [view]);

  const NAV = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { id: 'menu-engineering', label: 'Menu Engineering', icon: 'menu' },
    { id: 'recipes', label: 'Ricette', icon: 'recipe' },
    { id: 'ingredients', label: 'Ingredienti', icon: 'ingredient', badge: String(M.ingredients.filter(i => i.delta > 0).length) },
    { id: 'bolle', label: 'Bolle', icon: 'bolla', badge: String(M.bolle.filter(b => b.status !== 'updated').length) },
    { id: 'magazzino', label: 'Magazzino', icon: 'magazzino' },
    { id: 'incentivi', label: 'Piano Incentivi', icon: 'trophy' },
    { id: 'gestione', label: 'Gestione Finanziaria', icon: 'target' },
    { id: 'settings', label: 'Impostazioni', icon: 'settings' },
  ];

  const TITLES = {
    'dashboard': 'Dashboard',
    'menu-engineering': 'Menu Engineering',
    'recipes': 'Ricette',
    'recipe-detail': 'Dettaglio ricetta',
    'ingredients': 'Ingredienti',
    'bolle': 'Bolle fornitori',
    'magazzino': 'Magazzino',
    'incentivi': 'Piano Incentivi',
    'incentivo-detail': 'Dettaglio cameriere',
    'gestione': 'Gestione Finanziaria',
    'settings': 'Impostazioni',
  };

  const Screen =
    view === 'dashboard' ? window.Dashboard :
    view === 'menu-engineering' ? window.MenuEngineering :
    view === 'recipes' ? window.Recipes :
    view === 'recipe-detail' ? window.RecipeDetail :
    view === 'ingredients' ? window.Ingredients :
    view === 'bolle' ? window.Bolle :
    view === 'magazzino' ? window.Magazzino :
    view === 'incentivi' ? window.Incentivi :
    view === 'incentivo-detail' ? window.IncentivoDetail :
    view === 'gestione' ? window.Gestione :
    view === 'settings' ? window.Settings :
    window.Dashboard;

  // Active sidebar key (recipe-detail highlights "recipes")
  const activeNav =
    view === 'recipe-detail' ? 'recipes' :
    view === 'incentivo-detail' ? 'incentivi' :
    view;

  return (
    <div className="app">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="brand">
          <img className="brand-logo" src="logo-lockup.png" alt="82x Business Suite"/>
        </div>

        <div style={{padding: '0 8px 6px', display:'flex', alignItems:'center', justifyContent:'space-between'}}>
          <div>
            <div style={{fontSize: 12.5, color: '#F2F1EB', fontWeight: 500}}>{M.locale.name}</div>
            <div style={{fontSize: 11, color: 'var(--sidebar-text-dim)'}}>{M.locale.city} · {M.locale.period}</div>
          </div>
          <Icon name="chevron-down" size={14} style={{color: 'var(--sidebar-text-dim)'}}/>
        </div>

        <div className="group-label">Operazioni</div>
        {NAV.map(n => (
          <button key={n.id}
            className={`nav-item ${activeNav === n.id ? 'active' : ''}`}
            onClick={() => go(n.id)}>
            <Icon name={n.icon} size={15} className="ico"/> {n.label}
            {n.badge && <span className="count">{n.badge}</span>}
          </button>
        ))}

        <div style={{flex: 1}}/>
        <div className="footer">
          <div className="avatar">{M.user.initials}</div>
          <div style={{flex: 1, minWidth:0}}>
            <div className="name">{M.user.name}</div>
            <div className="role">{M.user.role}</div>
          </div>
          <Icon name="dot-vertical" size={14} style={{color: 'var(--sidebar-text-dim)', cursor:'pointer'}}/>
        </div>
      </aside>

      {/* MAIN */}
      <main className="main">
        <header className="topbar">
          <div className="crumbs">
            <span>{M.locale.name}</span>
            <span className="sep">/</span>
            <span className="here">{TITLES[view] || 'Dashboard'}</span>
          </div>
          <div className="right">
            <div className="period-picker">
              <span className="dot"/>
              <span>{M.locale.period}</span>
              <Icon name="chevron-down" size={12}/>
            </div>
            <button className="icon-btn" title="Cerca"><Icon name="search" size={14}/></button>
            <button className="icon-btn" title="Notifiche"><Icon name="bell" size={14}/><span className="pip"/></button>
            <button className="icon-btn" title="Aiuto"><Icon name="help" size={14}/></button>
            <Avatar initials={M.user.initials} size={30} color="#A17328"/>
          </div>
        </header>

        <div className="content">
          <Screen go={go} params={params}/>
        </div>
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
