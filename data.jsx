// Mock data for Restaurant Margin Control

const FMT_EUR = (v, d = 0) => v.toLocaleString('it-IT', { minimumFractionDigits: d, maximumFractionDigits: d }) + ' €';
const FMT_PCT = (v, d = 0) => v.toLocaleString('it-IT', { minimumFractionDigits: d, maximumFractionDigits: d }) + '%';
const FMT_NUM = (v, d = 0) => v.toLocaleString('it-IT', { minimumFractionDigits: d, maximumFractionDigits: d });

const MOCK = {
  locale: { name: 'Macchepasta', period: 'Aprile 2026', city: 'Roma' },
  user: { name: 'Marco De Luca', role: 'Gestione Admin', initials: 'MD' },

  kpis: {
    fatturato: { value: 48492, delta: 0.08, prev: 44900 },
    margine: { value: 35399, delta: 0.05, fc: 0.27 },
    coperti: { value: 2916, delta: 0.03, perCover: 16.63 },
    personale: { value: 14040, fixed: true, share: 0.29 },
  },

  ingredients: [
    { id: 'guanciale', name: 'Guanciale', cat: 'Salumi', supplier: 'Salumificio Romano', unit: '€/kg', current: 14.0, prev: 12.5, delta: 0.12, status: 'critical', recipes: ["Pasta alla Carbonara"], history: [12.12, 12.38, 12.5, 12.5, 12.5, 14.0] },
    { id: 'gamberi', name: 'Gamberi Rossi', cat: 'Pesce', supplier: 'Mediterranea SRL', unit: '€/kg', current: 28.0, prev: 24.0, delta: 0.167, status: 'critical', recipes: ["Frutti di Mare", "Pistacchio e Gambero"], history: [23.28, 23.76, 24.0, 24.0, 24.0, 28.0] },
    { id: 'pistacchio', name: 'Pistacchio di Bronte', cat: 'Frutta secca', supplier: 'Bronte DOP', unit: '€/kg', current: 32.0, prev: 28.0, delta: 0.143, status: 'attention', recipes: ["Cannolo Siciliano", "Pistacchio e Gambero"], history: [27.16, 27.72, 28.0, 28.0, 28.0, 32.0] },
    { id: 'uova', name: 'Uova categoria A', cat: 'Latticini', supplier: 'Cascina Verde', unit: '€/cad', current: 0.32, prev: 0.3, delta: 0.067, status: 'attention', recipes: ["Moka Tiramisù", "Pasta alla Carbonara"], history: [0.29, 0.3, 0.3, 0.3, 0.3, 0.32] },
    { id: 'cioccolato', name: 'Cioccolato Fondente 70%', cat: 'Pasticceria', supplier: 'Cacao Selva', unit: '€/kg', current: 18.0, prev: 17.0, delta: 0.059, status: 'attention', recipes: ["Cannolo Siciliano", "Moka Tiramisù"], history: [16.49, 16.83, 17.0, 17.0, 17.0, 18.0] },
    { id: 'pecorino', name: 'Pecorino Romano DOP', cat: 'Formaggi', supplier: 'Caseificio Tiberino', unit: '€/kg', current: 18.5, prev: 18.0, delta: 0.028, status: 'ok', recipes: ["Cacio e Pepe", "Pasta alla Carbonara"], history: [17.46, 17.82, 18.0, 18.0, 18.0, 18.5] },
    { id: 'pepe', name: 'Pepe nero in grani', cat: 'Spezie', supplier: 'Drogheria Centrale', unit: '€/kg', current: 42.0, prev: 42.0, delta: 0, status: 'ok', recipes: ["Cacio e Pepe", "Pasta alla Carbonara"], history: [42, 42, 42, 42, 42, 42] },
    { id: 'sanmarzano', name: 'Pomodori San Marzano', cat: 'Conserve', supplier: 'Agro Vesuviano', unit: '€/kg', current: 3.2, prev: 3.1, delta: 0.032, status: 'verify', recipes: [], history: [3.01, 3.07, 3.1, 3.1, 3.1, 3.2] },
    { id: 'spaghetti', name: 'Spaghetti', cat: 'Pasta secca', supplier: 'Pastificio Gragnano', unit: '€/kg', current: 2.4, prev: 2.4, delta: 0.0, status: 'ok', recipes: ["Cacio e Pepe", "Frutti di Mare", "Pasta alla Carbonara", "Pasta alla Trapanese", "Pasta con Polpette", "Pistacchio e Gambero"], history: [2.4, 2.4, 2.4, 2.4, 2.4, 2.4] },
    { id: 'parmigiano-reggiano', name: 'Parmigiano Reggiano 24 mesi', cat: 'Formaggi', supplier: 'Caseificio Montelupo', unit: '€/kg', current: 24.0, prev: 24.0, delta: 0.0, status: 'ok', recipes: ["Pasta alla Trapanese", "Pasta con Polpette", "Ragù Bolognese"], history: [24.0, 24.0, 24.0, 24.0, 24.0, 24.0] },
    { id: 'burrata', name: 'Burrata di Andria', cat: 'Latticini', supplier: 'Caseificio Pugliese', unit: '€/kg', current: 14.5, prev: 14.5, delta: 0.0, status: 'ok', recipes: ["Pasta alla Trapanese"], history: [14.5, 14.5, 14.5, 14.5, 14.5, 14.5] },
    { id: 'mozzarella-fiordilatte', name: 'Mozzarella fiordilatte', cat: 'Latticini', supplier: 'Caseificio Montelupo', unit: '€/kg', current: 8.2, prev: 8.2, delta: 0.0, status: 'ok', recipes: [], history: [8.2, 8.2, 8.2, 8.2, 8.2, 8.2] },
    { id: 'ricotta-vaccina', name: 'Ricotta vaccina', cat: 'Latticini', supplier: 'Caseificio Montelupo', unit: '€/kg', current: 6.4, prev: 6.4, delta: 0.0, status: 'ok', recipes: ["Cannolo Siciliano"], history: [6.4, 6.4, 6.4, 6.4, 6.4, 6.4] },
    { id: 'burro-centrifugato', name: 'Burro centrifugato', cat: 'Latticini', supplier: 'Caseificio Montelupo', unit: '€/kg', current: 9.8, prev: 9.8, delta: 0.0, status: 'ok', recipes: [], history: [9.8, 9.8, 9.8, 9.8, 9.8, 9.8] },
    { id: 'panna-fresca', name: 'Panna fresca', cat: 'Latticini', supplier: 'Caseificio Montelupo', unit: '€/l', current: 4.2, prev: 4.2, delta: 0.0, status: 'ok', recipes: ["Moka Tiramisù", "Pistacchio e Gambero"], history: [4.2, 4.2, 4.2, 4.2, 4.2, 4.2] },
    { id: 'olio-evo', name: 'Olio extravergine di oliva', cat: 'Olio', supplier: 'Frantoio Pugliese', unit: '€/l', current: 8.0, prev: 8.0, delta: 0.0, status: 'ok', recipes: ["Cacio e Pepe", "Frutti di Mare", "Pasta alla Carbonara", "Pasta alla Trapanese", "Pasta con Polpette", "Pistacchio e Gambero", "Ragù Bolognese"], history: [8.0, 8.0, 8.0, 8.0, 8.0, 8.0] },
    { id: 'sale-grosso', name: 'Sale grosso', cat: 'Spezie', supplier: 'Drogheria Centrale', unit: '€/kg', current: 1.2, prev: 1.2, delta: 0.0, status: 'ok', recipes: ["Cacio e Pepe", "Frutti di Mare", "Pasta alla Carbonara", "Pasta alla Trapanese", "Pasta con Polpette", "Pistacchio e Gambero", "Ragù Bolognese"], history: [1.2, 1.2, 1.2, 1.2, 1.2, 1.2] },
    { id: 'tagliatelle-uovo', name: 'Tagliatelle all’uovo', cat: 'Pasta fresca', supplier: 'Pastificio Gragnano', unit: '€/kg', current: 3.8, prev: 3.8, delta: 0.0, status: 'ok', recipes: ["Ragù Bolognese"], history: [3.8, 3.8, 3.8, 3.8, 3.8, 3.8] },
    { id: 'passata-pomodoro', name: 'Passata di pomodoro', cat: 'Conserve', supplier: 'Agro Vesuviano', unit: '€/kg', current: 2.2, prev: 2.2, delta: 0.0, status: 'ok', recipes: ["Pasta con Polpette", "Ragù Bolognese"], history: [2.2, 2.2, 2.2, 2.2, 2.2, 2.2] },
    { id: 'pane-raffermo', name: 'Pane raffermo', cat: 'Panetteria', supplier: 'Forno e Pasticceria Aurora', unit: '€/kg', current: 2.0, prev: 2.0, delta: 0.0, status: 'ok', recipes: ["Pasta con Polpette"], history: [2.0, 2.0, 2.0, 2.0, 2.0, 2.0] },
    { id: 'macinato-manzo', name: 'Macinato di manzo', cat: 'Carni', supplier: 'Macelleria Fratelli Bovi', unit: '€/kg', current: 9.8, prev: 9.8, delta: 0.0, status: 'ok', recipes: ["Pasta con Polpette", "Ragù Bolognese"], history: [9.8, 9.8, 9.8, 9.8, 9.8, 9.8] },
    { id: 'macinato-maiale', name: 'Macinato di maiale', cat: 'Carni', supplier: 'Macelleria Fratelli Bovi', unit: '€/kg', current: 8.4, prev: 8.4, delta: 0.0, status: 'ok', recipes: ["Pasta con Polpette", "Ragù Bolognese"], history: [8.4, 8.4, 8.4, 8.4, 8.4, 8.4] },
    { id: 'carota', name: 'Carota', cat: 'Ortofrutta', supplier: 'Ortofrutta del Mercato', unit: '€/kg', current: 1.4, prev: 1.4, delta: 0.0, status: 'ok', recipes: ["Ragù Bolognese"], history: [1.4, 1.4, 1.4, 1.4, 1.4, 1.4] },
    { id: 'sedano', name: 'Sedano', cat: 'Ortofrutta', supplier: 'Ortofrutta del Mercato', unit: '€/kg', current: 1.6, prev: 1.6, delta: 0.0, status: 'ok', recipes: ["Ragù Bolognese"], history: [1.6, 1.6, 1.6, 1.6, 1.6, 1.6] },
    { id: 'cipolla', name: 'Cipolla dorata', cat: 'Ortofrutta', supplier: 'Ortofrutta del Mercato', unit: '€/kg', current: 1.2, prev: 1.2, delta: 0.0, status: 'ok', recipes: ["Ragù Bolognese"], history: [1.2, 1.2, 1.2, 1.2, 1.2, 1.2] },
    { id: 'aglio', name: 'Aglio', cat: 'Ortofrutta', supplier: 'Ortofrutta del Mercato', unit: '€/kg', current: 6.0, prev: 6.0, delta: 0.0, status: 'ok', recipes: ["Frutti di Mare", "Pasta alla Trapanese", "Pasta con Polpette"], history: [6.0, 6.0, 6.0, 6.0, 6.0, 6.0] },
    { id: 'basilico', name: 'Basilico fresco', cat: 'Ortofrutta', supplier: 'Ortofrutta del Mercato', unit: '€/kg', current: 18.0, prev: 18.0, delta: 0.0, status: 'ok', recipes: ["Pasta alla Trapanese", "Pistacchio e Gambero"], history: [18.0, 18.0, 18.0, 18.0, 18.0, 18.0] },
    { id: 'prezzemolo', name: 'Prezzemolo', cat: 'Ortofrutta', supplier: 'Ortofrutta del Mercato', unit: '€/kg', current: 12.0, prev: 12.0, delta: 0.0, status: 'ok', recipes: ["Frutti di Mare", "Pasta con Polpette"], history: [12.0, 12.0, 12.0, 12.0, 12.0, 12.0] },
    { id: 'datterini', name: 'Pomodorini datterini', cat: 'Ortofrutta', supplier: 'Ortofrutta del Mercato', unit: '€/kg', current: 4.5, prev: 4.5, delta: 0.0, status: 'ok', recipes: ["Frutti di Mare", "Pasta alla Trapanese"], history: [4.5, 4.5, 4.5, 4.5, 4.5, 4.5] },
    { id: 'limone', name: 'Limoni', cat: 'Ortofrutta', supplier: 'Ortofrutta del Mercato', unit: '€/kg', current: 2.8, prev: 2.8, delta: 0.0, status: 'ok', recipes: ["Pistacchio e Gambero"], history: [2.8, 2.8, 2.8, 2.8, 2.8, 2.8] },
    { id: 'peperoncino', name: 'Peperoncino fresco', cat: 'Ortofrutta', supplier: 'Ortofrutta del Mercato', unit: '€/kg', current: 14.0, prev: 14.0, delta: 0.0, status: 'ok', recipes: ["Frutti di Mare"], history: [14.0, 14.0, 14.0, 14.0, 14.0, 14.0] },
    { id: 'mandorle', name: 'Mandorle pelate', cat: 'Frutta secca', supplier: 'Bronte DOP', unit: '€/kg', current: 16.0, prev: 16.0, delta: 0.0, status: 'ok', recipes: ["Pasta alla Trapanese"], history: [16.0, 16.0, 16.0, 16.0, 16.0, 16.0] },
    { id: 'vino-rosso', name: 'Vino rosso da cucina', cat: 'Cantina', supplier: 'Enoteca Vinicola Laziale', unit: '€/l', current: 6.5, prev: 6.5, delta: 0.0, status: 'ok', recipes: ["Ragù Bolognese"], history: [6.5, 6.5, 6.5, 6.5, 6.5, 6.5] },
    { id: 'vino-bianco', name: 'Vino bianco da cucina', cat: 'Cantina', supplier: 'Enoteca Vinicola Laziale', unit: '€/l', current: 6.0, prev: 6.0, delta: 0.0, status: 'ok', recipes: ["Frutti di Mare"], history: [6.0, 6.0, 6.0, 6.0, 6.0, 6.0] },
    { id: 'zucchero', name: 'Zucchero semolato', cat: 'Drogheria', supplier: 'Drogheria Centrale', unit: '€/kg', current: 1.3, prev: 1.3, delta: 0.0, status: 'ok', recipes: ["Cannolo Siciliano", "Moka Tiramisù"], history: [1.3, 1.3, 1.3, 1.3, 1.3, 1.3] },
    { id: 'cacao-amaro', name: 'Cacao amaro', cat: 'Drogheria', supplier: 'Drogheria Centrale', unit: '€/kg', current: 14.0, prev: 14.0, delta: 0.0, status: 'ok', recipes: ["Moka Tiramisù"], history: [14.0, 14.0, 14.0, 14.0, 14.0, 14.0] },
    { id: 'caffe', name: 'Caffè macinato', cat: 'Drogheria', supplier: 'Drogheria Centrale', unit: '€/kg', current: 16.0, prev: 16.0, delta: 0.0, status: 'ok', recipes: ["Moka Tiramisù"], history: [16.0, 16.0, 16.0, 16.0, 16.0, 16.0] },
    { id: 'mascarpone', name: 'Mascarpone', cat: 'Latticini', supplier: 'Caseificio Montelupo', unit: '€/kg', current: 9.5, prev: 9.5, delta: 0.0, status: 'ok', recipes: ["Moka Tiramisù"], history: [9.5, 9.5, 9.5, 9.5, 9.5, 9.5] },
    { id: 'latte', name: 'Latte fresco', cat: 'Latticini', supplier: 'Caseificio Montelupo', unit: '€/l', current: 1.5, prev: 1.5, delta: 0.0, status: 'ok', recipes: ["Pasta con Polpette"], history: [1.5, 1.5, 1.5, 1.5, 1.5, 1.5] },
    { id: 'cozze', name: 'Cozze', cat: 'Pesce', supplier: 'Mediterranea SRL', unit: '€/kg', current: 6.5, prev: 6.5, delta: 0.0, status: 'ok', recipes: ["Frutti di Mare"], history: [6.5, 6.5, 6.5, 6.5, 6.5, 6.5] },
    { id: 'vongole', name: 'Vongole veraci', cat: 'Pesce', supplier: 'Mediterranea SRL', unit: '€/kg', current: 14.0, prev: 14.0, delta: 0.0, status: 'ok', recipes: ["Frutti di Mare"], history: [14.0, 14.0, 14.0, 14.0, 14.0, 14.0] },
    { id: 'calamari', name: 'Calamari', cat: 'Pesce', supplier: 'Mediterranea SRL', unit: '€/kg', current: 16.0, prev: 16.0, delta: 0.0, status: 'ok', recipes: ["Frutti di Mare"], history: [16.0, 16.0, 16.0, 16.0, 16.0, 16.0] },
    { id: 'savoiardi', name: 'Savoiardi', cat: 'Pasticceria', supplier: 'Forno e Pasticceria Aurora', unit: '€/kg', current: 9.0, prev: 9.0, delta: 0.0, status: 'ok', recipes: ["Moka Tiramisù"], history: [9.0, 9.0, 9.0, 9.0, 9.0, 9.0] },
    { id: 'scorze-cannoli', name: 'Scorze per cannoli', cat: 'Pasticceria', supplier: 'Forno e Pasticceria Aurora', unit: '€/kg', current: 12.0, prev: 12.0, delta: 0.0, status: 'ok', recipes: ["Cannolo Siciliano"], history: [12.0, 12.0, 12.0, 12.0, 12.0, 12.0] },
    { id: 'candita', name: 'Arancia candita', cat: 'Pasticceria', supplier: 'Cacao Selva', unit: '€/kg', current: 12.0, prev: 12.0, delta: 0.0, status: 'ok', recipes: ["Cannolo Siciliano"], history: [12.0, 12.0, 12.0, 12.0, 12.0, 12.0] },
    { id: 'bev-acqua-naturale', name: 'Acqua naturale 75cl', cat: 'Acqua', supplier: 'Distribuzione Bevande Lazio', unit: '€/bott', current: 0.35, prev: 0.35, delta: 0.0, status: 'ok', recipes: ["Acqua naturale 75cl"], history: [0.35, 0.35, 0.35, 0.35, 0.35, 0.35] },
    { id: 'bev-acqua-frizzante', name: 'Acqua frizzante 75cl', cat: 'Acqua', supplier: 'Distribuzione Bevande Lazio', unit: '€/bott', current: 0.4, prev: 0.4, delta: 0.0, status: 'ok', recipes: ["Acqua frizzante 75cl"], history: [0.4, 0.4, 0.4, 0.4, 0.4, 0.4] },
    { id: 'bev-coca-cola', name: 'Coca Cola 33cl', cat: 'Bibite', supplier: 'Distribuzione Bevande Lazio', unit: '€/bott', current: 0.55, prev: 0.55, delta: 0.0, status: 'ok', recipes: ["Coca Cola 33cl"], history: [0.55, 0.55, 0.55, 0.55, 0.55, 0.55] },
    { id: 'bev-birra-bionda', name: 'Birra bionda 33cl', cat: 'Birra', supplier: 'Distribuzione Bevande Lazio', unit: '€/bott', current: 0.95, prev: 0.95, delta: 0.0, status: 'ok', recipes: ["Birra bionda 33cl"], history: [0.95, 0.95, 0.95, 0.95, 0.95, 0.95] },
    { id: 'bev-prosecco', name: 'Prosecco (calice)', cat: 'Vino', supplier: 'Distribuzione Bevande Lazio', unit: '€/cal', current: 0.9, prev: 0.9, delta: 0.0, status: 'ok', recipes: ["Prosecco (calice)"], history: [0.9, 0.9, 0.9, 0.9, 0.9, 0.9] },
    { id: 'bev-valpolicella', name: 'Valpolicella 75cl', cat: 'Vino', supplier: 'Distribuzione Bevande Lazio', unit: '€/bott', current: 7.5, prev: 7.5, delta: 0.0, status: 'ok', recipes: ["Valpolicella 75cl"], history: [7.5, 7.5, 7.5, 7.5, 7.5, 7.5] },
  ],

  beverages: [
    { id: 'bev-acqua-naturale', name: 'Acqua naturale 75cl', cat: 'Acqua', cls: 'plowhorse', sold: 1450, price: 2.5, costStart: 0.35, costNow: 0.35, fcStart: 0.14, fcNow: 0.14, fcTarget: 0.20, marginUnit: 2.15, marginTotal: 3118, status: 'ok', impacted: false, format: 'bott. 75cl' },
    { id: 'bev-acqua-frizzante', name: 'Acqua frizzante 75cl', cat: 'Acqua', cls: 'plowhorse', sold: 1050, price: 2.5, costStart: 0.4, costNow: 0.4, fcStart: 0.16, fcNow: 0.16, fcTarget: 0.20, marginUnit: 2.1, marginTotal: 2205, status: 'ok', impacted: false, format: 'bott. 75cl' },
    { id: 'bev-coca-cola', name: 'Coca Cola 33cl', cat: 'Bibite', cls: 'plowhorse', sold: 520, price: 3.5, costStart: 0.55, costNow: 0.55, fcStart: 0.1571, fcNow: 0.1571, fcTarget: 0.20, marginUnit: 2.95, marginTotal: 1534, status: 'ok', impacted: false, format: 'bott. 33cl' },
    { id: 'bev-birra-bionda', name: 'Birra bionda 33cl', cat: 'Birra', cls: 'star', sold: 610, price: 5.0, costStart: 0.95, costNow: 0.95, fcStart: 0.19, fcNow: 0.19, fcTarget: 0.20, marginUnit: 4.05, marginTotal: 2470, status: 'ok', impacted: false, format: 'bott. 33cl' },
    { id: 'bev-prosecco', name: 'Prosecco (calice)', cat: 'Vino', cls: 'star', sold: 340, price: 5.0, costStart: 0.9, costNow: 0.9, fcStart: 0.18, fcNow: 0.18, fcTarget: 0.20, marginUnit: 4.1, marginTotal: 1394, status: 'ok', impacted: false, format: 'calice 15cl' },
    { id: 'bev-valpolicella', name: 'Valpolicella 75cl', cat: 'Vino', cls: 'puzzle', sold: 190, price: 24.0, costStart: 7.5, costNow: 7.5, fcStart: 0.3125, fcNow: 0.3125, fcTarget: 0.20, marginUnit: 16.5, marginTotal: 3135, status: 'ok', impacted: false, format: 'bott. 75cl' },
  ],

  beverageDetails: {
    'bev-acqua-naturale': { id: 'bev-acqua-naturale', name: 'Acqua naturale 75cl', cat: 'Acqua', cls: 'plowhorse', sold: 1450, price: 2.5, costStart: 0.35, costNow: 0.35, fcStart: 0.14, fcNow: 0.14, fcTarget: 0.20, marginUnit: 2.15, marginTotal: 3118, yieldGr: 750, portions: 1, ingredients: [
      { id: 'bev-acqua-naturale', name: 'Acqua naturale 75cl', g: null, qty: 1, unit: 'bott', pricePerKg: 0.35, costNow: 0.35, prevCost: 0.35, delta: 0.0, status: 'ok' },
    ] },
    'bev-acqua-frizzante': { id: 'bev-acqua-frizzante', name: 'Acqua frizzante 75cl', cat: 'Acqua', cls: 'plowhorse', sold: 1050, price: 2.5, costStart: 0.4, costNow: 0.4, fcStart: 0.16, fcNow: 0.16, fcTarget: 0.20, marginUnit: 2.1, marginTotal: 2205, yieldGr: 750, portions: 1, ingredients: [
      { id: 'bev-acqua-frizzante', name: 'Acqua frizzante 75cl', g: null, qty: 1, unit: 'bott', pricePerKg: 0.4, costNow: 0.4, prevCost: 0.4, delta: 0.0, status: 'ok' },
    ] },
    'bev-coca-cola': { id: 'bev-coca-cola', name: 'Coca Cola 33cl', cat: 'Bibite', cls: 'plowhorse', sold: 520, price: 3.5, costStart: 0.55, costNow: 0.55, fcStart: 0.1571, fcNow: 0.1571, fcTarget: 0.20, marginUnit: 2.95, marginTotal: 1534, yieldGr: 330, portions: 1, ingredients: [
      { id: 'bev-coca-cola', name: 'Coca Cola 33cl', g: null, qty: 1, unit: 'bott', pricePerKg: 0.55, costNow: 0.55, prevCost: 0.55, delta: 0.0, status: 'ok' },
    ] },
    'bev-birra-bionda': { id: 'bev-birra-bionda', name: 'Birra bionda 33cl', cat: 'Birra', cls: 'star', sold: 610, price: 5.0, costStart: 0.95, costNow: 0.95, fcStart: 0.19, fcNow: 0.19, fcTarget: 0.20, marginUnit: 4.05, marginTotal: 2470, yieldGr: 330, portions: 1, ingredients: [
      { id: 'bev-birra-bionda', name: 'Birra bionda 33cl', g: null, qty: 1, unit: 'bott', pricePerKg: 0.95, costNow: 0.95, prevCost: 0.95, delta: 0.0, status: 'ok' },
    ] },
    'bev-prosecco': { id: 'bev-prosecco', name: 'Prosecco (calice)', cat: 'Vino', cls: 'star', sold: 340, price: 5.0, costStart: 0.9, costNow: 0.9, fcStart: 0.18, fcNow: 0.18, fcTarget: 0.20, marginUnit: 4.1, marginTotal: 1394, yieldGr: 150, portions: 1, ingredients: [
      { id: 'bev-prosecco', name: 'Prosecco (calice)', g: null, qty: 1, unit: 'cal', pricePerKg: 0.9, costNow: 0.9, prevCost: 0.9, delta: 0.0, status: 'ok' },
    ] },
    'bev-valpolicella': { id: 'bev-valpolicella', name: 'Valpolicella 75cl', cat: 'Vino', cls: 'puzzle', sold: 190, price: 24.0, costStart: 7.5, costNow: 7.5, fcStart: 0.3125, fcNow: 0.3125, fcTarget: 0.20, marginUnit: 16.5, marginTotal: 3135, yieldGr: 750, portions: 1, ingredients: [
      { id: 'bev-valpolicella', name: 'Valpolicella 75cl', g: null, qty: 1, unit: 'bott', pricePerKg: 7.5, costNow: 7.5, prevCost: 7.5, delta: 0.0, status: 'ok' },
    ] },
  },

  dishes: [
    { id: 'carbonara', name: 'Pasta alla Carbonara', cat: 'Primi', cls: 'star', sold: 424, price: 15.0, costStart: 3.53, costNow: 3.75, fcStart: 0.2353, fcNow: 0.25, marginUnit: 11.25, marginTotal: 4770, status: 'attention', impacted: true, popularity: 0.85, x: 0.85, y: 11.25 },
    { id: 'ragu', name: 'Ragù Bolognese', cat: 'Primi', cls: 'star', sold: 388, price: 14.0, costStart: 2.94, costNow: 2.94, fcStart: 0.21, fcNow: 0.21, marginUnit: 11.06, marginTotal: 4291, status: 'ok', impacted: false, popularity: 0.78, x: 0.78, y: 11.06 },
    { id: 'trapanese', name: 'Pasta alla Trapanese', cat: 'Primi', cls: 'star', sold: 312, price: 13.5, costStart: 2.7, costNow: 2.7, fcStart: 0.20, fcNow: 0.20, marginUnit: 10.80, marginTotal: 3370, status: 'ok', impacted: false, popularity: 0.62, x: 0.62, y: 10.80 },
    { id: 'polpette', name: 'Pasta con Polpette', cat: 'Primi', cls: 'plowhorse', sold: 358, price: 12.0, costStart: 3.36, costNow: 3.36, fcStart: 0.28, fcNow: 0.28, marginUnit: 8.64, marginTotal: 3093, status: 'ok', impacted: false, popularity: 0.72, x: 0.72, y: 8.64 },
    { id: 'cacio', name: 'Cacio e Pepe', cat: 'Primi', cls: 'plowhorse', sold: 296, price: 12.5, costStart: 3.54, costNow: 3.62, fcStart: 0.2832, fcNow: 0.2896, marginUnit: 8.88, marginTotal: 2628, status: 'ok', impacted: false, popularity: 0.59, x: 0.59, y: 8.88 },
    { id: 'fruttidimare', name: 'Frutti di Mare', cat: 'Primi', cls: 'puzzle', sold: 142, price: 22.0, costStart: 7.04, costNow: 7.74, fcStart: 0.32, fcNow: 0.352, marginUnit: 14.26, marginTotal: 2025, status: 'critical', impacted: true, popularity: 0.28, x: 0.28, y: 14.26 },
    { id: 'pistacchio', name: 'Pistacchio e Gambero', cat: 'Primi', cls: 'puzzle', sold: 118, price: 19.5, costStart: 6.24, costNow: 7.11, fcStart: 0.32, fcNow: 0.365, marginUnit: 12.39, marginTotal: 1462, status: 'critical', impacted: true, popularity: 0.24, x: 0.24, y: 12.39 },
    { id: 'cannolo', name: 'Cannolo Siciliano', cat: 'Dolci', cls: 'dog', sold: 86, price: 7.5, costStart: 2.85, costNow: 2.92, fcStart: 0.38, fcNow: 0.39, marginUnit: 4.58, marginTotal: 394, status: 'attention', impacted: true, popularity: 0.17, x: 0.17, y: 4.58 },
    { id: 'tiramisu', name: 'Moka Tiramisù', cat: 'Dolci', cls: 'dog', sold: 92, price: 7.0, costStart: 2.66, costNow: 2.76, fcStart: 0.38, fcNow: 0.395, marginUnit: 4.24, marginTotal: 390, status: 'attention', impacted: true, popularity: 0.18, x: 0.18, y: 4.24 },
  ],

  recipeCarbonara: {
    id: 'carbonara',
    name: 'Pasta alla Carbonara',
    cat: 'Primi',
    cls: 'star',
    sold: 424,
    price: 15.0,
    costStart: 3.53,
    costNow: 3.75,
    fcStart: 0.2353,
    fcNow: 0.25,
    fcTarget: 0.23,
    marginUnit: 11.25,
    marginTotal: 4770,
    yieldGr: 350,
    portions: 1,
    ingredients: [
      { id: 'spaghetti', name: 'Spaghetti', g: 130, pricePerKg: 2.4, costNow: 0.31, prevCost: 0.31, delta: 0, status: 'ok' },
      { id: 'guanciale', name: 'Guanciale', g: 90, pricePerKg: 14.0, costNow: 1.26, prevCost: 1.13, delta: 0.12, status: 'critical' },
      { id: 'pecorino', name: 'Pecorino Romano DOP', g: 58, pricePerKg: 18.5, costNow: 1.07, prevCost: 1.04, delta: 0.028, status: 'ok' },
      { id: 'uova', name: 'Uova (tuorli)', g: null, qty: 3, unit: 'cad', pricePerKg: 0.32, costNow: 0.96, prevCost: 0.90, delta: 0.067, status: 'attention' },
      { id: 'pepe', name: 'Pepe nero macinato', g: 2, pricePerKg: 42.0, costNow: 0.08, prevCost: 0.08, delta: 0, status: 'ok' },
      { id: 'olio', name: 'Olio EVO', g: 7.5, pricePerKg: 8.0, costNow: 0.06, prevCost: 0.06, delta: 0, status: 'ok' },
      { id: 'sale', name: 'Sale grosso', g: 8, pricePerKg: 1.2, costNow: 0.01, prevCost: 0.01, delta: 0, status: 'ok' },
    ],
  },

  recipe_ragu: {
    id: 'ragu', name: 'Ragù Bolognese', cat: 'Primi', cls: 'star',
    sold: 388, price: 14.0, costStart: 2.94, costNow: 2.94,
    fcStart: 0.21, fcNow: 0.21, fcTarget: 0.23,
    marginUnit: 11.06, marginTotal: 4291, yieldGr: 516, portions: 1,
    ingredients: [
      { id: 'tagliatelle-uovo', name: 'Tagliatelle all’uovo', g: 126, pricePerKg: 3.8, costNow: 0.48, prevCost: 0.48, delta: 0.0, status: 'ok' },
      { id: 'macinato-manzo', name: 'Macinato di manzo', g: 95, pricePerKg: 9.8, costNow: 0.92, prevCost: 0.92, delta: 0.0, status: 'ok' },
      { id: 'macinato-maiale', name: 'Macinato di maiale', g: 63, pricePerKg: 8.4, costNow: 0.53, prevCost: 0.53, delta: 0.0, status: 'ok' },
      { id: 'passata-pomodoro', name: 'Passata di pomodoro', g: 105, pricePerKg: 2.2, costNow: 0.23, prevCost: 0.23, delta: 0.0, status: 'ok' },
      { id: 'carota', name: 'Carota', g: 21, pricePerKg: 1.4, costNow: 0.03, prevCost: 0.03, delta: 0.0, status: 'ok' },
      { id: 'sedano', name: 'Sedano', g: 16, pricePerKg: 1.6, costNow: 0.03, prevCost: 0.03, delta: 0.0, status: 'ok' },
      { id: 'cipolla', name: 'Cipolla', g: 26, pricePerKg: 1.2, costNow: 0.03, prevCost: 0.03, delta: 0.0, status: 'ok' },
      { id: 'vino-rosso', name: 'Vino rosso', g: 32, pricePerKg: 6.5, costNow: 0.21, prevCost: 0.21, delta: 0.0, status: 'ok' },
      { id: 'parmigiano-reggiano', name: 'Parmigiano Reggiano', g: 16, pricePerKg: 24.0, costNow: 0.38, prevCost: 0.38, delta: 0.0, status: 'ok' },
      { id: 'olio-evo', name: 'Olio EVO', g: 11, pricePerKg: 8.0, costNow: 0.09, prevCost: 0.09, delta: 0.0, status: 'ok' },
      { id: 'sale-grosso', name: 'Sale grosso', g: 5, pricePerKg: 1.2, costNow: 0.01, prevCost: 0.01, delta: 0.0, status: 'ok' },
    ],
  },

  recipe_trapanese: {
    id: 'trapanese', name: 'Pasta alla Trapanese', cat: 'Primi', cls: 'star',
    sold: 312, price: 13.5, costStart: 2.7, costNow: 2.7,
    fcStart: 0.2, fcNow: 0.2, fcTarget: 0.23,
    marginUnit: 10.8, marginTotal: 3370, yieldGr: 404, portions: 1,
    ingredients: [
      { id: 'spaghetti', name: 'Spaghetti', g: 146, pricePerKg: 2.4, costNow: 0.35, prevCost: 0.35, delta: 0.0, status: 'ok' },
      { id: 'datterini', name: 'Pomodorini datterini', g: 135, pricePerKg: 4.5, costNow: 0.61, prevCost: 0.61, delta: 0.0, status: 'ok' },
      { id: 'mandorle', name: 'Mandorle pelate', g: 28, pricePerKg: 16.0, costNow: 0.45, prevCost: 0.45, delta: 0.0, status: 'ok' },
      { id: 'burrata', name: 'Burrata di Andria', g: 45, pricePerKg: 14.5, costNow: 0.63, prevCost: 0.63, delta: 0.0, status: 'ok' },
      { id: 'basilico', name: 'Basilico fresco', g: 9, pricePerKg: 18.0, costNow: 0.16, prevCost: 0.16, delta: 0.0, status: 'ok' },
      { id: 'aglio', name: 'Aglio', g: 6, pricePerKg: 6.0, costNow: 0.04, prevCost: 0.04, delta: 0.0, status: 'ok' },
      { id: 'parmigiano-reggiano', name: 'Parmigiano Reggiano', g: 14, pricePerKg: 24.0, costNow: 0.34, prevCost: 0.34, delta: 0.0, status: 'ok' },
      { id: 'olio-evo', name: 'Olio EVO', g: 14, pricePerKg: 8.0, costNow: 0.11, prevCost: 0.11, delta: 0.0, status: 'ok' },
      { id: 'sale-grosso', name: 'Sale grosso', g: 7, pricePerKg: 1.2, costNow: 0.01, prevCost: 0.01, delta: 0.0, status: 'ok' },
    ],
  },

  recipe_polpette: {
    id: 'polpette', name: 'Pasta con Polpette', cat: 'Primi', cls: 'plowhorse',
    sold: 358, price: 12.0, costStart: 3.36, costNow: 3.36,
    fcStart: 0.28, fcNow: 0.28, fcTarget: 0.23,
    marginUnit: 8.64, marginTotal: 3093, yieldGr: 638, portions: 1,
    ingredients: [
      { id: 'spaghetti', name: 'Spaghetti', g: 180, pricePerKg: 2.4, costNow: 0.43, prevCost: 0.43, delta: 0.0, status: 'ok' },
      { id: 'macinato-manzo', name: 'Macinato di manzo', g: 125, pricePerKg: 9.8, costNow: 1.22, prevCost: 1.22, delta: 0.0, status: 'ok' },
      { id: 'macinato-maiale', name: 'Macinato di maiale', g: 62, pricePerKg: 8.4, costNow: 0.52, prevCost: 0.52, delta: 0.0, status: 'ok' },
      { id: 'passata-pomodoro', name: 'Passata di pomodoro', g: 153, pricePerKg: 2.2, costNow: 0.34, prevCost: 0.34, delta: 0.0, status: 'ok' },
      { id: 'pane-raffermo', name: 'Pane raffermo', g: 35, pricePerKg: 2.0, costNow: 0.07, prevCost: 0.07, delta: 0.0, status: 'ok' },
      { id: 'latte', name: 'Latte fresco', g: 28, pricePerKg: 1.5, costNow: 0.04, prevCost: 0.04, delta: 0.0, status: 'ok' },
      { id: 'parmigiano-reggiano', name: 'Parmigiano Reggiano', g: 21, pricePerKg: 24.0, costNow: 0.5, prevCost: 0.5, delta: 0.0, status: 'ok' },
      { id: 'prezzemolo', name: 'Prezzemolo', g: 7, pricePerKg: 12.0, costNow: 0.08, prevCost: 0.08, delta: 0.0, status: 'ok' },
      { id: 'aglio', name: 'Aglio', g: 6, pricePerKg: 6.0, costNow: 0.04, prevCost: 0.04, delta: 0.0, status: 'ok' },
      { id: 'olio-evo', name: 'Olio EVO', g: 14, pricePerKg: 8.0, costNow: 0.11, prevCost: 0.11, delta: 0.0, status: 'ok' },
      { id: 'sale-grosso', name: 'Sale grosso', g: 7, pricePerKg: 1.2, costNow: 0.01, prevCost: 0.01, delta: 0.0, status: 'ok' },
    ],
  },

  recipe_cacio: {
    id: 'cacio', name: 'Cacio e Pepe', cat: 'Primi', cls: 'plowhorse',
    sold: 296, price: 12.5, costStart: 3.54, costNow: 3.62,
    fcStart: 0.2832, fcNow: 0.2896, fcTarget: 0.23,
    marginUnit: 8.88, marginTotal: 2628, yieldGr: 330, portions: 1,
    ingredients: [
      { id: 'pecorino', name: 'Pecorino Romano DOP', g: 161, pricePerKg: 18.5, costNow: 2.98, prevCost: 2.9, delta: 0.028, status: 'ok' },
      { id: 'spaghetti', name: 'Spaghetti', g: 150, pricePerKg: 2.4, costNow: 0.36, prevCost: 0.36, delta: 0.0, status: 'ok' },
      { id: 'pepe', name: 'Pepe nero macinato', g: 5, pricePerKg: 42.0, costNow: 0.21, prevCost: 0.21, delta: 0.0, status: 'ok' },
      { id: 'olio-evo', name: 'Olio EVO', g: 8, pricePerKg: 8.0, costNow: 0.06, prevCost: 0.06, delta: 0.0, status: 'ok' },
      { id: 'sale-grosso', name: 'Sale grosso', g: 6, pricePerKg: 1.2, costNow: 0.01, prevCost: 0.01, delta: 0.0, status: 'ok' },
    ],
  },

  recipe_fruttidimare: {
    id: 'fruttidimare', name: 'Frutti di Mare', cat: 'Primi', cls: 'puzzle',
    sold: 142, price: 22.0, costStart: 7.04, costNow: 7.74,
    fcStart: 0.32, fcNow: 0.3518, fcTarget: 0.23,
    marginUnit: 14.26, marginTotal: 2025, yieldGr: 543, portions: 1,
    ingredients: [
      { id: 'gamberi', name: 'Gamberi Rossi', g: 175, pricePerKg: 28.0, costNow: 4.9, prevCost: 4.2, delta: 0.167, status: 'critical' },
      { id: 'spaghetti', name: 'Spaghetti', g: 86, pricePerKg: 2.4, costNow: 0.21, prevCost: 0.21, delta: 0.0, status: 'ok' },
      { id: 'cozze', name: 'Cozze', g: 80, pricePerKg: 6.5, costNow: 0.52, prevCost: 0.52, delta: 0.0, status: 'ok' },
      { id: 'vongole', name: 'Vongole veraci', g: 60, pricePerKg: 14.0, costNow: 0.85, prevCost: 0.85, delta: 0.0, status: 'ok' },
      { id: 'calamari', name: 'Calamari', g: 47, pricePerKg: 16.0, costNow: 0.75, prevCost: 0.75, delta: 0.0, status: 'ok' },
      { id: 'datterini', name: 'Pomodorini datterini', g: 53, pricePerKg: 4.5, costNow: 0.24, prevCost: 0.24, delta: 0.0, status: 'ok' },
      { id: 'vino-bianco', name: 'Vino bianco', g: 20, pricePerKg: 6.0, costNow: 0.12, prevCost: 0.12, delta: 0.0, status: 'ok' },
      { id: 'aglio', name: 'Aglio', g: 4, pricePerKg: 6.0, costNow: 0.02, prevCost: 0.02, delta: 0.0, status: 'ok' },
      { id: 'prezzemolo', name: 'Prezzemolo', g: 4, pricePerKg: 12.0, costNow: 0.05, prevCost: 0.05, delta: 0.0, status: 'ok' },
      { id: 'peperoncino', name: 'Peperoncino', g: 1, pricePerKg: 14.0, costNow: 0.01, prevCost: 0.01, delta: 0.0, status: 'ok' },
      { id: 'olio-evo', name: 'Olio EVO', g: 9, pricePerKg: 8.0, costNow: 0.07, prevCost: 0.07, delta: 0.0, status: 'ok' },
      { id: 'sale-grosso', name: 'Sale grosso', g: 4, pricePerKg: 1.2, costNow: 0.0, prevCost: 0.0, delta: 0.0, status: 'ok' },
    ],
  },

  recipe_pistacchio: {
    id: 'pistacchio', name: 'Pistacchio e Gambero', cat: 'Primi', cls: 'puzzle',
    sold: 118, price: 19.5, costStart: 6.24, costNow: 7.11,
    fcStart: 0.32, fcNow: 0.3646, fcTarget: 0.23,
    marginUnit: 12.39, marginTotal: 1462, yieldGr: 430, portions: 1,
    ingredients: [
      { id: 'gamberi', name: 'Gamberi Rossi', g: 150, pricePerKg: 28.0, costNow: 4.2, prevCost: 3.6, delta: 0.167, status: 'critical' },
      { id: 'pistacchio', name: 'Pistacchio di Bronte', g: 67.5, pricePerKg: 32.0, costNow: 2.16, prevCost: 1.89, delta: 0.143, status: 'attention' },
      { id: 'spaghetti', name: 'Spaghetti', g: 137, pricePerKg: 2.4, costNow: 0.34, prevCost: 0.34, delta: 0.0, status: 'ok' },
      { id: 'panna-fresca', name: 'Panna fresca', g: 42, pricePerKg: 4.2, costNow: 0.18, prevCost: 0.18, delta: 0.0, status: 'ok' },
      { id: 'limone', name: 'Scorza di limone', g: 11, pricePerKg: 2.8, costNow: 0.03, prevCost: 0.03, delta: 0.0, status: 'ok' },
      { id: 'basilico', name: 'Basilico fresco', g: 5, pricePerKg: 18.0, costNow: 0.09, prevCost: 0.09, delta: 0.0, status: 'ok' },
      { id: 'olio-evo', name: 'Olio EVO', g: 13, pricePerKg: 8.0, costNow: 0.1, prevCost: 0.1, delta: 0.0, status: 'ok' },
      { id: 'sale-grosso', name: 'Sale grosso', g: 5, pricePerKg: 1.2, costNow: 0.01, prevCost: 0.01, delta: 0.0, status: 'ok' },
    ],
  },

  recipe_cannolo: {
    id: 'cannolo', name: 'Cannolo Siciliano', cat: 'Dolci', cls: 'dog',
    sold: 86, price: 7.5, costStart: 2.85, costNow: 2.92,
    fcStart: 0.38, fcNow: 0.3893, fcTarget: 0.23,
    marginUnit: 4.58, marginTotal: 394, yieldGr: 331, portions: 1,
    ingredients: [
      { id: 'cioccolato', name: 'Cioccolato Fondente 70%', g: 30, pricePerKg: 18.0, costNow: 0.54, prevCost: 0.51, delta: 0.059, status: 'attention' },
      { id: 'pistacchio', name: 'Granella di pistacchio', g: 10, pricePerKg: 32.0, costNow: 0.32, prevCost: 0.28, delta: 0.143, status: 'attention' },
      { id: 'scorze-cannoli', name: 'Scorze per cannoli', g: 62, pricePerKg: 12.0, costNow: 0.74, prevCost: 0.74, delta: 0.0, status: 'ok' },
      { id: 'ricotta-vaccina', name: 'Ricotta vaccina', g: 165, pricePerKg: 6.4, costNow: 1.07, prevCost: 1.07, delta: 0.0, status: 'ok' },
      { id: 'zucchero', name: 'Zucchero semolato', g: 48, pricePerKg: 1.3, costNow: 0.06, prevCost: 0.06, delta: 0.0, status: 'ok' },
      { id: 'candita', name: 'Arancia candita', g: 16, pricePerKg: 12.0, costNow: 0.19, prevCost: 0.19, delta: 0.0, status: 'ok' },
    ],
  },

  recipe_tiramisu: {
    id: 'tiramisu', name: 'Moka Tiramisù', cat: 'Dolci', cls: 'dog',
    sold: 92, price: 7.0, costStart: 2.66, costNow: 2.76,
    fcStart: 0.38, fcNow: 0.3943, fcTarget: 0.23,
    marginUnit: 4.24, marginTotal: 390, yieldGr: 223, portions: 1,
    ingredients: [
      { id: 'uova', name: 'Uova (tuorli)', g: null, qty: 2, unit: 'cad', pricePerKg: 0.32, costNow: 0.64, prevCost: 0.6, delta: 0.067, status: 'attention' },
      { id: 'cioccolato', name: 'Cioccolato Fondente 70%', g: 60, pricePerKg: 18.0, costNow: 1.08, prevCost: 1.02, delta: 0.059, status: 'attention' },
      { id: 'savoiardi', name: 'Savoiardi', g: 36, pricePerKg: 9.0, costNow: 0.32, prevCost: 0.32, delta: 0.0, status: 'ok' },
      { id: 'mascarpone', name: 'Mascarpone', g: 49, pricePerKg: 9.5, costNow: 0.48, prevCost: 0.48, delta: 0.0, status: 'ok' },
      { id: 'zucchero', name: 'Zucchero semolato', g: 15, pricePerKg: 1.3, costNow: 0.02, prevCost: 0.02, delta: 0.0, status: 'ok' },
      { id: 'caffe', name: 'Caffè macinato', g: 7, pricePerKg: 16.0, costNow: 0.11, prevCost: 0.11, delta: 0.0, status: 'ok' },
      { id: 'panna-fresca', name: 'Panna fresca', g: 18, pricePerKg: 4.2, costNow: 0.08, prevCost: 0.08, delta: 0.0, status: 'ok' },
      { id: 'cacao-amaro', name: 'Cacao amaro', g: 2, pricePerKg: 14.0, costNow: 0.03, prevCost: 0.03, delta: 0.0, status: 'ok' },
    ],
  },

  bolle: [
    { id: 'b-2604', supplier: 'Salumificio Romano', date: '18 Apr 2026', total: 549.1, items: 8, anomalies: 1, status: 'critical', confidence: 0.96, key: true },
    { id: 'b-2603', supplier: 'Mediterranea SRL', date: '17 Apr 2026', total: 547.0, items: 6, anomalies: 1, status: 'critical', confidence: 0.96 },
    { id: 'b-2602', supplier: 'Pastificio Gragnano', date: '16 Apr 2026', total: 170.4, items: 4, anomalies: 0, status: 'updated', confidence: 0.97 },
    { id: 'b-2601', supplier: 'Caseificio Tiberino', date: '15 Apr 2026', total: 309.0, items: 4, anomalies: 0, status: 'verify', confidence: 0.96 },
    { id: 'b-2600', supplier: 'Bronte DOP', date: '14 Apr 2026', total: 252.0, items: 3, anomalies: 1, status: 'critical', confidence: 0.96 },
    { id: 'b-2599', supplier: 'Agro Vesuviano', date: '12 Apr 2026', total: 163.2, items: 4, anomalies: 0, status: 'verify', confidence: 0.96 },
    { id: 'b-2598', supplier: 'Drogheria Centrale', date: '10 Apr 2026', total: 203.5, items: 6, anomalies: 0, status: 'updated', confidence: 0.97 },
    { id: 'b-2605', supplier: 'Macelleria Fratelli Bovi', date: '17 Apr 2026', total: 358.0, items: 4, anomalies: 0, status: 'updated', confidence: 0.97 },
    { id: 'b-2597', supplier: 'Ortofrutta del Mercato', date: '09 Apr 2026', total: 217.5, items: 10, anomalies: 0, status: 'updated', confidence: 0.97 },
    { id: 'b-2596', supplier: 'Frantoio Pugliese', date: '08 Apr 2026', total: 322.0, items: 3, anomalies: 0, status: 'updated', confidence: 0.97 },
    { id: 'b-2595', supplier: 'Enoteca Vinicola Laziale', date: '07 Apr 2026', total: 243.8, items: 4, anomalies: 0, status: 'updated', confidence: 0.97 },
    { id: 'b-2594', supplier: 'Forno e Pasticceria Aurora', date: '06 Apr 2026', total: 151.0, items: 5, anomalies: 0, status: 'updated', confidence: 0.97 },
    { id: 'b-2593', supplier: 'Cascina Verde', date: '05 Apr 2026', total: 222.4, items: 3, anomalies: 1, status: 'attention', confidence: 0.96 },
    { id: 'b-2592', supplier: 'Caseificio Pugliese', date: '04 Apr 2026', total: 183.5, items: 3, anomalies: 0, status: 'updated', confidence: 0.97 },
    { id: 'b-2591', supplier: 'Cacao Selva', date: '03 Apr 2026', total: 218.5, items: 4, anomalies: 1, status: 'attention', confidence: 0.96 },
    { id: 'b-2590', supplier: 'Caseificio Montelupo', date: '02 Apr 2026', total: 425.0, items: 7, anomalies: 0, status: 'updated', confidence: 0.97 },
    { id: 'b-2589', supplier: 'Distribuzione Bevande Lazio', date: '11 Apr 2026', total: 445.2, items: 6, anomalies: 0, status: 'updated', confidence: 0.98 },
  ],

  bollaDetails: {
    'b-2604': { id: 'b-2604', supplier: 'Salumificio Romano', supplierVat: 'P.IVA 03142850581', address: 'Via dei Macelli 12, Roma', date: '18 Aprile 2026', docNumber: 'DDT 2026/0428', total: 549.1, confidence: 0.96, status: 'critical', rows: [
      { id: 1, name: 'Guanciale stagionato', qty: 8, unit: 'kg', expected: 12.5, detected: 14.0, delta: 0.12, conf: 0.94, status: 'up', linked: 'guanciale' },
      { id: 2, name: 'Pancetta arrotolata', qty: 4, unit: 'kg', expected: 11.2, detected: 11.4, delta: 0.018, conf: 0.95, status: 'verify', linked: null },
      { id: 3, name: 'Salame Felino DOP', qty: 3, unit: 'kg', expected: 22.0, detected: 22.0, delta: 0, conf: 0.97, status: 'ok', linked: null },
      { id: 4, name: 'Coppa di Parma', qty: 2, unit: 'kg', expected: 26.5, detected: 26.5, delta: 0, conf: 0.97, status: 'ok', linked: null },
      { id: 5, name: 'Prosciutto crudo 24m', qty: 2.5, unit: 'kg', expected: 32.0, detected: 32.2, delta: 0.006, conf: 0.95, status: 'ok', linked: null },
      { id: 6, name: 'Mortadella Bologna IGP', qty: 5, unit: 'kg', expected: 14.8, detected: 14.8, delta: 0, conf: 0.97, status: 'ok', linked: null },
      { id: 7, name: 'Lardo di Colonnata', qty: 1.5, unit: 'kg', expected: 28.0, detected: 28.0, delta: 0, conf: 0.97, status: 'ok', linked: null },
      { id: 8, name: 'Bresaola della Valtellina', qty: 2, unit: 'kg', expected: 38.0, detected: 38.0, delta: 0, conf: 0.97, status: 'ok', linked: null },
    ] },
    'b-2603': { id: 'b-2603', supplier: 'Mediterranea SRL', supplierVat: 'P.IVA 02998740638', address: 'Banchina del Porto 4, Anzio', date: '17 Aprile 2026', docNumber: 'DDT 2026/0415', total: 547.0, confidence: 0.96, status: 'critical', rows: [
      { id: 1, name: 'Gamberi Rossi', qty: 6, unit: 'kg', expected: 24.0, detected: 28.0, delta: 0.167, conf: 0.94, status: 'up', linked: 'gamberi' },
      { id: 2, name: 'Cozze', qty: 15, unit: 'kg', expected: 6.5, detected: 6.5, delta: 0.0, conf: 0.97, status: 'ok', linked: 'cozze' },
      { id: 3, name: 'Vongole veraci', qty: 8, unit: 'kg', expected: 14.0, detected: 14.0, delta: 0.0, conf: 0.97, status: 'ok', linked: 'vongole' },
      { id: 4, name: 'Calamari', qty: 6, unit: 'kg', expected: 16.0, detected: 16.0, delta: 0.0, conf: 0.97, status: 'ok', linked: 'calamari' },
      { id: 5, name: 'Polpo fresco', qty: 3, unit: 'kg', expected: 14.5, detected: 14.5, delta: 0, conf: 0.97, status: 'ok', linked: null },
      { id: 6, name: 'Seppie', qty: 2.5, unit: 'kg', expected: 12.0, detected: 12.0, delta: 0, conf: 0.97, status: 'ok', linked: null },
    ] },
    'b-2602': { id: 'b-2602', supplier: 'Pastificio Gragnano', supplierVat: 'P.IVA 04217650651', address: 'Via Roma 88, Gragnano', date: '16 Aprile 2026', docNumber: 'DDT 2026/0402', total: 170.4, confidence: 0.97, status: 'updated', rows: [
      { id: 1, name: 'Spaghetti', qty: 30, unit: 'kg', expected: 2.4, detected: 2.4, delta: 0.0, conf: 0.97, status: 'ok', linked: 'spaghetti' },
      { id: 2, name: 'Tagliatelle all’uovo', qty: 12, unit: 'kg', expected: 3.8, detected: 3.8, delta: 0.0, conf: 0.97, status: 'ok', linked: 'tagliatelle-uovo' },
      { id: 3, name: 'Paccheri di Gragnano IGP', qty: 10, unit: 'kg', expected: 3.2, detected: 3.2, delta: 0, conf: 0.97, status: 'ok', linked: null },
      { id: 4, name: 'Mezze maniche', qty: 8, unit: 'kg', expected: 2.6, detected: 2.6, delta: 0, conf: 0.97, status: 'ok', linked: null },
    ] },
    'b-2601': { id: 'b-2601', supplier: 'Caseificio Tiberino', supplierVat: 'P.IVA 06554320581', address: 'Via della Campagna 5, Rieti', date: '15 Aprile 2026', docNumber: 'DDT 2026/0388', total: 309.0, confidence: 0.96, status: 'verify', rows: [
      { id: 1, name: 'Pecorino Romano DOP', qty: 8, unit: 'kg', expected: 18.0, detected: 18.5, delta: 0.028, conf: 0.95, status: 'verify', linked: 'pecorino' },
      { id: 2, name: 'Caciotta romana', qty: 4, unit: 'kg', expected: 12.5, detected: 12.5, delta: 0, conf: 0.97, status: 'ok', linked: null },
      { id: 3, name: 'Ricotta di pecora', qty: 5, unit: 'kg', expected: 7.8, detected: 7.8, delta: 0, conf: 0.97, status: 'ok', linked: null },
      { id: 4, name: 'Pecorino stagionato 12m', qty: 3, unit: 'kg', expected: 24.0, detected: 24.0, delta: 0, conf: 0.97, status: 'ok', linked: null },
    ] },
    'b-2600': { id: 'b-2600', supplier: 'Bronte DOP', supplierVat: 'P.IVA 05123980871', address: 'Corso Umberto 140, Bronte', date: '14 Aprile 2026', docNumber: 'DDT 2026/0371', total: 252.0, confidence: 0.96, status: 'critical', rows: [
      { id: 1, name: 'Pistacchio di Bronte', qty: 3, unit: 'kg', expected: 28.0, detected: 32.0, delta: 0.143, conf: 0.94, status: 'up', linked: 'pistacchio' },
      { id: 2, name: 'Mandorle pelate', qty: 5, unit: 'kg', expected: 16.0, detected: 16.0, delta: 0.0, conf: 0.97, status: 'ok', linked: 'mandorle' },
      { id: 3, name: 'Granella di pistacchio', qty: 2, unit: 'kg', expected: 38.0, detected: 38.0, delta: 0, conf: 0.97, status: 'ok', linked: null },
    ] },
    'b-2599': { id: 'b-2599', supplier: 'Agro Vesuviano', supplierVat: 'P.IVA 07811230632', address: 'Via Vesuvio 23, San Sebastiano', date: '12 Aprile 2026', docNumber: 'DDT 2026/0356', total: 163.2, confidence: 0.96, status: 'verify', rows: [
      { id: 1, name: 'Pomodori San Marzano', qty: 12, unit: 'kg', expected: 3.1, detected: 3.2, delta: 0.032, conf: 0.95, status: 'verify', linked: 'sanmarzano' },
      { id: 2, name: 'Passata di pomodoro', qty: 24, unit: 'kg', expected: 2.2, detected: 2.2, delta: 0.0, conf: 0.97, status: 'ok', linked: 'passata-pomodoro' },
      { id: 3, name: 'Pomodori pelati', qty: 18, unit: 'kg', expected: 2.4, detected: 2.4, delta: 0, conf: 0.97, status: 'ok', linked: null },
      { id: 4, name: 'Datterino giallo conserva', qty: 6, unit: 'kg', expected: 4.8, detected: 4.8, delta: 0, conf: 0.97, status: 'ok', linked: null },
    ] },
    'b-2598': { id: 'b-2598', supplier: 'Drogheria Centrale', supplierVat: 'P.IVA 01122334455', address: 'Via del Commercio 9, Roma', date: '10 Aprile 2026', docNumber: 'DDT 2026/0339', total: 203.5, confidence: 0.97, status: 'updated', rows: [
      { id: 1, name: 'Pepe nero in grani', qty: 1, unit: 'kg', expected: 42.0, detected: 42.0, delta: 0.0, conf: 0.97, status: 'ok', linked: 'pepe' },
      { id: 2, name: 'Sale grosso', qty: 10, unit: 'kg', expected: 1.2, detected: 1.2, delta: 0.0, conf: 0.97, status: 'ok', linked: 'sale-grosso' },
      { id: 3, name: 'Zucchero semolato', qty: 15, unit: 'kg', expected: 1.3, detected: 1.3, delta: 0.0, conf: 0.97, status: 'ok', linked: 'zucchero' },
      { id: 4, name: 'Cacao amaro', qty: 3, unit: 'kg', expected: 14.0, detected: 14.0, delta: 0.0, conf: 0.97, status: 'ok', linked: 'cacao-amaro' },
      { id: 5, name: 'Caffè macinato', qty: 4, unit: 'kg', expected: 16.0, detected: 16.0, delta: 0.0, conf: 0.97, status: 'ok', linked: 'caffe' },
      { id: 6, name: 'Noce moscata', qty: 0.5, unit: 'kg', expected: 48.0, detected: 48.0, delta: 0, conf: 0.97, status: 'ok', linked: null },
    ] },
    'b-2605': { id: 'b-2605', supplier: 'Macelleria Fratelli Bovi', supplierVat: 'P.IVA 08344120019', address: 'Via dei Mercati 31, Roma', date: '17 Aprile 2026', docNumber: 'DDT 2026/0410', total: 358.0, confidence: 0.97, status: 'updated', rows: [
      { id: 1, name: 'Macinato di manzo', qty: 18, unit: 'kg', expected: 9.8, detected: 9.8, delta: 0.0, conf: 0.97, status: 'ok', linked: 'macinato-manzo' },
      { id: 2, name: 'Macinato di maiale', qty: 12, unit: 'kg', expected: 8.4, detected: 8.4, delta: 0.0, conf: 0.97, status: 'ok', linked: 'macinato-maiale' },
      { id: 3, name: 'Pancetta a cubetti', qty: 4, unit: 'kg', expected: 9.2, detected: 9.2, delta: 0, conf: 0.97, status: 'ok', linked: null },
      { id: 4, name: 'Salsiccia di maiale', qty: 5, unit: 'kg', expected: 8.8, detected: 8.8, delta: 0, conf: 0.97, status: 'ok', linked: null },
    ] },
    'b-2597': { id: 'b-2597', supplier: 'Ortofrutta del Mercato', supplierVat: 'P.IVA 09455230028', address: 'Mercato Generale, pad. 7, Roma', date: '09 Aprile 2026', docNumber: 'DDT 2026/0322', total: 217.5, confidence: 0.97, status: 'updated', rows: [
      { id: 1, name: 'Carote', qty: 10, unit: 'kg', expected: 1.4, detected: 1.4, delta: 0.0, conf: 0.97, status: 'ok', linked: 'carota' },
      { id: 2, name: 'Sedano', qty: 6, unit: 'kg', expected: 1.6, detected: 1.6, delta: 0.0, conf: 0.97, status: 'ok', linked: 'sedano' },
      { id: 3, name: 'Cipolla dorata', qty: 10, unit: 'kg', expected: 1.2, detected: 1.2, delta: 0.0, conf: 0.97, status: 'ok', linked: 'cipolla' },
      { id: 4, name: 'Aglio', qty: 3, unit: 'kg', expected: 6.0, detected: 6.0, delta: 0.0, conf: 0.97, status: 'ok', linked: 'aglio' },
      { id: 5, name: 'Basilico fresco', qty: 2, unit: 'kg', expected: 18.0, detected: 18.0, delta: 0.0, conf: 0.97, status: 'ok', linked: 'basilico' },
      { id: 6, name: 'Prezzemolo', qty: 2, unit: 'kg', expected: 12.0, detected: 12.0, delta: 0.0, conf: 0.97, status: 'ok', linked: 'prezzemolo' },
      { id: 7, name: 'Pomodorini datterini', qty: 12, unit: 'kg', expected: 4.5, detected: 4.5, delta: 0.0, conf: 0.97, status: 'ok', linked: 'datterini' },
      { id: 8, name: 'Limoni', qty: 8, unit: 'kg', expected: 2.8, detected: 2.8, delta: 0.0, conf: 0.97, status: 'ok', linked: 'limone' },
      { id: 9, name: 'Peperoncino fresco', qty: 1, unit: 'kg', expected: 14.0, detected: 14.0, delta: 0.0, conf: 0.97, status: 'ok', linked: 'peperoncino' },
      { id: 10, name: 'Rucola', qty: 1.5, unit: 'kg', expected: 9.0, detected: 9.0, delta: 0, conf: 0.97, status: 'ok', linked: null },
    ] },
    'b-2596': { id: 'b-2596', supplier: 'Frantoio Pugliese', supplierVat: 'P.IVA 03677450724', address: 'SP 231 km 4, Andria', date: '08 Aprile 2026', docNumber: 'DDT 2026/0310', total: 322.0, confidence: 0.97, status: 'updated', rows: [
      { id: 1, name: 'Olio extravergine di oliva', qty: 24, unit: 'l', expected: 8.0, detected: 8.0, delta: 0.0, conf: 0.97, status: 'ok', linked: 'olio-evo' },
      { id: 2, name: 'Olio EVO biologico', qty: 8, unit: 'l', expected: 11.0, detected: 11.0, delta: 0, conf: 0.97, status: 'ok', linked: null },
      { id: 3, name: 'Olive taggiasche', qty: 3, unit: 'kg', expected: 14.0, detected: 14.0, delta: 0, conf: 0.97, status: 'ok', linked: null },
    ] },
    'b-2595': { id: 'b-2595', supplier: 'Enoteca Vinicola Laziale', supplierVat: 'P.IVA 04988760587', address: 'Via dei Castelli 12, Frascati', date: '07 Aprile 2026', docNumber: 'DDT 2026/0298', total: 243.8, confidence: 0.97, status: 'updated', rows: [
      { id: 1, name: 'Vino rosso da cucina', qty: 18, unit: 'l', expected: 6.5, detected: 6.5, delta: 0.0, conf: 0.97, status: 'ok', linked: 'vino-rosso' },
      { id: 2, name: 'Vino bianco da cucina', qty: 12, unit: 'l', expected: 6.0, detected: 6.0, delta: 0.0, conf: 0.97, status: 'ok', linked: 'vino-bianco' },
      { id: 3, name: 'Aceto di vino', qty: 6, unit: 'l', expected: 2.8, detected: 2.8, delta: 0, conf: 0.97, status: 'ok', linked: null },
      { id: 4, name: 'Vino Marsala', qty: 4, unit: 'l', expected: 9.5, detected: 9.5, delta: 0, conf: 0.97, status: 'ok', linked: null },
    ] },
    'b-2594': { id: 'b-2594', supplier: 'Forno e Pasticceria Aurora', supplierVat: 'P.IVA 05322190484', address: 'Via del Forno 7, Firenze', date: '06 Aprile 2026', docNumber: 'DDT 2026/0285', total: 151.0, confidence: 0.97, status: 'updated', rows: [
      { id: 1, name: 'Pane raffermo', qty: 6, unit: 'kg', expected: 2.0, detected: 2.0, delta: 0.0, conf: 0.97, status: 'ok', linked: 'pane-raffermo' },
      { id: 2, name: 'Savoiardi', qty: 5, unit: 'kg', expected: 9.0, detected: 9.0, delta: 0.0, conf: 0.97, status: 'ok', linked: 'savoiardi' },
      { id: 3, name: 'Scorze per cannoli', qty: 4, unit: 'kg', expected: 12.0, detected: 12.0, delta: 0.0, conf: 0.97, status: 'ok', linked: 'scorze-cannoli' },
      { id: 4, name: 'Pan di Spagna', qty: 3, unit: 'kg', expected: 8.0, detected: 8.0, delta: 0, conf: 0.97, status: 'ok', linked: null },
      { id: 5, name: 'Lingue di gatto', qty: 2, unit: 'kg', expected: 11.0, detected: 11.0, delta: 0, conf: 0.97, status: 'ok', linked: null },
    ] },
    'b-2593': { id: 'b-2593', supplier: 'Cascina Verde', supplierVat: 'P.IVA 06099880013', address: 'Strada Provinciale 12, Viterbo', date: '05 Aprile 2026', docNumber: 'DDT 2026/0271', total: 222.4, confidence: 0.96, status: 'attention', rows: [
      { id: 1, name: 'Uova categoria A', qty: 300, unit: 'cad', expected: 0.3, detected: 0.32, delta: 0.067, conf: 0.94, status: 'up', linked: 'uova' },
      { id: 2, name: 'Uova bio cat. A', qty: 200, unit: 'cad', expected: 0.38, detected: 0.38, delta: 0, conf: 0.97, status: 'ok', linked: null },
      { id: 3, name: 'Uova omega3', qty: 120, unit: 'cad', expected: 0.42, detected: 0.42, delta: 0, conf: 0.97, status: 'ok', linked: null },
    ] },
    'b-2592': { id: 'b-2592', supplier: 'Caseificio Pugliese', supplierVat: 'P.IVA 03988770729', address: 'Via delle Murge 18, Andria', date: '04 Aprile 2026', docNumber: 'DDT 2026/0260', total: 183.5, confidence: 0.97, status: 'updated', rows: [
      { id: 1, name: 'Burrata di Andria', qty: 6, unit: 'kg', expected: 14.5, detected: 14.5, delta: 0.0, conf: 0.97, status: 'ok', linked: 'burrata' },
      { id: 2, name: 'Stracciatella', qty: 3, unit: 'kg', expected: 13.0, detected: 13.0, delta: 0, conf: 0.97, status: 'ok', linked: null },
      { id: 3, name: 'Mozzarella di bufala', qty: 5, unit: 'kg', expected: 11.5, detected: 11.5, delta: 0, conf: 0.97, status: 'ok', linked: null },
    ] },
    'b-2591': { id: 'b-2591', supplier: 'Cacao Selva', supplierVat: 'P.IVA 02755430966', address: 'Via Industria 4, Monza', date: '03 Aprile 2026', docNumber: 'DDT 2026/0248', total: 218.5, confidence: 0.96, status: 'attention', rows: [
      { id: 1, name: 'Cioccolato Fondente 70%', qty: 5, unit: 'kg', expected: 17.0, detected: 18.0, delta: 0.059, conf: 0.94, status: 'up', linked: 'cioccolato' },
      { id: 2, name: 'Arancia candita', qty: 2, unit: 'kg', expected: 12.0, detected: 12.0, delta: 0.0, conf: 0.97, status: 'ok', linked: 'candita' },
      { id: 3, name: 'Cacao in polvere', qty: 3, unit: 'kg', expected: 13.5, detected: 13.5, delta: 0, conf: 0.97, status: 'ok', linked: null },
      { id: 4, name: 'Cioccolato al latte', qty: 4, unit: 'kg', expected: 16.0, detected: 16.0, delta: 0, conf: 0.97, status: 'ok', linked: null },
    ] },
    'b-2590': { id: 'b-2590', supplier: 'Caseificio Montelupo', supplierVat: 'P.IVA 04789260487', address: 'Via delle Colline 18, Montelupo Fiorentino', date: '02 Aprile 2026', docNumber: 'DDT 2026/0231', total: 425.0, confidence: 0.97, status: 'updated', rows: [
      { id: 1, name: 'Parmigiano Reggiano 24 mesi', qty: 5, unit: 'kg', expected: 24.0, detected: 24.0, delta: 0.0, conf: 0.97, status: 'ok', linked: 'parmigiano-reggiano' },
      { id: 2, name: 'Mozzarella fiordilatte', qty: 12, unit: 'kg', expected: 8.2, detected: 8.2, delta: 0.0, conf: 0.97, status: 'ok', linked: 'mozzarella-fiordilatte' },
      { id: 3, name: 'Ricotta vaccina', qty: 6, unit: 'kg', expected: 6.4, detected: 6.4, delta: 0.0, conf: 0.97, status: 'ok', linked: 'ricotta-vaccina' },
      { id: 4, name: 'Burro centrifugato', qty: 4, unit: 'kg', expected: 9.8, detected: 9.8, delta: 0.0, conf: 0.97, status: 'ok', linked: 'burro-centrifugato' },
      { id: 5, name: 'Panna fresca', qty: 10, unit: 'l', expected: 4.2, detected: 4.2, delta: 0.0, conf: 0.97, status: 'ok', linked: 'panna-fresca' },
      { id: 6, name: 'Mascarpone', qty: 6, unit: 'kg', expected: 9.5, detected: 9.5, delta: 0.0, conf: 0.97, status: 'ok', linked: 'mascarpone' },
      { id: 7, name: 'Latte fresco', qty: 20, unit: 'l', expected: 1.5, detected: 1.5, delta: 0.0, conf: 0.97, status: 'ok', linked: 'latte' },
    ] },
    'b-2589': { id: 'b-2589', supplier: 'Distribuzione Bevande Lazio', supplierVat: 'P.IVA 06778230586', address: 'Via dei Magazzini 22, Roma', date: '11 Aprile 2026', docNumber: 'DDT 2026/0364', total: 445.2, confidence: 0.98, status: 'updated', rows: [
      { id: 1, name: 'Acqua naturale 75cl', qty: 120, unit: 'bott', expected: 0.35, detected: 0.35, delta: 0.0, conf: 0.98, status: 'ok', linked: 'bev-acqua-naturale' },
      { id: 2, name: 'Acqua frizzante 75cl', qty: 96, unit: 'bott', expected: 0.4, detected: 0.4, delta: 0.0, conf: 0.98, status: 'ok', linked: 'bev-acqua-frizzante' },
      { id: 3, name: 'Coca Cola 33cl', qty: 72, unit: 'bott', expected: 0.55, detected: 0.55, delta: 0.0, conf: 0.98, status: 'ok', linked: 'bev-coca-cola' },
      { id: 4, name: 'Birra bionda 33cl', qty: 96, unit: 'bott', expected: 0.95, detected: 0.95, delta: 0.0, conf: 0.98, status: 'ok', linked: 'bev-birra-bionda' },
      { id: 5, name: 'Prosecco (calice)', qty: 60, unit: 'cal', expected: 0.9, detected: 0.9, delta: 0.0, conf: 0.98, status: 'ok', linked: 'bev-prosecco' },
      { id: 6, name: 'Valpolicella 75cl', qty: 24, unit: 'bott', expected: 7.5, detected: 7.5, delta: 0.0, conf: 0.98, status: 'ok', linked: 'bev-valpolicella' },
    ] },
  },

  // Demo bolla importabile (NON presente nella lista finché l'utente non la importa)
  bollaImport: {
    fileName: 'DDT_Caseificio_Montelupo_2026_0712.pdf',
    bolla: { id: 'b-2606', supplier: 'Caseificio Montelupo', date: '29 Apr 2026', total: 504.00, items: 6, anomalies: 3, status: 'attention', confidence: 0.95 },
    detail: {
      id: 'b-2606',
      supplier: 'Caseificio Montelupo',
      supplierVat: 'P.IVA 04789260487',
      address: 'Via delle Colline 18, Montelupo Fiorentino',
      date: '29 Aprile 2026',
      docNumber: 'DDT 2026/0712',
      total: 504.00,
      confidence: 0.95,
      status: 'attention',
      rows: [
        { id: 1, name: 'Pecorino Romano DOP', qty: 8, unit: 'kg', expected: 18.50, detected: 19.90, delta: 0.076, conf: 0.96, status: 'up', linked: 'pecorino' },
        { id: 2, name: 'Parmigiano Reggiano 24 mesi', qty: 5, unit: 'kg', expected: 24.00, detected: 24.00, delta: 0, conf: 0.98, status: 'ok', linked: 'parmigiano-reggiano' },
        { id: 3, name: 'Mozzarella fiordilatte', qty: 12, unit: 'kg', expected: 8.20, detected: 8.60, delta: 0.049, conf: 0.94, status: 'verify', linked: 'mozzarella-fiordilatte' },
        { id: 4, name: 'Ricotta vaccina', qty: 6, unit: 'kg', expected: 6.40, detected: 6.40, delta: 0, conf: 0.97, status: 'ok', linked: 'ricotta-vaccina' },
        { id: 5, name: 'Burro centrifugato', qty: 4, unit: 'kg', expected: 9.80, detected: 10.30, delta: 0.051, conf: 0.93, status: 'verify', linked: 'burro-centrifugato' },
        { id: 6, name: 'Panna fresca', qty: 10, unit: 'l', expected: 4.20, detected: 4.20, delta: 0, conf: 0.98, status: 'ok', linked: 'panna-fresca' },
      ],
    },
  },

  magazzino: [
    { id: 'guanciale', name: 'Guanciale', cat: 'Salumi', price: 14.0, unit: 'kg', stock: 7.2, min: 3.0, value: 100.8, delta: 0.12, status: 'ok' },
    { id: 'gamberi', name: 'Gamberi Rossi', cat: 'Pesce', price: 28.0, unit: 'kg', stock: 1.8, min: 2.0, value: 50.4, delta: 0.167, status: 'low' },
    { id: 'pistacchio', name: 'Pistacchio di Bronte', cat: 'Frutta secca', price: 32.0, unit: 'kg', stock: 0.9, min: 1.5, value: 28.8, delta: 0.143, status: 'low' },
    { id: 'uova', name: 'Uova categoria A', cat: 'Latticini', price: 0.32, unit: 'cad', stock: 240, min: 120, value: 76.8, delta: 0.067, status: 'ok' },
    { id: 'cioccolato', name: 'Cioccolato Fondente 70%', cat: 'Pasticceria', price: 18.0, unit: 'kg', stock: 1.2, min: 1.0, value: 21.6, delta: 0.059, status: 'ok' },
    { id: 'pecorino', name: 'Pecorino Romano DOP', cat: 'Formaggi', price: 18.5, unit: 'kg', stock: 4.1, min: 2.0, value: 75.85, delta: 0.028, status: 'ok' },
    { id: 'pepe', name: 'Pepe nero in grani', cat: 'Spezie', price: 42.0, unit: 'kg', stock: 0.6, min: 0.5, value: 25.2, delta: 0.0, status: 'ok' },
    { id: 'sanmarzano', name: 'Pomodori San Marzano', cat: 'Conserve', price: 3.2, unit: 'kg', stock: 12, min: 8, value: 38.4, delta: 0.032, status: 'ok' },
    { id: 'spaghetti', name: 'Spaghetti', cat: 'Pasta secca', price: 2.4, unit: 'kg', stock: 18, min: 10, value: 43.2, delta: 0.0, status: 'ok' },
    { id: 'parmigiano-reggiano', name: 'Parmigiano Reggiano 24 mesi', cat: 'Formaggi', price: 24.0, unit: 'kg', stock: 5.5, min: 2.0, value: 132.0, delta: 0.0, status: 'ok' },
    { id: 'burrata', name: 'Burrata di Andria', cat: 'Latticini', price: 14.5, unit: 'kg', stock: 3.5, min: 2.0, value: 50.75, delta: 0.0, status: 'ok' },
    { id: 'mozzarella-fiordilatte', name: 'Mozzarella fiordilatte', cat: 'Latticini', price: 8.2, unit: 'kg', stock: 6.0, min: 3.0, value: 49.2, delta: 0.0, status: 'ok' },
    { id: 'ricotta-vaccina', name: 'Ricotta vaccina', cat: 'Latticini', price: 6.4, unit: 'kg', stock: 4.0, min: 2.0, value: 25.6, delta: 0.0, status: 'ok' },
    { id: 'burro-centrifugato', name: 'Burro centrifugato', cat: 'Latticini', price: 9.8, unit: 'kg', stock: 3.2, min: 1.5, value: 31.36, delta: 0.0, status: 'ok' },
    { id: 'panna-fresca', name: 'Panna fresca', cat: 'Latticini', price: 4.2, unit: 'l', stock: 7.0, min: 3.0, value: 29.4, delta: 0.0, status: 'ok' },
    { id: 'olio-evo', name: 'Olio extravergine di oliva', cat: 'Olio', price: 8.0, unit: 'l', stock: 22, min: 10, value: 176.0, delta: 0.0, status: 'ok' },
    { id: 'sale-grosso', name: 'Sale grosso', cat: 'Spezie', price: 1.2, unit: 'kg', stock: 14, min: 5, value: 16.8, delta: 0.0, status: 'ok' },
    { id: 'tagliatelle-uovo', name: 'Tagliatelle all’uovo', cat: 'Pasta fresca', price: 3.8, unit: 'kg', stock: 8.0, min: 3.0, value: 30.4, delta: 0.0, status: 'ok' },
    { id: 'passata-pomodoro', name: 'Passata di pomodoro', cat: 'Conserve', price: 2.2, unit: 'kg', stock: 20, min: 8, value: 44.0, delta: 0.0, status: 'ok' },
    { id: 'pane-raffermo', name: 'Pane raffermo', cat: 'Panetteria', price: 2.0, unit: 'kg', stock: 2.5, min: 1.0, value: 5.0, delta: 0.0, status: 'ok' },
    { id: 'macinato-manzo', name: 'Macinato di manzo', cat: 'Carni', price: 9.8, unit: 'kg', stock: 9.0, min: 4.0, value: 88.2, delta: 0.0, status: 'ok' },
    { id: 'macinato-maiale', name: 'Macinato di maiale', cat: 'Carni', price: 8.4, unit: 'kg', stock: 6.5, min: 3.0, value: 54.6, delta: 0.0, status: 'ok' },
    { id: 'carota', name: 'Carota', cat: 'Ortofrutta', price: 1.4, unit: 'kg', stock: 8.0, min: 3.0, value: 11.2, delta: 0.0, status: 'ok' },
    { id: 'sedano', name: 'Sedano', cat: 'Ortofrutta', price: 1.6, unit: 'kg', stock: 4.5, min: 2.0, value: 7.2, delta: 0.0, status: 'ok' },
    { id: 'cipolla', name: 'Cipolla dorata', cat: 'Ortofrutta', price: 1.2, unit: 'kg', stock: 9.0, min: 3.0, value: 10.8, delta: 0.0, status: 'ok' },
    { id: 'aglio', name: 'Aglio', cat: 'Ortofrutta', price: 6.0, unit: 'kg', stock: 2.0, min: 0.8, value: 12.0, delta: 0.0, status: 'ok' },
    { id: 'basilico', name: 'Basilico fresco', cat: 'Ortofrutta', price: 18.0, unit: 'kg', stock: 0.3, min: 0.4, value: 5.4, delta: 0.0, status: 'low' },
    { id: 'prezzemolo', name: 'Prezzemolo', cat: 'Ortofrutta', price: 12.0, unit: 'kg', stock: 1.0, min: 0.4, value: 12.0, delta: 0.0, status: 'ok' },
    { id: 'datterini', name: 'Pomodorini datterini', cat: 'Ortofrutta', price: 4.5, unit: 'kg', stock: 10.0, min: 4.0, value: 45.0, delta: 0.0, status: 'ok' },
    { id: 'limone', name: 'Limoni', cat: 'Ortofrutta', price: 2.8, unit: 'kg', stock: 5.5, min: 2.0, value: 15.4, delta: 0.0, status: 'ok' },
    { id: 'peperoncino', name: 'Peperoncino fresco', cat: 'Ortofrutta', price: 14.0, unit: 'kg', stock: 0.8, min: 0.3, value: 11.2, delta: 0.0, status: 'ok' },
    { id: 'mandorle', name: 'Mandorle pelate', cat: 'Frutta secca', price: 16.0, unit: 'kg', stock: 4.0, min: 1.5, value: 64.0, delta: 0.0, status: 'ok' },
    { id: 'vino-rosso', name: 'Vino rosso da cucina', cat: 'Cantina', price: 6.5, unit: 'l', stock: 14.0, min: 6.0, value: 91.0, delta: 0.0, status: 'ok' },
    { id: 'vino-bianco', name: 'Vino bianco da cucina', cat: 'Cantina', price: 6.0, unit: 'l', stock: 9.0, min: 4.0, value: 54.0, delta: 0.0, status: 'ok' },
    { id: 'zucchero', name: 'Zucchero semolato', cat: 'Drogheria', price: 1.3, unit: 'kg', stock: 16, min: 5, value: 20.8, delta: 0.0, status: 'ok' },
    { id: 'cacao-amaro', name: 'Cacao amaro', cat: 'Drogheria', price: 14.0, unit: 'kg', stock: 2.5, min: 1.0, value: 35.0, delta: 0.0, status: 'ok' },
    { id: 'caffe', name: 'Caffè macinato', cat: 'Drogheria', price: 16.0, unit: 'kg', stock: 3.5, min: 1.5, value: 56.0, delta: 0.0, status: 'ok' },
    { id: 'mascarpone', name: 'Mascarpone', cat: 'Latticini', price: 9.5, unit: 'kg', stock: 1.6, min: 2.0, value: 15.2, delta: 0.0, status: 'low' },
    { id: 'latte', name: 'Latte fresco', cat: 'Latticini', price: 1.5, unit: 'l', stock: 20, min: 8, value: 30.0, delta: 0.0, status: 'ok' },
    { id: 'cozze', name: 'Cozze', cat: 'Pesce', price: 6.5, unit: 'kg', stock: 2.4, min: 3.0, value: 15.6, delta: 0.0, status: 'low' },
    { id: 'vongole', name: 'Vongole veraci', cat: 'Pesce', price: 14.0, unit: 'kg', stock: 4.0, min: 2.0, value: 56.0, delta: 0.0, status: 'ok' },
    { id: 'calamari', name: 'Calamari', cat: 'Pesce', price: 16.0, unit: 'kg', stock: 5.0, min: 2.0, value: 80.0, delta: 0.0, status: 'ok' },
    { id: 'savoiardi', name: 'Savoiardi', cat: 'Pasticceria', price: 9.0, unit: 'kg', stock: 5.0, min: 2.0, value: 45.0, delta: 0.0, status: 'ok' },
    { id: 'scorze-cannoli', name: 'Scorze per cannoli', cat: 'Pasticceria', price: 12.0, unit: 'kg', stock: 4.0, min: 1.5, value: 48.0, delta: 0.0, status: 'ok' },
    { id: 'candita', name: 'Arancia candita', cat: 'Pasticceria', price: 12.0, unit: 'kg', stock: 2.0, min: 0.8, value: 24.0, delta: 0.0, status: 'ok' },
    { id: 'bev-acqua-naturale', name: 'Acqua naturale 75cl', cat: 'Acqua', price: 0.35, unit: 'bott', stock: 180, min: 60, value: 63.0, delta: 0.0, status: 'ok' },
    { id: 'bev-acqua-frizzante', name: 'Acqua frizzante 75cl', cat: 'Acqua', price: 0.4, unit: 'bott', stock: 130, min: 48, value: 52.0, delta: 0.0, status: 'ok' },
    { id: 'bev-coca-cola', name: 'Coca Cola 33cl', cat: 'Bibite', price: 0.55, unit: 'bott', stock: 90, min: 36, value: 49.5, delta: 0.0, status: 'ok' },
    { id: 'bev-birra-bionda', name: 'Birra bionda 33cl', cat: 'Birra', price: 0.95, unit: 'bott', stock: 120, min: 48, value: 114.0, delta: 0.0, status: 'ok' },
    { id: 'bev-prosecco', name: 'Prosecco (calice)', cat: 'Vino', price: 0.9, unit: 'cal', stock: 72, min: 24, value: 64.8, delta: 0.0, status: 'ok' },
    { id: 'bev-valpolicella', name: 'Valpolicella 75cl', cat: 'Vino', price: 7.5, unit: 'bott', stock: 30, min: 12, value: 225.0, delta: 0.0, status: 'ok' },
  ],

  topMargin: [
    { name: 'Pasta alla Carbonara', total: 4770, sold: 424, avg: 11.25, share: 1.0 },
    { name: 'Ragù Bolognese', total: 4291, sold: 388, avg: 11.06, share: 0.90 },
    { name: 'Pasta alla Trapanese', total: 3370, sold: 312, avg: 10.80, share: 0.71 },
    { name: 'Pasta con Polpette', total: 3093, sold: 358, avg: 8.64, share: 0.65 },
    { name: 'Cacio e Pepe', total: 2628, sold: 296, avg: 8.88, share: 0.55 },
  ],

  recentBolle: [
    { supplier: 'Salumificio Romano', date: '18 Apr', amount: 549.10, anomalies: 1, status: 'critical' },
    { supplier: 'Mediterranea SRL', date: '17 Apr', amount: 547.00, anomalies: 1, status: 'critical' },
    { supplier: 'Bronte DOP', date: '14 Apr', amount: 252.00, anomalies: 1, status: 'attention' },
    { supplier: 'Cacao Selva', date: '03 Apr', amount: 218.50, anomalies: 1, status: 'attention' },
  ],
};

