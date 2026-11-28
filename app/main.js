// Europe in Numbers — router and views. Hash routes, no build step:
//   #/                  overview of the EU-27
//   #/country/<CODE>    one member state's full statistics
//   #/compare           side-by-side comparison of two countries
//   #/about             sources and method

import { COUNTRIES, EU, INDICATORS, byCode, euAverage, fmt, rankOf, sortedBy, valueOf } from './data.js';
import { hbarChart, vsEuChart } from './charts.js';

const view = document.getElementById('view');

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function countryLink(c) {
  return `<a href="#/country/${c.code}"><span class="flag">${c.flag}</span>${esc(c.name)}</a>`;
}

function setNav(route) {
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === route);
  });
}

function displayValue(key, v) {
  if (key === 'population') return fmt.num(v) + ' m';
  if (key === 'gdp') return '€' + fmt.num(v, 0) + ' bn';
  if (key === 'gdpPerCapita') return '€' + fmt.int(v);
  if (key === 'unemployment' || key === 'renewable') return fmt.num(v) + '%';
  if (key === 'income') return '€' + fmt.int(v);
  if (key === 'life') return fmt.num(v) + ' yrs';
  return String(v);
}

function topList(key, n = 5, desc = true) {
  const rows = sortedBy(key, desc).slice(0, n).map((c, i) => (
    `<li><span><span class="pos">${i + 1}.</span> ${countryLink(c)}</span><span class="val">${displayValue(key, valueOf(c, key))}</span></li>`
  )).join('');
  return `<ol class="rank-list">${rows}</ol>`;
}

