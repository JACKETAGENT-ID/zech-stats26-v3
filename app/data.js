// Europe in Numbers — dataset for the 27 EU member states.
// Figures are rounded Eurostat values. Each indicator names its reference year;
// `year` below is the reference year of that figure. Sources: Eurostat demo_pjan
// (population), nama_10_gdp (GDP), une_rt_a (unemployment), ilc_di03 (median income),
// nrg_ind_ren (renewable share), demo_mlexpec (life expectancy).

export const EU = {
  name: 'European Union',
  members: 27,
  populationM: 450.4,          // 2024, Eurostat demo_pjan
  gdpBnEur: 17900,             // 2024, Eurostat nama_10_gdp (rounded)
  unemploymentPct: 5.9,        // 2024, Eurostat une_rt_a
  renewablePct: 24.6,          // 2023, Eurostat nrg_ind_ren
  lifeExpectancy: 81.7,        // 2023, Eurostat demo_mlexpec
  medianIncomeEur: 21000,      // 2023, Eurostat ilc_di03 (rounded)
};

// code, name, flag, capital, joined EU, population (millions, 2024),
// GDP (billion EUR, 2024), unemployment (%, 2024), median equivalised net
// income (EUR/year, 2023), renewable share of gross final energy use (%, 2023),
// life expectancy at birth (years, 2023).
export const COUNTRIES = [
  { code: 'AT', name: 'Austria',       flag: '🇦🇹', capital: 'Vienna',     joined: 1995, population: 9.1,  gdp: 480,  unemployment: 5.2,  income: 29000, renewable: 37.5, life: 82.4 },
  { code: 'BE', name: 'Belgium',       flag: '🇧🇪', capital: 'Brussels',   joined: 1958, population: 11.8, gdp: 603,  unemployment: 5.7,  income: 28000, renewable: 14.4, life: 82.0 },
  { code: 'BG', name: 'Bulgaria',      flag: '🇧🇬', capital: 'Sofia',      joined: 2007, population: 6.4,  gdp: 103,  unemployment: 4.2,  income: 8000,  renewable: 22.3, life: 76.1 },
  { code: 'HR', name: 'Croatia',       flag: '🇭🇷', capital: 'Zagreb',     joined: 2013, population: 3.9,  gdp: 88,   unemployment: 5.3,  income: 12000, renewable: 28.5, life: 79.6 },
  { code: 'CY', name: 'Cyprus',        flag: '🇨🇾', capital: 'Nicosia',    joined: 2004, population: 1.3,  gdp: 33,   unemployment: 4.9,  income: 19000, renewable: 19.6, life: 82.3 },
  { code: 'CZ', name: 'Czechia',       flag: '🇨🇿', capital: 'Prague',     joined: 2004, population: 10.9, gdp: 323,  unemployment: 2.6,  income: 15000, renewable: 18.4, life: 80.2 },
  { code: 'DK', name: 'Denmark',       flag: '🇩🇰', capital: 'Copenhagen', joined: 1973, population: 6.0,  gdp: 395,  unemployment: 5.2,  income: 33000, renewable: 44.7, life: 81.9 },
  { code: 'EE', name: 'Estonia',       flag: '🇪🇪', capital: 'Tallinn',    joined: 2004, population: 1.4,  gdp: 39,   unemployment: 7.4,  income: 16000, renewable: 38.5, life: 79.4 },
  { code: 'FI', name: 'Finland',       flag: '🇫🇮', capital: 'Helsinki',   joined: 1995, population: 5.6,  gdp: 283,  unemployment: 9.4,  income: 27000, renewable: 50.8, life: 81.6 },
  { code: 'FR', name: 'France',        flag: '🇫🇷', capital: 'Paris',      joined: 1958, population: 68.4, gdp: 2928, unemployment: 7.4,  income: 26000, renewable: 20.7, life: 83.3 },
  { code: 'DE', name: 'Germany',       flag: '🇩🇪', capital: 'Berlin',     joined: 1958, population: 84.7, gdp: 4305, unemployment: 3.4,  income: 27000, renewable: 21.5, life: 81.2 },
  { code: 'GR', name: 'Greece',        flag: '🇬🇷', capital: 'Athens',     joined: 1981, population: 10.4, gdp: 237,  unemployment: 10.1, income: 11000, renewable: 23.0, life: 81.8 },
  { code: 'HU', name: 'Hungary',       flag: '🇭🇺', capital: 'Budapest',   joined: 2004, population: 9.6,  gdp: 205,  unemployment: 4.5,  income: 10000, renewable: 15.9, life: 76.9 },
  { code: 'IE', name: 'Ireland',       flag: '🇮🇪', capital: 'Dublin',     joined: 1973, population: 5.4,  gdp: 545,  unemployment: 4.3,  income: 30000, renewable: 14.9, life: 82.6 },
  { code: 'IT', name: 'Italy',         flag: '🇮🇹', capital: 'Rome',       joined: 1958, population: 59.0, gdp: 2192, unemployment: 6.6,  income: 20000, renewable: 19.5, life: 83.7 },
  { code: 'LV', name: 'Latvia',        flag: '🇱🇻', capital: 'Riga',       joined: 2004, population: 1.9,  gdp: 40,   unemployment: 7.0,  income: 12000, renewable: 43.3, life: 76.3 },
  { code: 'LT', name: 'Lithuania',     flag: '🇱🇹', capital: 'Vilnius',    joined: 2004, population: 2.9,  gdp: 78,   unemployment: 7.3,  income: 13000, renewable: 27.8, life: 76.9 },
  { code: 'LU', name: 'Luxembourg',    flag: '🇱🇺', capital: 'Luxembourg', joined: 1958, population: 0.7,  gdp: 85,   unemployment: 5.8,  income: 46000, renewable: 13.5, life: 83.4 },
  { code: 'MT', name: 'Malta',         flag: '🇲🇹', capital: 'Valletta',   joined: 2004, population: 0.6,  gdp: 24,   unemployment: 3.1,  income: 21000, renewable: 12.3, life: 83.1 },
  { code: 'NL', name: 'Netherlands',   flag: '🇳🇱', capital: 'Amsterdam',  joined: 1958, population: 18.0, gdp: 1067, unemployment: 3.7,  income: 29000, renewable: 16.0, life: 82.1 },
  { code: 'PL', name: 'Poland',        flag: '🇵🇱', capital: 'Warsaw',     joined: 2004, population: 36.8, gdp: 898,  unemployment: 2.9,  income: 12000, renewable: 16.5, life: 78.7 },
  { code: 'PT', name: 'Portugal',      flag: '🇵🇹', capital: 'Lisbon',     joined: 1986, population: 10.6, gdp: 286,  unemployment: 6.4,  income: 15000, renewable: 35.0, life: 82.0 },
  { code: 'RO', name: 'Romania',       flag: '🇷🇴', capital: 'Bucharest',  joined: 2007, population: 19.1, gdp: 351,  unemployment: 5.4,  income: 9000,  renewable: 25.6, life: 76.5 },
  { code: 'SK', name: 'Slovakia',      flag: '🇸🇰', capital: 'Bratislava', joined: 2004, population: 5.4,  gdp: 131,  unemployment: 5.4,  income: 11000, renewable: 17.0, life: 78.2 },
  { code: 'SI', name: 'Slovenia',      flag: '🇸🇮', capital: 'Ljubljana',  joined: 2004, population: 2.1,  gdp: 69,   unemployment: 4.5,  income: 19000, renewable: 25.0, life: 81.4 },
  { code: 'ES', name: 'Spain',         flag: '🇪🇸', capital: 'Madrid',     joined: 1986, population: 48.6, gdp: 1593, unemployment: 11.3, income: 19000, renewable: 23.8, life: 84.0 },
  { code: 'SE', name: 'Sweden',        flag: '🇸🇪', capital: 'Stockholm',  joined: 1995, population: 10.6, gdp: 585,  unemployment: 8.4,  income: 27000, renewable: 66.4, life: 83.4 },
];

