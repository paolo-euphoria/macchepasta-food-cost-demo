// Shared icons + small primitives. All inline SVG.
// Names exported on window so all script files can use them.

const Icon = ({ name, size = 16, stroke = 1.6, ...props }) => {
  const s = stroke;
  const common = {
    width: size, height: size, viewBox: '0 0 24 24',
    fill: 'none', stroke: 'currentColor', strokeWidth: s,
    strokeLinecap: 'round', strokeLinejoin: 'round',
    ...props,
  };
  switch (name) {
    case 'dashboard': return (<svg {...common}><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>);
    case 'menu': return (<svg {...common}><path d="M3 12h18M12 3v18"/><circle cx="7.5" cy="7.5" r="1.2"/><circle cx="16.5" cy="16.5" r="1.2"/></svg>);
    case 'recipe': return (<svg {...common}><path d="M5 4h11l3 3v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z"/><path d="M8 9h8M8 13h8M8 17h5"/></svg>);
    case 'ingredient': return (<svg {...common}><path d="M12 3c4 4 6 7 6 11a6 6 0 0 1-12 0c0-4 2-7 6-11z"/><path d="M9 14c.5 1.5 2 2.5 3 2.5"/></svg>);
    case 'bolla': return (<svg {...common}><path d="M5 3h11l3 3v15a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M8 8h6M8 12h8M8 16h4"/></svg>);
    case 'magazzino': return (<svg {...common}><path d="M3 9l9-5 9 5v11H3V9z"/><path d="M9 20v-6h6v6"/></svg>);
    case 'settings': return (<svg {...common}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h.1a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>);
    case 'bell': return (<svg {...common}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9z"/><path d="M10 21a2 2 0 0 0 4 0"/></svg>);
    case 'search': return (<svg {...common}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg>);
    case 'chevron-down': return (<svg {...common}><path d="M6 9l6 6 6-6"/></svg>);
    case 'chevron-right': return (<svg {...common}><path d="M9 6l6 6-6 6"/></svg>);
    case 'arrow-up': return (<svg {...common}><path d="M12 19V5M5 12l7-7 7 7"/></svg>);
    case 'arrow-down': return (<svg {...common}><path d="M12 5v14M19 12l-7 7-7-7"/></svg>);
    case 'arrow-right': return (<svg {...common}><path d="M5 12h14M13 5l7 7-7 7"/></svg>);
    case 'alert': return (<svg {...common}><path d="M12 3l10 18H2L12 3z"/><path d="M12 10v5M12 18.5v.01"/></svg>);
    case 'info': return (<svg {...common}><circle cx="12" cy="12" r="9"/><path d="M12 8v.01M11 12h1v5h1"/></svg>);
    case 'check': return (<svg {...common}><path d="M5 13l4 4L19 7"/></svg>);
    case 'x': return (<svg {...common}><path d="M6 6l12 12M6 18L18 6"/></svg>);
    case 'plus': return (<svg {...common}><path d="M12 5v14M5 12h14"/></svg>);
    case 'filter': return (<svg {...common}><path d="M3 5h18M6 12h12M10 19h4"/></svg>);
    case 'download': return (<svg {...common}><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>);
    case 'upload': return (<svg {...common}><path d="M12 21V9M7 14l5-5 5 5M5 3h14"/></svg>);
    case 'sparkles': return (<svg {...common}><path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"/><path d="M19 14l.6 1.8L21.4 16.4 19.6 17 19 19l-.6-2-1.8-.6 1.8-.6.6-1.8z"/></svg>);
    case 'trend-up': return (<svg {...common}><path d="M3 17l6-6 4 4 8-9"/><path d="M14 6h7v7"/></svg>);
    case 'trend-down': return (<svg {...common}><path d="M3 7l6 6 4-4 8 9"/><path d="M14 18h7v-7"/></svg>);
    case 'eye': return (<svg {...common}><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>);
    case 'edit': return (<svg {...common}><path d="M14 4l6 6L9 21H3v-6L14 4z"/></svg>);
    case 'star': return (<svg {...common}><path d="M12 3l2.5 6 6.5.5-5 4.5 1.5 6.5L12 17l-5.5 3.5L8 14 3 9.5 9.5 9 12 3z"/></svg>);
    case 'horse': return (<svg {...common}><path d="M5 19v-4l2-3 3-1V8l3-3 4 1 3 3v4l-2 1v5"/><path d="M9 11v8M15 13v6"/></svg>);
    case 'puzzle': return (<svg {...common}><path d="M9 3h6v3a2 2 0 0 0 4 0h2v6a2 2 0 0 1 0 4v5H3v-5a2 2 0 0 1 0-4V6h2a2 2 0 0 0 4 0V3z"/></svg>);
    case 'dog': return (<svg {...common}><path d="M5 8l-1 6 2 4h12l2-4-1-6-3-3h-2l-2 2h-2L8 5H6L5 8z"/><circle cx="9.5" cy="12" r=".8"/><circle cx="14.5" cy="12" r=".8"/></svg>);
    case 'box': return (<svg {...common}><path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="M3 7v10l9 4 9-4V7"/><path d="M12 11v10"/></svg>);
    case 'history': return (<svg {...common}><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 8v4l3 2"/></svg>);
    case 'trophy': return (<svg {...common}><path d="M8 4h8v4a4 4 0 0 1-8 0V4z"/><path d="M5 5H3v2a3 3 0 0 0 3 3"/><path d="M19 5h2v2a3 3 0 0 1-3 3"/><path d="M10 14h4l-.5 4h-3L10 14z"/><path d="M8 20h8"/></svg>);
    case 'medal': return (<svg {...common}><circle cx="12" cy="15" r="5"/><path d="M8.5 11.5L7 3h10l-1.5 8.5"/></svg>);
    case 'target': return (<svg {...common}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>);
    case 'flame': return (<svg {...common}><path d="M12 3c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 1-5 1 1 2 1 2 1s-1-3 2-7z"/></svg>);
    case 'edit-recipe': return (<svg {...common}><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>);
    case 'dot-vertical': return (<svg {...common}><circle cx="12" cy="5" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="12" cy="19" r="1.2"/></svg>);
    case 'help': return (<svg {...common}><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 1.5-2.5 2-2.5 4M12 17v.01"/></svg>);
    default: return null;
  }
};

const Sparkline = ({ data, color = '#4F6F52', width = 80, height = 28, fill = true, className }) => {
  if (!data || data.length < 2) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const stepX = width / (data.length - 1);
  const pts = data.map((d, i) => {
    const x = i * stepX;
    const y = height - ((d - min) / range) * (height - 4) - 2;
    return [x, y];
  });
  const path = pts.map((p, i) => (i === 0 ? `M${p[0]},${p[1]}` : `L${p[0]},${p[1]}`)).join(' ');
  const fillPath = `${path} L${width},${height} L0,${height} Z`;
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" className={className}>
      {fill && <path d={fillPath} fill={color} fillOpacity="0.10"/>}
      <path d={path} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke"/>
      <circle cx={pts[pts.length-1][0]} cy={pts[pts.length-1][1]} r="2" fill={color}/>
    </svg>
  );
};

const Badge = ({ kind = 'neutral', children, dot = false }) => (
  <span className={`badge ${kind}`}>
    {dot && <span className="pip"/>}
    {children}
  </span>
);

const StatusBadge = ({ status }) => {
  const map = {
    ok: { kind: 'ok', label: 'OK' },
    attention: { kind: 'attention', label: 'Attenzione' },
    critical: { kind: 'critical', label: 'Critico' },
    verify: { kind: 'verify', label: 'Da verificare' },
    updated: { kind: 'updated', label: 'Aggiornato' },
    pending: { kind: 'pending', label: 'In attesa' },
    up: { kind: 'critical', label: 'Prezzo aumentato' },
    impacted: { kind: 'attention', label: 'Ricetta impattata' },
    low: { kind: 'attention', label: 'Scorta bassa' },
  };
  const m = map[status] || { kind: 'neutral', label: status };
  return <Badge kind={m.kind} dot>{m.label}</Badge>;
};

const ClsBadge = ({ cls }) => {
  const m = {
    star: { label: 'Stella', icon: 'star', color: '#8A6818', bg: '#FAF1DB' },
    plowhorse: { label: 'Cavallo', icon: 'horse', color: '#3A5640', bg: '#E8EEE7' },
    puzzle: { label: 'Puzzle', icon: 'puzzle', color: '#5F7480', bg: '#E2E8EB' },
    dog: { label: 'Cane', icon: 'dog', color: '#6F7169', bg: '#EDEAE0' },
  }[cls];
  if (!m) return null;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '2px 8px', borderRadius: 999,
      background: m.bg, color: m.color,
      fontSize: 11.5, fontWeight: 500,
    }}>
      <Icon name={m.icon} size={11}/> {m.label}
    </span>
  );
};

