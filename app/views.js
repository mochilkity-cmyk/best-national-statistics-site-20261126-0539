// Page views for the Nusara statistics site.
//
// Each view is one page of the site, reached by a hash link from the
// navigation: home, population, economy, labour, prices, health, education,
// regions and sources. A view returns the page's HTML as a string; main.js
// puts it into <main id="app"> and wires the controls the page offers.
// Every figure on every page names its source release and year.

import {
  AGE_STRUCTURE,
  CPI_BY_GROUP,
  EDUCATION,
  EMPLOYMENT_BY_SECTOR,
  GDP,
  GDP_BY_SECTOR,
  GDP_GROWTH,
  HEALTH,
  INFLATION,
  KEY_INDICATORS,
  LIFE_EXPECTANCY,
  POPULATION,
  PROVINCES,
  RELEASES,
  TRADE,
  UNEMPLOYMENT,
} from "./data.js";
import { barChart, donutChart, lineChart, shareBars } from "./charts.js";

function sourceNote(text) {
  return `<p class="source">Source: ${text}</p>`;
}

function pageHead(kicker, title, intro) {
  return `<p class="kicker">${kicker}</p><h1>${title}</h1><p class="lede">${intro}</p>`;
}

function statCard(label, value, detail, source) {
  return `<article class="card stat-card" data-search="${label.toLowerCase()} ${value} ${detail.toLowerCase()}">` +
    `<h3>${label}</h3><p class="big">${value}</p><p class="detail">${detail}</p>` +
    `<p class="source">${source}</p></article>`;
}

export function homeView() {
  const cards = KEY_INDICATORS.map((k) => statCard(k.label, k.value, k.detail, k.source)).join("");
  const releases = RELEASES.map(
    (r) => `<li><span class="release-date">${r.date}</span><strong>${r.title}</strong><span>${r.note}</span></li>`,
  ).join("");
  return `<section class="hero">
      <p class="kicker">National Statistics Office · Republic of Nusara</p>
      <h1>The numbers of a nation, in one place</h1>
      <p class="lede">Population, the economy, work, prices, health and education for Nusara — every figure with its source and year, free for everyone to use.</p>
      <p class="hero-links"><a class="btn" href="#/population">Explore the population</a> <a class="btn ghost" href="#/economy">See the economy</a></p>
    </section>
    <section>
      <h2>Key indicators</h2>
      <label class="search-label">Find an indicator <input id="indicator-search" type="search" placeholder="Try “unemployment” or “GDP”" aria-label="Find an indicator"></label>
      <div class="grid" id="indicator-grid">${cards}</div>
    </section>
    <section class="split">
      <div>
        <h2>Population, 2015–2025</h2>
        <div class="chart-toggle" role="group" aria-label="Chart range">
          <button data-range="5" class="toggle active">Last 5 years</button>
          <button data-range="11" class="toggle">All 11 years</button>
        </div>
        <div id="home-population-chart">${lineChart(POPULATION.slice(-5), "Population of Nusara, millions")}</div>
        ${sourceNote("NSO, Population Estimates 2025. Mid-year population, millions.")}
      </div>
      <div>
        <h2>Latest releases</h2>
        <ul class="releases">${releases}</ul>
        <p><a href="#/sources">See the release calendar and methods →</a></p>
      </div>
    </section>`;
}