// ── Personnel data model (salary-cap) ───────────────────────────────
// Il ristoratore inserisce dipendenti con mansione e costo orario aziendale.
// Il sistema calcola il salary cap dal target e le ore massime per mansione.
// Recipe detail lookup by dish id (carbonara reuses recipeCarbonara)
MOCK.recipeDetails = {
  carbonara: MOCK.recipeCarbonara,
  ragu: MOCK.recipe_ragu,
  trapanese: MOCK.recipe_trapanese,
  polpette: MOCK.recipe_polpette,
  cacio: MOCK.recipe_cacio,
  fruttidimare: MOCK.recipe_fruttidimare,
  pistacchio: MOCK.recipe_pistacchio,
  cannolo: MOCK.recipe_cannolo,
  tiramisu: MOCK.recipe_tiramisu,
};

MOCK.mansioni = ['Chef', 'Produzione pasta', 'Lavaggio', 'Sala'];

MOCK.importPreview = {
  fileName: 'Macchepasta_export_gestionale_Maggio2026.xlsx',
  fileType: 'XLSX',
  period: 'Maggio 2026',
  confidence: 0.97,
  metrics: [
    { k: 'Coperti serviti',          before: 2916,    after: 3090,    fmt: 'num'  },
    { k: 'Piatti venduti',           before: 2216,    after: 2348,    fmt: 'num'  },
    { k: 'Fatturato food',           before: 48492,   after: 51566,   fmt: 'eur'  },
    { k: 'Food cost medio',          before: 0.270,   after: 0.263,   fmt: 'pct', goodDown: true },
    { k: 'Ticket medio lordo',       before: 24.85,   after: 25.03,   fmt: 'eur2' },
    { k: 'Margine di contribuzione', before: 49259,   after: 52926,   fmt: 'eur'  },
  ],
  apply: { period: 'Maggio 2026', fatturato: 51566, coperti: 3090, perCover: 16.69 },
};