// Indicator metadata: label, unit, reference year, source dataset, whether a
// higher value is "better" (for the vs-EU verdict on detail pages; null = neutral).
export const INDICATORS = [
  { key: 'population',   label: 'Population',                    unit: 'million people',  year: 2024, source: 'Eurostat demo_pjan',    higherBetter: null },
  { key: 'gdp',          label: 'GDP',                         unit: 'billion €',       year: 2024, source: 'Eurostat nama_10_gdp',  higherBetter: null },
  { key: 'gdpPerCapita', label: 'GDP per capita',              unit: '€',               year: 2024, source: 'Eurostat nama_10_gdp',  higherBetter: true },
  { key: 'unemployment', label: 'Unemployment rate',           unit: '% of labour force', year: 2024, source: 'Eurostat une_rt_a',   higherBetter: false },
  { key: 'income',       label: 'Median equivalised net income', unit: '€ per year',    year: 2023, source: 'Eurostat ilc_di03',    higherBetter: true },
  { key: 'renewable',    label: 'Renewable energy share',      unit: '% of gross final energy use', year: 2023, source: 'Eurostat nrg_ind_ren', higherBetter: true },
  { key: 'life',         label: 'Life expectancy at birth',    unit: 'years',           year: 2023, source: 'Eurostat demo_mlexpec', higherBetter: true },
];

export function gdpPerCapita(c) {
  return Math.round((c.gdp * 1000) / c.population);
}

export function valueOf(c, key) {
  return key === 'gdpPerCapita' ? gdpPerCapita(c) : c[key];
}

export function euAverage(key) {
  if (key === 'gdpPerCapita') return Math.round((EU.gdpBnEur * 1000) / EU.populationM);
  if (key === 'population') return EU.populationM / EU.members;
  if (key === 'gdp') return EU.gdpBnEur / EU.members;
  if (key === 'unemployment') return EU.unemploymentPct;
  if (key === 'income') return EU.medianIncomeEur;
  if (key === 'renewable') return EU.renewablePct;
  if (key === 'life') return EU.lifeExpectancy;
  return 0;
}

export function byCode(code) {
  return COUNTRIES.find((c) => c.code === code.toUpperCase());
}

export function sortedBy(key, desc = true) {
  return [...COUNTRIES].sort((a, b) => desc ? valueOf(b, key) - valueOf(a, key) : valueOf(a, key) - valueOf(b, key));
}

export function rankOf(code, key) {
  // Rank 1 = best in the EU for that indicator: highest where higher is better,
  // lowest for unemployment, largest for size indicators.
  const ind = INDICATORS.find((i) => i.key === key);
  const desc = ind ? ind.higherBetter !== false : true;
  return sortedBy(key, desc).findIndex((c) => c.code === code) + 1;
}

export const fmt = {
  num(n, decimals = 1) {
    return n.toLocaleString('en-GB', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  },
  int(n) {
    return n.toLocaleString('en-GB');
  },
  eur(n) {
    return '€' + n.toLocaleString('en-GB');
  },
};