export function populationView() {
  const ageRows = AGE_STRUCTURE.map((a) => `<tr><td>${a.group}</td><td>${a.value}%</td></tr>`).join("");
  return `${pageHead("People", "Population", "Nusara had 18.4 million people at mid-2025, up 0.5% on a year earlier. Two in three residents are of working age.")}
    <section>
      <h2>Population, 2015–2025</h2>
      <div class="chart-toggle" role="group" aria-label="Chart type">
        <button data-chart="line" class="toggle active">Line</button>
        <button data-chart="bar" class="toggle">Bars</button>
      </div>
      <div id="population-chart">${lineChart(POPULATION, "Population of Nusara, millions")}</div>
      ${sourceNote("NSO, Population Estimates 2025. Mid-year population, millions.")}
    </section>
    <section class="split">
      <div>
        <h2>Age structure, 2025</h2>
        ${shareBars(AGE_STRUCTURE.map((a) => ({ name: a.group, value: a.value })), "Age structure of Nusara, 2025, percent")}
        ${sourceNote("NSO, Population Estimates 2025.")}
      </div>
      <div>
        <h2>At a glance</h2>
        <table class="data-table"><tbody>
          <tr><th scope="row">Total population, 2025</th><td>18.4 million</td></tr>
          <tr><th scope="row">Annual growth, 2025</th><td>0.5%</td></tr>
          <tr><th scope="row">Median age, 2025</th><td>31.2 years</td></tr>
          <tr><th scope="row">Population density</th><td>128 people per km²</td></tr>
          <tr><th scope="row">Urban population</th><td>61.4%</td></tr>
          <tr><th scope="row">Largest province</th><td>Almera — 3.58 million</td></tr>
        </tbody></table>
        ${sourceNote("NSO, Population Estimates 2025 and Regional Statistics 2025.")}
      </div>
    </section>
    <section>
      <h2>Age groups, 2025</h2>
      <table class="data-table"><thead><tr><th scope="col">Age group</th><th scope="col">Share of population</th></tr></thead><tbody>${ageRows}</tbody></table>
      ${sourceNote("NSO, Population Estimates 2025. Shares sum to 100%.")}
    </section>`;
}

export function economyView() {
  const sectorRows = GDP_BY_SECTOR.map((s) => `<tr><td>${s.sector}</td><td>${s.value}%</td></tr>`).join("");
  const exportRows = TRADE.exportShares.map((e) => `<tr><td>${e.item}</td><td>${e.value}%</td></tr>`).join("");
  return `${pageHead("Economy", "Economy", "Nusara's economy was worth $142.6 billion in 2025 and grew 4.2% in real terms. Services produce more than half of output.")}
    <section>
      <h2>GDP, 2015–2025</h2>
      <div class="chart-toggle" role="group" aria-label="Chart type">
        <button data-chart="bar" class="toggle active">Bars</button>
        <button data-chart="line" class="toggle">Line</button>
      </div>
      <div id="gdp-chart">${barChart(GDP, "Gross domestic product of Nusara, USD billion")}</div>
      ${sourceNote("NSO, National Accounts 2025. Current prices, USD billion.")}
    </section>
    <section class="split">
      <div>
        <h2>Real growth, 2015–2025</h2>
        ${barChart(GDP_GROWTH, "Real GDP growth of Nusara, percent year on year")}
        ${sourceNote("NSO, National Accounts 2025. Percent change year on year. The 2020 fall of 2.1% was the pandemic year.")}
      </div>
      <div>
        <h2>What the economy makes, 2025</h2>
        ${donutChart(GDP_BY_SECTOR.map((s) => ({ name: s.sector, value: s.value })), "GDP by sector, 2025, percent")}
        ${sourceNote("NSO, National Accounts 2025.")}
      </div>
    </section>
    <section class="split">
      <div>
        <h2>GDP by sector, 2025</h2>
        <table class="data-table"><thead><tr><th scope="col">Sector</th><th scope="col">Share of GDP</th></tr></thead><tbody>${sectorRows}</tbody></table>
        ${sourceNote("NSO, National Accounts 2025.")}
      </div>
      <div>
        <h2>Trade, 2025</h2>
        <table class="data-table"><tbody>
          <tr><th scope="row">Exports</th><td>$${TRADE.exports.toFixed(1)}bn</td></tr>
          <tr><th scope="row">Imports</th><td>$${TRADE.imports.toFixed(1)}bn</td></tr>
          <tr><th scope="row">Trade balance</th><td>+$${TRADE.surplus.toFixed(1)}bn surplus</td></tr>
          <tr><th scope="row">Tourism receipts</th><td>$6.2bn</td></tr>
        </tbody></table>
        ${sourceNote("NSO, International Trade Statistics 2025.")}
        <h3>Exports by product, 2025</h3>
        <table class="data-table"><thead><tr><th scope="col">Product</th><th scope="col">Share of exports</th></tr></thead><tbody>${exportRows}</tbody></table>
      </div>
    </section>`;
}