MOCK.staff = [
  { id: 'marco', nome: 'Marco Ferretti', mansione: 'Chef', reparto: 'Cucina', costoOrario: 22.00, attivo: true },
  { id: 'giorgio', nome: 'Giorgio Neri', mansione: 'Chef', reparto: 'Cucina', costoOrario: 20.00, attivo: true },
  { id: 'sofia', nome: 'Sofia Greco', mansione: 'Produzione pasta', reparto: 'Cucina', costoOrario: 16.50, attivo: true },
  { id: 'ahmed', nome: 'Ahmed Karim', mansione: 'Lavaggio', reparto: 'Cucina', costoOrario: 14.20, attivo: true },
  { id: 'giulia', nome: 'Giulia Conti', mansione: 'Sala', reparto: 'Sala', costoOrario: 15.80, attivo: true },
  { id: 'andrea', nome: 'Andrea Russo', mansione: 'Sala', reparto: 'Sala', costoOrario: 15.80, attivo: true },
  { id: 'sara', nome: 'Sara Moretti', mansione: 'Sala', reparto: 'Sala', costoOrario: 15.80, attivo: true },
];

// Apertura: servizio continuato 12:00–23:00, 7/7 → 365 giorni annui
MOCK.openingDays = 365;
MOCK.standardShiftMinutes = 400;
MOCK.openingRanges = [
  { id: 'servizio', label: 'Servizio continuato', start: '12:00', end: '23:00', enabled: true },
];