// ---------------- overview ----------------
function renderHome() {
  setNav('home');
  const popRows = sortedBy('population').slice(0, 8).map((c) => ({
    label: c.name, value: c.population, display: fmt.num(c.population) + ' m', highlight: c.code === 'DE',
  }));
  const gdpRows = sortedBy('gdp').slice(0, 8).map((c) => ({
    label: c.name, value: c.gdp, display: '€' + fmt.num(c.gdp, 0) + ' bn', highlight: c.code === 'DE',
  }));
  const renewRows = sortedBy('renewable').slice(0, 8).map((c) => ({
    label: c.name, value: c.renewable, display: fmt.num(c.renewable) + '%', highlight: c.code === 'SE',
  }));

  view.innerHTML = `
    <p class="eyebrow">European Union · 27 member states</p>
    <h1>Europe in Numbers</h1>
    <p class="lede">One page for every figure that matters about the EU: how many people live in each
    member state, how big its economy is, how many people are out of work, what households earn,
    how much energy comes from renewables, and how long people live — each figure with its source and year.</p>

    <div class="hero-stats">
      <div class="hero-stat"><div class="num">450.4 <small>million</small></div><div class="lbl">People in the EU · 2024</div></div>
      <div class="hero-stat gold"><div class="num">€17.9 <small>trillion</small></div><div class="lbl">EU GDP · 2024</div></div>
      <div class="hero-stat"><div class="num">5.9<small>%</small></div><div class="lbl">EU unemployment · 2024</div></div>
      <div class="hero-stat"><div class="num">81.7 <small>years</small></div><div class="lbl">EU life expectancy · 2023</div></div>
    </div>

    <div class="card">
      <h2 style="margin-top:0">Largest populations, 2024</h2>
      ${hbarChart(popRows, { title: 'Largest EU populations in 2024' })}
      <p class="section-note">Germany is home to almost one in five EU citizens. Source: Eurostat demo_pjan, 2024.</p>
    </div>

    <div class="two-col">
      <div class="card">
        <h3>Biggest economies — GDP, 2024</h3>
        ${hbarChart(gdpRows, { title: 'Largest EU economies in 2024' })}
        <p class="section-note">Source: Eurostat nama_10_gdp, 2024.</p>
      </div>
      <div class="card">
        <h3>Greenest energy — renewables, 2023</h3>
        ${hbarChart(renewRows, { title: 'Highest renewable energy shares in 2023', color: '#1d7a4d' })}
        <p class="section-note">Share of gross final energy consumption. Source: Eurostat nrg_ind_ren, 2023.</p>
      </div>
    </div>

    <div class="two-col" style="margin-top:16px">
      <div class="card">
        <h3>Lowest unemployment, 2024</h3>
        ${topList('unemployment', 5, false)}
        <p class="section-note">Czechia and Poland have the EU's tightest labour markets. Source: Eurostat une_rt_a.</p>
      </div>
      <div class="card">
        <h3>Longest lives, 2023</h3>
        ${topList('life', 5)}
        <p class="section-note">Spain leads the EU at 84.0 years. Source: Eurostat demo_mlexpec.</p>
      </div>
    </div>

    <div class="card">
      <h2 style="margin-top:0">All 27 member states</h2>
      <p class="lede" style="font-size:15px">Tap a country for its full profile. Tap a column heading to sort.</p>
      <div class="table-tools">
        <input type="search" id="q" placeholder="Search a country or capital…" aria-label="Search countries">
        <span class="count" id="count"></span>
      </div>
      <div class="table-scroll">
        <table class="data" id="ctable">
          <thead><tr>
            <th><button data-sort="name">Country</button></th>
            <th><button data-sort="population">Population</button></th>
            <th><button data-sort="gdp">GDP</button></th>
            <th><button data-sort="gdpPerCapita">GDP / capita</button></th>
            <th><button data-sort="unemployment">Unemployment</button></th>
            <th><button data-sort="income">Median income</button></th>
            <th><button data-sort="renewable">Renewables</button></th>
            <th><button data-sort="life">Life exp.</button></th>
          </tr></thead>
          <tbody id="tbody"></tbody>
        </table>
      </div>
      <p class="section-note">Population &amp; GDP: 2024 · Unemployment: 2024 · Income, renewables, life expectancy: 2023. All figures: Eurostat. <a href="#/about">Sources &amp; method</a></p>
    </div>

    <div class="callout"><strong>Compare two countries side by side?</strong>
    Pick any pair — Germany vs France, Sweden vs Spain — and see every indicator next to each other.
    <a class="btn" style="margin-left:10px" href="#/compare">Open the comparison tool</a></div>
  `;

  // sortable, filterable table
  let sortKey = 'population';
  let sortDesc = true;
  let query = '';
  const tbody = document.getElementById('tbody');
  const countEl = document.getElementById('count');

  function drawTable() {
    let rows = COUNTRIES.filter((c) =>
      !query || c.name.toLowerCase().includes(query) || c.capital.toLowerCase().includes(query));
    rows = [...rows].sort((a, b) => {
      if (sortKey === 'name') return sortDesc ? b.name.localeCompare(a.name) : a.name.localeCompare(b.name);
      return sortDesc ? valueOf(b, sortKey) - valueOf(a, sortKey) : valueOf(a, sortKey) - valueOf(b, sortKey);
    });
    countEl.textContent = rows.length + ' of 27 countries shown';
    tbody.innerHTML = rows.map((c) => `<tr>
      <td>${countryLink(c)}</td>
      <td>${fmt.num(c.population)} m</td>
      <td>€${fmt.num(c.gdp, 0)} bn</td>
      <td>€${fmt.int(valueOf(c, 'gdpPerCapita'))}</td>
      <td>${fmt.num(c.unemployment)}%</td>
      <td>€${fmt.int(c.income)}</td>
      <td>${fmt.num(c.renewable)}%</td>
      <td>${fmt.num(c.life)} yrs</td>
    </tr>`).join('') || '<tr><td colspan="8" class="empty">No country matches that search.</td></tr>';
  }

  document.querySelectorAll('#ctable th button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.sort;
      if (k === sortKey) sortDesc = !sortDesc;
      else { sortKey = k; sortDesc = k !== 'name'; }
      drawTable();
    });
  });
  document.getElementById('q').addEventListener('input', (e) => {
    query = e.target.value.trim().toLowerCase();
    drawTable();
  });
  drawTable();
}

// ---------------- country detail ----------------
function verdict(c, ind) {
  const v = valueOf(c, ind.key);
  const avg = euAverage(ind.key);
  if (ind.higherBetter === null) return { text: 'EU average: ' + displayValue(ind.key, avg), cls: 'mid', pct: Math.min(100, (v / Math.max(avg, 0.001)) * 100) };
  const better = ind.higherBetter ? v > avg : v < avg;
  const diff = Math.abs(v - avg);
  const diffTxt = ind.key === 'unemployment' || ind.key === 'renewable' ? fmt.num(diff) + ' pp' : displayValue(ind.key, diff);
  return {
    text: (better ? '▲ Better than the EU average by ' : '▼ Below the EU average by ') + diffTxt,
    cls: better ? 'better' : 'worse',
    pct: Math.min(100, (v / Math.max(avg, 0.001)) * 100),
  };
}