export function labourView() {
  const sectorRows = EMPLOYMENT_BY_SECTOR.map((s) => `<tr><td>${s.sector}</td><td>${s.value}%</td></tr>`).join("");
  return `${pageHead("Work", "Labour", "Unemployment was 4.1% in September 2025, the lowest in a decade. Youth unemployment, at 9.8%, remains the labour market's weak spot.")}
    <section>
      <h2>Unemployment rate, 2015–2025</h2>
      <div class="chart-toggle" role="group" aria-label="Chart type">
        <button data-chart="line" class="toggle active">Line</button>
        <button data-chart="bar" class="toggle">Bars</button>
      </div>
      <div id="unemployment-chart">${lineChart(UNEMPLOYMENT, "Unemployment rate of Nusara, percent of labour force")}</div>
      ${sourceNote("NSO, Labour Force Survey, September 2025. Percent of the labour force.")}
    </section>
    <section class="split">
      <div>
        <h2>Where people work, 2025</h2>
        ${shareBars(EMPLOYMENT_BY_SECTOR.map((s) => ({ name: s.sector, value: s.value })), "Employment by sector, 2025, percent")}
        ${sourceNote("NSO, Labour Force Survey, September 2025.")}
      </div>
      <div>
        <h2>At a glance</h2>
        <table class="data-table"><tbody>
          <tr><th scope="row">Labour force, Sep 2025</th><td>9.6 million</td></tr>
          <tr><th scope="row">Employment rate</th><td>67.8%</td></tr>
          <tr><th scope="row">Youth unemployment (15–24)</th><td>9.8%</td></tr>
          <tr><th scope="row">Median monthly wage</th><td>$486</td></tr>
          <tr><th scope="row">Informal employment</th><td>31.5% of workers</td></tr>
        </tbody></table>
        ${sourceNote("NSO, Labour Force Survey, September 2025.")}
        <h3>Employment by sector, 2025</h3>
        <table class="data-table"><thead><tr><th scope="col">Sector</th><th scope="col">Share of employment</th></tr></thead><tbody>${sectorRows}</tbody></table>
      </div>
    </section>`;
}

export function pricesView() {
  const groupRows = CPI_BY_GROUP.map((g) => `<tr><td>${g.group}</td><td>${g.value.toFixed(1)}%</td></tr>`).join("");
  return `${pageHead("Prices", "Prices", "Consumer prices rose 2.8% in the year to October 2025, inside the NSO's 2–4% target band for a third year running.")}
    <section>
      <h2>Inflation, 2015–2025</h2>
      <div class="chart-toggle" role="group" aria-label="Chart type">
        <button data-chart="line" class="toggle active">Line</button>
        <button data-chart="bar" class="toggle">Bars</button>
      </div>
      <div id="inflation-chart">${lineChart(INFLATION, "Consumer price inflation in Nusara, percent year on year")}</div>
      ${sourceNote("NSO, Consumer Price Index, October 2025. Percent change year on year.")}
    </section>
    <section class="split">
      <div>
        <h2>What got more expensive, October 2025</h2>
        <table class="data-table"><thead><tr><th scope="col">CPI group</th><th scope="col">Change, year on year</th></tr></thead><tbody>${groupRows}</tbody></table>
        ${sourceNote("NSO, Consumer Price Index, October 2025.")}
      </div>
      <div>
        <h2>At a glance</h2>
        <table class="data-table"><tbody>
          <tr><th scope="row">CPI, October 2025</th><td>128.4 (2020 = 100)</td></tr>
          <tr><th scope="row">Core inflation</th><td>2.4%</td></tr>
          <tr><th scope="row">Food inflation</th><td>3.4%</td></tr>
          <tr><th scope="row">Target band</th><td>2–4%</td></tr>
          <tr><th scope="row">Months inside target</th><td>36 in a row</td></tr>
        </tbody></table>
        ${sourceNote("NSO, Consumer Price Index, October 2025.")}
        <p>Food drove the 2022 peak of 5.2%, when global grain prices spiked; transport followed fuel. By October 2025 every group was back under 3.5%.</p>
      </div>
    </section>`;
}