// Ripartizione del salary cap per ruolo (% budget, somma 100) + copertura minima
// coverage: 'full' (obbligatorio tutta apertura) | 'partial' (supporto) | 'config' | 'none'
MOCK.roleConfig = [
  { mansione: 'Chef', pct: 45, coverage: 'config', requiredMinManual: 870, roleType: 'config' },
  { mansione: 'Produzione pasta', pct: 5, coverage: 'partial', requiredMinManual: 129, roleType: 'support' },
  { mansione: 'Lavaggio', pct: 13, coverage: 'partial', requiredMinManual: 360, roleType: 'support' },
  { mansione: 'Sala', pct: 37, coverage: 'config', requiredMinManual: 930, roleType: 'config' },
];

// Turni operativi — editabili. Il costo del personale nasce DA QUI (bottom-up):
// ore/giorno × giorni/settimana × costo orario del ruolo (mansione).
MOCK.proposedShifts = [
  { id: 't1', reparto: 'Cucina', mansione: 'Chef', turno: 'Chef 1 (mattina)', start: '10:30', end: '15:30', ore: 5.0, giorniSett: 7, note: 'Apertura e preparazione pranzo' },
  { id: 't2', reparto: 'Cucina', mansione: 'Chef', turno: 'Chef 2', start: '15:30', end: '23:00', ore: 7.5, giorniSett: 7, note: 'Copertura pomeriggio e cena' },
  { id: 't3', reparto: 'Cucina', mansione: 'Chef', turno: 'Chef 1 (rientro)', start: '20:00', end: '22:00', ore: 2.0, giorniSett: 7, note: 'Supporto picco serale' },
  { id: 't4', reparto: 'Produzione pasta', mansione: 'Produzione pasta', turno: 'Pastaio', start: '09:30', end: '12:30', ore: 3.0, giorniSett: 5, note: 'Linea fresca · lun–ven' },
  { id: 't5', reparto: 'Lavaggio', mansione: 'Lavaggio', turno: 'Lavapiatti', start: '16:00', end: '22:00', ore: 6.0, giorniSett: 7, note: 'Ordine e pulizia cucina e sala' },
  { id: 't6', reparto: 'Sala', mansione: 'Sala', turno: 'Cameriere 1', start: '12:00', end: '15:30', ore: 3.5, giorniSett: 7, note: 'Preparazione e servizio pranzo' },
  { id: 't7', reparto: 'Sala', mansione: 'Sala', turno: 'Cameriere 2 (Andrea)', start: '13:00', end: '14:30', ore: 1.5, giorniSett: 7, note: 'Supporto pranzo' },
  { id: 't8', reparto: 'Sala', mansione: 'Sala', turno: 'Cameriere 3', start: '15:30', end: '22:00', ore: 6.5, giorniSett: 7, note: 'Servizio pomeriggio–cena' },
  { id: 't9', reparto: 'Sala', mansione: 'Sala', turno: 'Andrea (rientro)', start: '19:00', end: '23:00', ore: 4.0, giorniSett: 7, note: 'Supporto serale' },
];