function renderCountry(code) {
  const c = byCode(code);
  if (!c) {
    view.innerHTML = `<p class="eyebrow">Not found</p><h1>No such country</h1>
      <p class="lede">There is no EU member state with the code “${esc(code)}”.</p>
      <p><a class="btn" href="#/">Back to the overview</a></p>`;
    return;
  }
  setNav('');
  const gdpPc = valueOf(c, 'gdpPerCapita');
  const cards = INDICATORS.filter((i) => i.key !== 'gdpPerCapita').map((ind) => {
    const v = valueOf(c, ind.key);
    const vd = verdict(c, ind);
    return `<div class="stat-card">
      <div class="k">${esc(ind.label)} · ${ind.year}</div>
      <div class="v">${displayValue(ind.key, v)}</div>
      <div class="s">Rank ${rankOf(c.code, ind.key)} of 27 in the EU</div>
      <div class="vs ${vd.cls}">${vd.text}</div>
      <div class="vs-bar"><i style="width:${vd.pct.toFixed(0)}%"></i></div>
    </div>`;
  }).join('');

  const mainInd = INDICATORS.find((i) => i.key === 'renewable');
  const vsChart = vsEuChart('Renewable energy share', c.renewable, EU.renewablePct,
    fmt.num(c.renewable) + '%', fmt.num(EU.renewablePct) + '%', '% of gross final energy use');

  const others = COUNTRIES.filter((x) => x.code !== c.code)
    .sort((a, b) => Math.abs(a.population - c.population) - Math.abs(b.population - c.population))
    .slice(0, 6);

  view.innerHTML = `
    <p class="crumb"><a href="#/">Overview</a> › ${esc(c.name)}</p>
    <p class="eyebrow">Member state profile · joined the EU in ${c.joined}</p>
    <h1><span class="flag" style="font-size:32px">${c.flag}</span> ${esc(c.name)}</h1>
    <p class="lede">Capital: ${esc(c.capital)} · Population ${fmt.num(c.population)} million (2024) ·
    GDP per capita €${fmt.int(gdpPc)} (2024) — rank ${rankOf(c.code, 'gdpPerCapita')} of 27.</p>
    <p><span class="pill">${esc(c.name)} at a glance</span> <span class="pill gold">All figures: Eurostat</span></p>

    <div class="stat-grid">${cards}</div>

    <div class="card">
      <h2 style="margin-top:0">Renewable energy vs the EU average</h2>
      ${vsChart}
      <p class="section-note">${esc(c.name)} gets ${fmt.num(c.renewable)}% of its energy from renewables (2023),
      against an EU average of ${fmt.num(EU.renewablePct)}%. Source: Eurostat nrg_ind_ren.</p>
    </div>

    <div class="card">
      <h2 style="margin-top:0">Every indicator, with source and year</h2>
      <table class="detail-table">
        <thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source</th><th>EU rank</th></tr></thead>
        <tbody>
        ${INDICATORS.map((ind) => `<tr>
          <td>${esc(ind.label)}</td><td>${displayValue(ind.key, valueOf(c, ind.key))}</td>
          <td>${ind.year}</td><td>${esc(ind.source)}</td><td>#${rankOf(c.code, ind.key)} / 27</td>
        </tr>`).join('')}
        </tbody>
      </table>
    </div>

    <div class="card">
      <h2 style="margin-top:0">Compare ${esc(c.name)} with another country</h2>
      <p class="lede" style="font-size:15px">See every indicator side by side, with the better value highlighted.</p>
      <p><a class="btn" href="#/compare?a=${c.code}&amp;b=DE">Compare ${esc(c.name)} with Germany</a>
      <a class="btn ghost" style="margin-left:8px" href="#/compare?a=${c.code}&amp;b=FR">Compare with France</a></p>
    </div>

    <div class="card">
      <h2 style="margin-top:0">Countries of a similar size</h2>
      <div class="chip-row">${others.map((x) => `<a href="#/country/${x.code}"><span class="flag">${x.flag}</span>${esc(x.name)}</a>`).join('')}</div>
    </div>
  `;
}