export function healthView() {
  return `${pageHead("Health", "Health", "A child born in Nusara in 2025 can expect to live 76.8 years. Infant mortality has fallen by more than half since 2015.")}
    <section>
      <h2>Life expectancy at birth, 2015–2025</h2>
      <div id="life-chart">${lineChart(LIFE_EXPECTANCY, "Life expectancy at birth in Nusara, years")}</div>
      ${sourceNote("NSO, Vital Statistics 2025. Years.")}
    </section>
    <section class="split">
      <div>
        <h2>At a glance, 2025</h2>
        <table class="data-table"><tbody>
          <tr><th scope="row">Life expectancy, women</th><td>${HEALTH.lifeExpectancyFemale} years</td></tr>
          <tr><th scope="row">Life expectancy, men</th><td>${HEALTH.lifeExpectancyMale} years</td></tr>
          <tr><th scope="row">Infant mortality</th><td>${HEALTH.infantMortality} per 1,000 live births</td></tr>
          <tr><th scope="row">Hospital beds</th><td>${HEALTH.hospitalBedsPer1000} per 1,000 people</td></tr>
          <tr><th scope="row">Doctors</th><td>${HEALTH.doctorsPer10000} per 10,000 people</td></tr>
          <tr><th scope="row">Health spending</th><td>${HEALTH.healthSpendingShareOfGdp}% of GDP</td></tr>
        </tbody></table>
        ${sourceNote("NSO, Vital Statistics 2025 and Health Statistics 2025.")}
      </div>
      <div>
        <h2>How health has changed</h2>
        <ul class="bullets">
          <li>Infant mortality fell from 21.3 per 1,000 live births in 2015 to ${HEALTH.infantMortality} in 2025.</li>
          <li>Life expectancy rose 2.9 years since 2015, faster for women (+3.1) than for men (+2.7).</li>
          <li>Hospital beds rose from 1.6 to ${HEALTH.hospitalBedsPer1000} per 1,000 people over the same decade.</li>
          <li>Universal health cover reached 94.2% of residents in 2025, up from 78.5% in 2015.</li>
        </ul>
        ${sourceNote("NSO, Vital Statistics 2025 and Health Statistics 2025.")}
      </div>
    </section>`;
}

export function educationView() {
  return `${pageHead("Education", "Education", "97.2% of Nusarans aged 15 and over can read and write. Nearly every child finishes primary school, and two in five young adults reach tertiary education.")}
    <section class="split">
      <div>
        <h2>At a glance, 2025</h2>
        <table class="data-table"><tbody>
          <tr><th scope="row">Literacy, age 15+</th><td>${EDUCATION.literacy}%</td></tr>
          <tr><th scope="row">Primary enrolment</th><td>${EDUCATION.primaryEnrolment}%</td></tr>
          <tr><th scope="row">Secondary enrolment</th><td>${EDUCATION.secondaryEnrolment}%</td></tr>
          <tr><th scope="row">Tertiary enrolment</th><td>${EDUCATION.tertiaryEnrolment}%</td></tr>
          <tr><th scope="row">Schools</th><td>${EDUCATION.schools.toLocaleString("en-US")}</td></tr>
          <tr><th scope="row">Teachers</th><td>${EDUCATION.teachers.toLocaleString("en-US")}</td></tr>
          <tr><th scope="row">Graduates, 2025</th><td>${EDUCATION.graduates.toLocaleString("en-US")}</td></tr>
        </tbody></table>
        ${sourceNote("NSO, Education Statistics 2025.")}
      </div>
      <div>
        <h2>Enrolment by level, 2025</h2>
        ${shareBars(
          [
            { name: "Primary", value: EDUCATION.primaryEnrolment },
            { name: "Secondary", value: EDUCATION.secondaryEnrolment },
            { name: "Tertiary", value: EDUCATION.tertiaryEnrolment },
          ],
          "Enrolment rates in Nusara, 2025, percent",
        )}
        ${sourceNote("NSO, Education Statistics 2025. Net enrolment rates.")}
        <h2>How education has changed</h2>
        <ul class="bullets">
          <li>Literacy rose from 93.8% in 2015 to ${EDUCATION.literacy}% in 2025.</li>
          <li>Tertiary enrolment more than doubled since 2015, when it was 19.6%.</li>
          <li>Girls now outnumber boys in tertiary education: 52.4% of students.</li>
          <li>Education spending was 4.1% of GDP in 2025.</li>
        </ul>
      </div>
    </section>`;
}