// Analisi oraria per reparto (base 31 gg/mese)
MOCK.hoursByDept = [
  { reparto: 'Cucina', oreGiorno: 14.5, oreMese: 449.5 },
  { reparto: 'Sala', oreGiorno: 15.5, oreMese: 480.5 },
  { reparto: 'Lavaggio', oreGiorno: 6.0, oreMese: 186 },
  { reparto: 'Produzione pasta', oreGiorno: 2.14, oreMese: 60 },
];

// ── Personnel helpers (salary-cap model) ────────────────────────────
function calcPersonnelSalaryCap(revenueNet, targetPct) { return revenueNet * targetPct / 100; }
function calcFinancialPersonnelBudget(revenueNet, targetPct) { return calcPersonnelSalaryCap(revenueNet, targetPct); }
function calcAverageHourlyCost(employees) {
  const act = employees.filter(e => e.attivo);
  return act.length ? act.reduce((s, e) => s + e.costoOrario, 0) / act.length : 0;
}
function calcAverageHourlyCostByRole(employees, role) {
  const act = employees.filter(e => e.attivo && e.mansione === role);
  return act.length ? act.reduce((s, e) => s + e.costoOrario, 0) / act.length : 0;
}
function calcRoleBudget(totalSalaryCap, rolePct) { return totalSalaryCap * rolePct / 100; }
function calcRoleMaxHours(roleBudget, roleAvgHourly) { return roleAvgHourly ? roleBudget / roleAvgHourly : null; }
function calcRoleMaxHoursPerDay(roleMaxHours, openingDays) { return roleMaxHours == null ? null : roleMaxHours / openingDays; }
function calcTotalMaxHours(totalSalaryCap, avgHourly) { return avgHourly ? totalSalaryCap / avgHourly : 0; }
function calcTotalMaxHoursPerDay(totalMaxHours, openingDays) { return totalMaxHours / openingDays; }
function calcRoleSalaryCapTotal(roleCaps) { return roleCaps.reduce((s, r) => s + r.pct, 0); }
function validateRoleCapsSum(roleCaps) { return Math.round(calcRoleSalaryCapTotal(roleCaps)) === 100; }