const DeltaPill = ({ value, kind, suffix = '%' }) => {
  if (value == null) return null;
  const v = value;
  const sign = v > 0 ? '+' : '';
  const k = kind || (v > 0 ? 'down' : v < 0 ? 'up' : 'neutral');
  // For prices, "up" means cost rose = bad → red. We re-map via kind prop.
  const cls = k === 'bad' ? 'down' : k === 'good' ? 'up' : k;
  return (
    <span className={`chg ${cls}`}>
      {v > 0 ? <Icon name="arrow-up" size={10}/> : v < 0 ? <Icon name="arrow-down" size={10}/> : null}
      {sign}{(v * 100).toFixed(suffix === '%' ? (Math.abs(v*100) < 10 ? 1 : 0) : 1)}{suffix}
    </span>
  );
};

const Avatar = ({ initials, size = 28, color = '#4F6F52' }) => (
  <div style={{
    width: size, height: size, borderRadius: '50%',
    background: color, color: '#F8F7F2',
    display: 'grid', placeItems: 'center',
    fontSize: size * 0.4, fontWeight: 600,
    fontFamily: 'var(--font-sans)',
  }}>{initials}</div>
);

const Bar = ({ value, max = 1, kind = 'ok' }) => (
  <div className="bar-track" style={{ width: 80 }}>
    <div className={`bar-fill ${kind === 'critical' ? 'crit' : kind === 'attention' ? 'warn' : ''}`} style={{ width: `${Math.min(100, (value/max)*100)}%` }}/>
  </div>
);

Object.assign(window, { Icon, Sparkline, Badge, StatusBadge, ClsBadge, DeltaPill, Avatar, Bar });