export function regionsView() {
  const rows = PROVINCES.map(
    (p) => `<tr><td>${p.name}</td><td data-sort="${p.population}">${p.population.toLocaleString("en-US")}</td><td data-sort="${p.gdpPerCapita}">$${p.gdpPerCapita.toLocaleString("en-US")}</td><td data-sort="${p.unemployment}">${p.unemployment.toFixed(1)}%</td></tr>`,
  ).join("");
  const options = PROVINCES.map((p) => `<option value="${p.name}">${p.name}</option>`).join("");
  return `${pageHead("Regions", "Regions", "Nusara has 12 provinces. Almera, home to the capital Kota Nusara, holds one in five residents and the highest income per person.")}
    <section>
      <h2>All provinces, 2025</h2>
      <p>Tap a column heading to sort the table. Pick a province below to see it on its own.</p>
      <table class="data-table sortable" id="province-table">
        <thead><tr>
          <th scope="col" data-key="name">Province</th>
          <th scope="col" data-key="population">Population (thousands)</th>
          <th scope="col" data-key="gdpPerCapita">GDP per capita (USD)</th>
          <th scope="col" data-key="unemployment">Unemployment</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
      ${sourceNote("NSO, Regional Statistics 2025. Population in thousands; GDP per capita in USD; unemployment in percent of the labour force.")}
    </section>
    <section class="split">
      <div>
        <h2>One province at a time</h2>
        <label class="search-label">Province
          <select id="province-select">${options}</select>
        </label>
        <div id="province-detail"></div>
      </div>
      <div>
        <h2>Population by province, 2025</h2>
        ${shareBars(PROVINCES.map((p) => ({ name: p.name, value: Math.round((p.population / 18400) * 1000) / 10 })), "Share of Nusara's population by province, 2025, percent")}
        ${sourceNote("NSO, Regional Statistics 2025. Shares of the 18.4 million total.")}
      </div>
    </section>`;
}

export function sourcesView() {
  return `${pageHead("About", "Sources & methods", "Everything on this site comes from the Nusara Statistics Office. Figures are free to reuse with attribution to the NSO.")}
    <section>
      <h2>Where the figures come from</h2>
      <table class="data-table"><thead><tr><th scope="col">Release</th><th scope="col">Latest</th><th scope="col">Next</th></tr></thead><tbody>
        <tr><td>Population Estimates</td><td>June 2025</td><td>June 2026</td></tr>
        <tr><td>National Accounts (GDP)</td><td>12 Nov 2025</td><td>11 Feb 2026</td></tr>
        <tr><td>Labour Force Survey</td><td>28 Oct 2025</td><td>27 Jan 2026</td></tr>
        <tr><td>Consumer Price Index</td><td>3 Nov 2025</td><td>2 Dec 2025</td></tr>
        <tr><td>Vital Statistics</td><td>September 2025</td><td>September 2026</td></tr>
        <tr><td>Education Statistics</td><td>August 2025</td><td>August 2026</td></tr>
        <tr><td>Regional Statistics</td><td>30 Sep 2025</td><td>30 Sep 2026</td></tr>
        <tr><td>International Trade Statistics</td><td>October 2025</td><td>Monthly</td></tr>
      </tbody></table>
      ${sourceNote("NSO release calendar, November 2025.")}
    </section>
    <section class="split">
      <div>
        <h2>How the figures are made</h2>
        <ul class="bullets">
          <li>Population estimates combine the 2024 census with births, deaths and migration records.</li>
          <li>GDP follows the 2008 System of National Accounts; growth is in constant 2020 prices.</li>
          <li>The Labour Force Survey interviews 24,000 households every quarter.</li>
          <li>The CPI tracks 420 goods and services in 36 towns, priced monthly.</li>
          <li>Regional figures are compiled from the same surveys, cut by province.</li>
        </ul>
      </div>
      <div>
        <h2>About the NSO</h2>
        <p>The Nusara Statistics Office is the country's independent statistics authority, founded in 1962. It publishes all of its figures free of charge and revises them openly: when a figure changes, the old value stays visible with the revision noted.</p>
        <p>Contact: Kota Nusara, 1 Statistics Square · <a href="#/sources">statistics@nusara.example</a> · Figures on this site were last updated 12 November 2025.</p>
      </div>
    </section>`;
}