// ── Time / minutes helpers (no decimal hours in UI) ─────────────────
function parseTimeToMinutes(t) { const [h, m] = String(t).split(':').map(Number); return h * 60 + m; }
function calcTimeRangeMinutes(start, end) { let d = parseTimeToMinutes(end) - parseTimeToMinutes(start); if (d < 0) d += 1440; return d; }
function calcOpeningMinutesPerDay(ranges) { return ranges.filter(r => r.enabled).reduce((s, r) => s + calcTimeRangeMinutes(r.start, r.end), 0); }
function formatMinutes(min, opts) {
  opts = opts || {};
  const r = Math.round(min);
  const sign = r < 0 ? '−' : (opts.plus && r > 0 ? '+' : '');
  const a = Math.abs(r);
  if (a < 60) return sign + a + ' min';
  const h = Math.floor(a / 60), mm = a % 60;
  return sign + h + 'h ' + String(mm).padStart(2, '0') + "'";
}

// ── Coverage helpers ────────────────────────────────────────────────
function calcDailySalaryCap(annualSalaryCap, openingDays) { return openingDays ? annualSalaryCap / openingDays : 0; }
function calcRoleDailyBudget(dailySalaryCap, rolePct) { return dailySalaryCap * rolePct / 100; }
function calcBudgetMinutesPerDay(roleDailyBudget, hourly) { return hourly ? roleDailyBudget / hourly * 60 : null; }
function calcRequiredMinutesPerDay(cfg, openingMin) {
  if (cfg.coverage === 'full') return openingMin;
  if (cfg.coverage === 'none') return 0;
  return cfg.requiredMinManual || 0; // partial | config
}
function calcRoleMinimumCostPerDay(reqMin, hourly) { return reqMin / 60 * hourly; }
// Presidio label — soglie 6h40' (400) / 10h (600) / 20h (1200)
function calcCoverageLabel(reqMin, cfg) {
  if (reqMin <= 0) return 'Non richiesto';
  if (reqMin < 400) {
    if (cfg.roleType === 'full') return 'Copertura insufficiente';
    if (cfg.roleType === 'config') return 'Presidio parziale';
    return 'Presidio parziale';
  }
  if (reqMin < 600) return '1 presidio esteso';
  if (reqMin < 1200) return '2 persone equivalenti';
  return '3 persone equivalenti';
}
function calcCoverageStatus(budgetMin, reqMin) {
  if (reqMin <= 0) return 'Non richiesto';
  if (budgetMin == null) return '—';
  return (budgetMin - reqMin) >= 0 ? 'Coperto' : 'Scoperto';
}
function validateRoleBudgetSum(roleConfig) { return Math.round(roleConfig.reduce((s, r) => s + r.pct, 0)) === 100; }