// ---------------- compare ----------------
function renderCompare() {
  setNav('compare');
  const params = new URLSearchParams(location.hash.split('?')[1] || '');
  const a0 = byCode(params.get('a') || 'DE') ? (params.get('a') || 'DE').toUpperCase() : 'DE';
  const b0 = byCode(params.get('b') || 'FR') ? (params.get('b') || 'FR').toUpperCase() : 'FR';

  const options = (sel) => COUNTRIES.map((c) =>
    `<option value="${c.code}"${c.code === sel ? ' selected' : ''}>${esc(c.name)}</option>`).join('');

  view.innerHTML = `
    <p class="eyebrow">Comparison tool</p>
    <h1>Compare two countries</h1>
    <p class="lede">Pick any two member states. The better value in each row is highlighted in green;
    for unemployment, lower is better.</p>
    <div class="card">
      <div class="compare-picks">
        <div><label for="selA">First country</label><select id="selA">${options(a0)}</select></div>
        <div class="vs-badge">VS</div>
        <div><label for="selB">Second country</label><select id="selB">${options(b0)}</select></div>
      </div>
      <div id="cmp"></div>
    </div>
    <p class="section-note">All figures: Eurostat. Population &amp; GDP 2024; unemployment 2024; income, renewables and life expectancy 2023.</p>
  `;

  const selA = document.getElementById('selA');
  const selB = document.getElementById('selB');
  const cmp = document.getElementById('cmp');

  function draw() {
    const a = byCode(selA.value);
    const b = byCode(selB.value);
    if (a.code === b.code) {
      cmp.innerHTML = `<p class="empty">Pick two different countries to compare.</p>`;
      return;
    }
    const rows = INDICATORS.map((ind) => {
      const va = valueOf(a, ind.key);
      const vb = valueOf(b, ind.key);
      let aCls = '', bCls = '';
      if (ind.higherBetter !== null && va !== vb) {
        const aBetter = ind.higherBetter ? va > vb : va < vb;
        aCls = aBetter ? 'win' : 'lose';
        bCls = aBetter ? 'lose' : 'win';
      }
      return `<tr><td>${esc(ind.label)} <span style="color:var(--muted);font-size:12.5px">(${ind.year})</span></td>
        <td class="${aCls}">${displayValue(ind.key, va)}</td>
        <td class="${bCls}">${displayValue(ind.key, vb)}</td></tr>`;
    }).join('');
    cmp.innerHTML = `
      <table class="compare">
        <thead><tr><th>Indicator</th>
          <th><span class="flag">${a.flag}</span><a href="#/country/${a.code}">${esc(a.name)}</a></th>
          <th><span class="flag">${b.flag}</span><a href="#/country/${b.code}">${esc(b.name)}</a></th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <p class="section-note" style="margin-top:12px">${esc(a.name)} joined the EU in ${a.joined}; ${esc(b.name)} in ${b.joined}.
      Capitals: ${esc(a.capital)} and ${esc(b.capital)}.</p>`;
  }

  selA.addEventListener('change', draw);
  selB.addEventListener('change', draw);
  draw();
}

// ---------------- about ----------------
function renderAbout() {
  setNav('about');
  view.innerHTML = `
    <p class="eyebrow">Sources &amp; method</p>
    <h1>Where the numbers come from</h1>
    <p class="lede">Every figure on this site is a rounded Eurostat value. Nothing here is estimated,
    projected or generated: each indicator names its dataset and its reference year on the page where it appears.</p>
    <div class="card">
      <h2 style="margin-top:0">Datasets used</h2>
      <ul class="source-list">
        <li><strong>Population</strong> (2024) — Eurostat demo_pjan, population on 1 January 2024.</li>
        <li><strong>GDP</strong> (2024) — Eurostat nama_10_gdp, GDP at current market prices, in euros.</li>
        <li><strong>GDP per capita</strong> (2024) — computed from the two figures above: GDP ÷ population.</li>
        <li><strong>Unemployment rate</strong> (2024) — Eurostat une_rt_a, annual average, % of the labour force aged 15–74.</li>
        <li><strong>Median equivalised net income</strong> (2023) — Eurostat ilc_di03, euros per year.</li>
        <li><strong>Renewable energy share</strong> (2023) — Eurostat nrg_ind_ren, % of gross final energy consumption.</li>
        <li><strong>Life expectancy at birth</strong> (2023) — Eurostat demo_mlexpec, years.</li>
      </ul>
      <p class="section-note">EU totals shown on the overview page are Eurostat EU-27 aggregates for the same years.
      Figures are rounded for readability; for exact values and full metadata see ec.europa.eu/eurostat.</p>
    </div>
    <div class="card">
      <h2 style="margin-top:0">How this site works</h2>
      <p>Europe in Numbers is a static site: plain HTML, CSS and JavaScript with no build step and no
      network requests. All data lives in <code>data.js</code>, charts are hand-drawn SVG from
      <code>charts.js</code>, and the pages are rendered by <code>main.js</code> from hash routes, so every
      country profile and the comparison tool work offline in any modern browser, on desktop and on a phone.</p>
    </div>
    <div class="card">
      <h2 style="margin-top:0">About this site</h2>
      <p>Europe in Numbers is an independent project. It is not affiliated with, endorsed by, or connected
      to the European Union, the European Commission or Eurostat. Flags shown are emoji renderings of the
      member states' national flags.</p>
      <p><a class="btn" href="#/">Back to the overview</a></p>
    </div>
  `;
}

// ---------------- router ----------------
function route() {
  const raw = location.hash.replace(/^#\/?/, '');
  const [path] = raw.split('?');
  const parts = path.split('/').filter(Boolean);
  if (parts.length === 0) renderHome();
  else if (parts[0] === 'country' && parts[1]) renderCountry(parts[1]);
  else if (parts[0] === 'compare') renderCompare();
  else if (parts[0] === 'about') renderAbout();
  else renderHome();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