// Minimum operating personnel cost/year — independent of revenue (floor for the plan)
function calcMinimumPersonnelCostPerYear(staff, roleConfig, openingRanges, openingDays) {
  const openingMin = calcOpeningMinutesPerDay(openingRanges);
  return roleConfig.reduce((s, cfg) => {
    const hourly = calcAverageHourlyCostByRole(staff, cfg.mansione);
    const reqMin = calcRequiredMinutesPerDay(cfg, openingMin);
    return s + calcRoleMinimumCostPerDay(reqMin, hourly) * openingDays;
  }, 0);
}

// Full coverage model: budget vs required hours per role + minimum operating cost
// ctx = { revenueNetAnnual, target (%), openingDays, openingRanges }
function calcPersonnelCoverageModel(staff, roleConfig, ctx) {
  const active = staff.filter(e => e.attivo);
  const openingMinPerDay = calcOpeningMinutesPerDay(ctx.openingRanges);
  const openingMinPerYear = openingMinPerDay * ctx.openingDays;
  const salaryCapAnnual = calcPersonnelSalaryCap(ctx.revenueNetAnnual, ctx.target);
  const dailySalaryCap = calcDailySalaryCap(salaryCapAnnual, ctx.openingDays);
  const avgHourly = calcAverageHourlyCost(staff);

  const roles = roleConfig.map(cfg => {
    const hourly = calcAverageHourlyCostByRole(staff, cfg.mansione);
    const headcount = active.filter(e => e.mansione === cfg.mansione).length;
    const hasCost = hourly > 0;
    const roleDailyBudget = calcRoleDailyBudget(dailySalaryCap, cfg.pct);
    const budgetMinPerDay = hasCost ? calcBudgetMinutesPerDay(roleDailyBudget, hourly) : null;
    const requiredMinPerDay = calcRequiredMinutesPerDay(cfg, openingMinPerDay);
    const deltaMinPerDay = budgetMinPerDay == null ? null : budgetMinPerDay - requiredMinPerDay;
    const minCostPerDay = calcRoleMinimumCostPerDay(requiredMinPerDay, hourly);
    const minCostPerYear = minCostPerDay * ctx.openingDays;
    return {
      ...cfg, hourly, headcount, hasCost, roleDailyBudget, budgetMinPerDay,
      requiredMinPerDay, deltaMinPerDay, minCostPerDay, minCostPerYear,
      coverageLabel: calcCoverageLabel(requiredMinPerDay, cfg),
      status: calcCoverageStatus(budgetMinPerDay, requiredMinPerDay),
    };
  });

  const minimumCostPerDay = roles.reduce((s, r) => s + r.minCostPerDay, 0);
  const minimumCostPerYear = minimumCostPerDay * ctx.openingDays;
  const extraPersonnelCostYear = minimumCostPerYear - salaryCapAnnual;
  const totalBudgetMinPerDay = roles.reduce((s, r) => s + (r.budgetMinPerDay || 0), 0);
  const totalRequiredMinPerDay = roles.reduce((s, r) => s + r.requiredMinPerDay, 0);

  // — Recovered budget-hours data (global, on average hourly cost) —
  const salaryCapMonth = salaryCapAnnual / 12;
  const giorniMese = ctx.openingDays / 12;
  const availMinPerDay = avgHourly ? dailySalaryCap / avgHourly * 60 : 0;          // ore disponibili/giorno
  const availHoursYear = avgHourly ? salaryCapAnnual / avgHourly : 0;
  const availMinPerMonth = availHoursYear / 12 * 60;                               // ore disponibili/mese
  const redditivitaOraria = availHoursYear ? ctx.revenueNetAnnual / availHoursYear : 0; // fatturato netto / ore personale
  // Budget residuo (se dentro cap) oppure extra costo (se fuori cap)
  const residuoYear = salaryCapAnnual - minimumCostPerYear;
  const residuoDay = residuoYear / ctx.openingDays;
  const residuoMonth = residuoYear / 12;

  return {
    openingMinPerDay, openingMinPerYear, openingDays: ctx.openingDays,
    salaryCapAnnual, salaryCapMonth, dailySalaryCap, avgHourly, active, giorniMese,
    availMinPerDay, availMinPerMonth, availHoursYear, redditivitaOraria,
    roles, minimumCostPerDay, minimumCostPerYear, extraPersonnelCostYear,
    residuoYear, residuoDay, residuoMonth,
    totalBudgetMinPerDay, totalRequiredMinPerDay,
    sustainable: minimumCostPerYear <= salaryCapAnnual + 1,
    pctSum: roleConfig.reduce((s, r) => s + r.pct, 0),
    pctValid: validateRoleBudgetSum(roleConfig),
    revenueNetAnnual: ctx.revenueNetAnnual,
  };
}

// Recompute financial KPIs given a minimum personnel cost floor
function calcFinancialImpactWithMinimumPersonnelCost(M, minCost) {
  const actual = Math.max(M.salaryCap, minCost);
  const ebitda = M.fatturatoNetto - M.foodAnnuo - actual - M.strutturali;
  return {
    actualPersonnelCost: actual,
    actualPersonnelPercent: M.fatturatoNetto ? actual / M.fatturatoNetto * 100 : 0,
    extraPersonnelCost: actual - M.salaryCap,
    updatedEBITDA: ebitda,
    updatedEBITDAPercent: M.fatturatoNetto ? ebitda / M.fatturatoNetto * 100 : 0,
  };
}

// Full personnel salary-cap model.
// ctx = { revenueNetAnnual, target (%), giorni (annui) } → tutto mensilizzato.
function calcPersonnelModel(staff, capSplit, ctx) {
  const active = staff.filter(e => e.attivo);
  const salaryCapAnnual = calcPersonnelSalaryCap(ctx.revenueNetAnnual, ctx.target);
  const salaryCapMonth  = salaryCapAnnual / 12;
  const avgHourly       = calcAverageHourlyCost(staff);
  const giorniMese      = ctx.giorni / 12;

  const totalMaxHoursMonth = calcTotalMaxHours(salaryCapMonth, avgHourly);
  const totalMaxHoursDay   = calcTotalMaxHoursPerDay(totalMaxHoursMonth, giorniMese);

  const roles = capSplit.map(r => {
    const roleAvgHourly = calcAverageHourlyCostByRole(staff, r.mansione);
    const headcount = active.filter(e => e.mansione === r.mansione).length;
    const budgetMonth = calcRoleBudget(salaryCapMonth, r.pct);
    const hasCost = roleAvgHourly > 0;
    const maxHoursMonth = hasCost ? calcRoleMaxHours(budgetMonth, roleAvgHourly) : null;
    const maxHoursDay   = hasCost ? calcRoleMaxHoursPerDay(maxHoursMonth, giorniMese) : null;
    return { mansione: r.mansione, pct: r.pct, budgetMonth, roleAvgHourly, headcount, hasCost, maxHoursMonth, maxHoursDay };
  });

  return {
    staff, active, salaryCapAnnual, salaryCapMonth, avgHourly, giorniMese,
    totalMaxHoursMonth, totalMaxHoursDay,
    roles, capValid: validateRoleCapsSum(capSplit), capSum: calcRoleSalaryCapTotal(capSplit),
  };
}

// ── Centralized economic model helpers ──────────────────────────────
// Single source of truth: derive everything from the sales mix (MOCK.dishes).

// Totals weighted on what was actually sold
function calcSoldTotals(dishes) {
  let foodCost = 0, revenueNet = 0, covers = 0;
  dishes.forEach(d => { foodCost += d.costNow * d.sold; revenueNet += d.price * d.sold; covers += d.sold; });
  return { foodCost, revenueNet, covers };
}
// Food cost % weighted on the real sales mix (financial truth)
function calcWeightedFoodCostPercent(dishes) {
  const t = calcSoldTotals(dishes);
  return t.revenueNet ? (t.foodCost / t.revenueNet) * 100 : 0;
}
// Food cost % as a simple average across active recipes (menu/recipe-book metric)
function calcSimpleFoodCostPercent(dishes) {
  return dishes.length ? dishes.reduce((s, d) => s + d.fcNow, 0) / dishes.length * 100 : 0;
}

function calcTicketNet(gross, vatPct) { return gross / (1 + vatPct / 100); }
function calcFoodCostPerCover(ticketNet, foodPct) { return ticketNet * foodPct / 100; }
function calcContributionMarginPerCover(ticketNet, foodPerCover) { return ticketNet - foodPerCover; }
function calcCostsToCover(personnel, structural) { return personnel + structural; }

// Three independent cover constraints (returns covers/year and covers/day)
function calcBreakEvenCovers(costsToCover, mcUnit, openingDays) {
  const year = costsToCover / mcUnit;
  return { year, day: year / openingDays };
}
function calcTargetEbitdaCovers(costsToCover, mcUnit, ticketNet, ebitdaPct, openingDays) {
  const denom = mcUnit - (ebitdaPct / 100) * ticketNet;
  if (denom <= 0) return { year: Infinity, day: Infinity };
  const year = costsToCover / denom;
  return { year, day: year / openingDays };
}
function calcPersonnelSustainabilityCovers(personnel, persPct, ticketNet, openingDays) {
  const revNeeded = personnel / (persPct / 100);
  const year = revNeeded / ticketNet;
  return { year, day: year / openingDays };
}
function calcRecommendedTargetCovers(beDay, ebitdaDay, persDay) {
  return Math.max(beDay, ebitdaDay, persDay);
}

// Full financial model from drivers + costs. Coperti obiettivo is an OUTPUT.
function calcFinancialModel(drivers, costsToCover, persBudget) {
  const ticketNetto = calcTicketNet(drivers.ticketLordo, drivers.iva);
  const foodMedio   = calcFoodCostPerCover(ticketNetto, drivers.foodPct);
  const mcUnit      = calcContributionMarginPerCover(ticketNetto, foodMedio);

  const be = calcBreakEvenCovers(costsToCover, mcUnit, drivers.giorni);
  const te = calcTargetEbitdaCovers(costsToCover, mcUnit, ticketNetto, drivers.targetEbitda, drivers.giorni);

  const beDay = Math.round(be.day);
  const teDay = Math.round(te.day);
  // Personnel is now pinned to the target (salary cap), so it is no longer an
  // independent cover constraint. Coperti obiettivo = max(break-even, target EBITDA).
  const copertiObiettivo = Math.max(beDay, teDay);
  const binding = teDay > beDay ? 'Target EBITDA' : 'Break-even';

  const copertiAnno   = copertiObiettivo * drivers.giorni;
  const fatturatoNetto = copertiAnno * ticketNetto;
  const foodAnnuo     = copertiAnno * foodMedio;
  const mcTotale      = fatturatoNetto - foodAnnuo;
  const ebitda        = mcTotale - costsToCover;
  const ebitdaPct     = fatturatoNetto ? ebitda / fatturatoNetto * 100 : 0;
  const persPct       = fatturatoNetto ? persBudget / fatturatoNetto * 100 : 0;
  const strutturali   = costsToCover - persBudget;

  return {
    ...drivers, ticketNetto, foodMedio, mcUnit,
    beDay, teDay, copertiObiettivo, binding,
    copertiAnno, fatturatoNetto, foodAnnuo, mcTotale, ebitda, ebitdaPct, persPct,
    costiDaCoprire: costsToCover, persBudget, strutturali,
  };
}

// Salary-cap financial model: personnel budget = target% × fatturato netto.
// Resolved with a fixed-point (personnel scales with revenue). `structural` is
// the fixed non-personnel cost base. `personnelFloor` pins a minimum personnel cost.
function calcFinancialModelSalaryCap(drivers, structural, personnelFloor) {
  personnelFloor = personnelFloor || 0;
  let pb = Math.max(structural, personnelFloor); // initial guess
  let M;
  for (let i = 0; i < 16; i++) {
    M = calcFinancialModel(drivers, structural + pb, pb);
    const cap = Math.max(M.fatturatoNetto * drivers.persTarget / 100, personnelFloor);
    if (Math.abs(cap - pb) < 1) { pb = cap; break; }
    pb = cap;
  }
  M = calcFinancialModel(drivers, structural + pb, pb);
  M.salaryCap = M.fatturatoNetto * drivers.persTarget / 100; // target-derived cap
  M.personnelFloor = personnelFloor;
  M.personnelActual = pb;
  M.personnelConstrained = personnelFloor > M.salaryCap + 1;
  M.structural = structural;
  return M;
}

// Margin scenario at FIXED covers: same coperti, ticket and giorni in every
// scenario — only foodPct changes. Shows the impact of unit-margin improvement.
// common = { copDay, giorni, ticketNetto, costsToCover }
function calcMarginScenario(common, foodPct) {
  const copertiAnno = common.copDay * common.giorni;
  const copertiMese = copertiAnno / 12;
  const fatturato   = copertiAnno * common.ticketNetto;
  const foodMedio   = common.ticketNetto * foodPct / 100;
  const mcUnit      = common.ticketNetto - foodMedio;
  const mcTotale    = mcUnit * copertiAnno;
  const ebitda      = mcTotale - common.costsToCover;
  const ebitdaPct   = fatturato ? ebitda / fatturato * 100 : 0;
  const beDay       = common.costsToCover / mcUnit / common.giorni;
  return { foodPct, foodMedio, mcUnit, mcTotale, fatturato, ebitda, ebitdaPct, beDay, copertiAnno, copertiMese, copDay: common.copDay };
}
// Deltas vs the base scenario
function calcScenarioDeltas(sc, base) {
  const deltaMC = sc.mcUnit - base.mcUnit;
  const impattoAnnuo = deltaMC * sc.copertiAnno;
  return { deltaMC, impattoAnnuo, impattoMese: impattoAnnuo / 12 };
}

// Scenario with salary-cap personnel, fully recomputed from overrides.
function calcScenarioSalaryCap(baseDrivers, structural, override, floor) {
  return calcFinancialModelSalaryCap({ ...baseDrivers, ...override }, structural, floor);
}

// Scenario = base drivers + overrides, fully recomputed
function calcScenario(baseDrivers, costsToCover, persBudget, override) {
  return calcFinancialModel({ ...baseDrivers, ...override }, costsToCover, persBudget);
}

// ── Bottom-up personnel cost from shifts (turni) ─────────────────────
// Il personale NON deriva più dal salary cap: è la somma reale dei turni.
// Per ogni turno: ore/giorno × giorni/settimana × costo orario del ruolo.
// Annuo = settimanale × (giorni apertura ÷ 7). Il costo/giorno è la media
// sui giorni di apertura (i turni lun–ven pesano meno).
function calcShiftCost(shift, staff, openingDays) {
  const hourly = calcAverageHourlyCostByRole(staff, shift.mansione);
  const giorniSett = shift.giorniSett == null ? 7 : shift.giorniSett;
  const perWeek = shift.ore * giorniSett * hourly;
  const perYear = perWeek * (openingDays / 7);
  return { hourly, giorniSett, perWeek, perYear, perDay: perYear / openingDays, perMonth: perYear / 12 };
}
function calcPersonnelCostFromShifts(shifts, staff, openingDays) {
  const rows = shifts.map(s => ({ ...s, ...calcShiftCost(s, staff, openingDays) }));
  const anno = rows.reduce((s, r) => s + r.perYear, 0);
  const settimana = rows.reduce((s, r) => s + r.perWeek, 0);
  const oreSett = rows.reduce((s, r) => s + r.ore * r.giorniSett, 0);
  return { rows, anno, mese: anno / 12, giorno: anno / openingDays, settimana, oreSett, oreAnno: oreSett * (openingDays / 7) };
}

// Financial model with a FIXED personnel cost (bottom-up), NOT a salary cap.
// `persTarget` % is the target personnel incidence and drives ONLY i coperti
// obiettivo (personale fisso ÷ target% ÷ ticket netto ÷ giorni), con floor =
// coperti break-even. Il break-even copre i costi reali fissi (indipendente da %).
function calcFinancialModelFixedPersonnel(drivers, structural, personnelCost) {
  const ticketNetto = calcTicketNet(drivers.ticketLordo, drivers.iva);
  const foodMedio   = calcFoodCostPerCover(ticketNetto, drivers.foodPct);
  const mcUnit      = calcContributionMarginPerCover(ticketNetto, foodMedio);
  const costsToCover = structural + personnelCost;

  const beDay = Math.round(calcBreakEvenCovers(costsToCover, mcUnit, drivers.giorni).day);
  const teDay = Math.round(calcTargetEbitdaCovers(costsToCover, mcUnit, ticketNetto, drivers.targetEbitda, drivers.giorni).day);
  const persDay = drivers.persTarget > 0
    ? Math.round((personnelCost / (drivers.persTarget / 100)) / ticketNetto / drivers.giorni)
    : 0;

  // Coperti obiettivo guidato dall'incidenza-target del personale (floor = break-even)
  const copertiObiettivo = Math.max(beDay, persDay);
  const binding = (copertiObiettivo === persDay && persDay > beDay) ? 'Incidenza personale' : 'Break-even';

  const copertiAnno    = copertiObiettivo * drivers.giorni;
  const fatturatoNetto = copertiAnno * ticketNetto;
  const foodAnnuo      = copertiAnno * foodMedio;
  const mcTotale       = fatturatoNetto - foodAnnuo;
  const ebitda         = mcTotale - costsToCover;
  const ebitdaPct      = fatturatoNetto ? ebitda / fatturatoNetto * 100 : 0;
  const persPct        = fatturatoNetto ? personnelCost / fatturatoNetto * 100 : 0;

  return {
    ...drivers, ticketNetto, foodMedio, mcUnit,
    beDay, teDay, persDay, copertiObiettivo, binding,
    copertiAnno, fatturatoNetto, foodAnnuo, mcTotale, ebitda, ebitdaPct, persPct,
    costiDaCoprire: costsToCover, personnelActual: personnelCost, strutturali: structural,
  };
}

window.MOCK = MOCK;
window.FMT_EUR = FMT_EUR;
window.FMT_PCT = FMT_PCT;
window.FMT_NUM = FMT_NUM;
Object.assign(window, {
  calcSoldTotals, calcWeightedFoodCostPercent, calcSimpleFoodCostPercent,
  calcTicketNet, calcFoodCostPerCover, calcContributionMarginPerCover, calcCostsToCover,
  calcBreakEvenCovers, calcTargetEbitdaCovers, calcPersonnelSustainabilityCovers,
  calcRecommendedTargetCovers, calcFinancialModel, calcScenario,
  calcFinancialModelSalaryCap, calcScenarioSalaryCap, calcMarginScenario, calcScenarioDeltas,
  // personnel (bottom-up dai turni) + modello a personale fisso
  calcShiftCost, calcPersonnelCostFromShifts, calcFinancialModelFixedPersonnel,
  // personnel (salary-cap)
  calcPersonnelSalaryCap, calcFinancialPersonnelBudget, calcAverageHourlyCost,
  calcAverageHourlyCostByRole, calcRoleBudget, calcRoleMaxHours, calcRoleMaxHoursPerDay,
  calcTotalMaxHours, calcTotalMaxHoursPerDay, calcRoleSalaryCapTotal, validateRoleCapsSum,
  calcPersonnelModel,
  // time / coverage
  parseTimeToMinutes, calcTimeRangeMinutes, calcOpeningMinutesPerDay, formatMinutes,
  calcDailySalaryCap, calcRoleDailyBudget, calcBudgetMinutesPerDay, calcRequiredMinutesPerDay,
  calcRoleMinimumCostPerDay, calcCoverageLabel, calcCoverageStatus, validateRoleBudgetSum,
  calcMinimumPersonnelCostPerYear, calcPersonnelCoverageModel, calcFinancialImpactWithMinimumPersonnelCost,
});
