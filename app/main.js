// Router and controls for the Nusara statistics site.
//
// The site is one page, app/index.html, with hash routes: #/ is home and
// #/population, #/economy, #/labour, #/prices, #/health, #/education,
// #/regions and #/sources are the sections. main.js renders the view for the
// current route into <main id="app"> and wires the controls each page offers:
// the indicator search and chart-range switch on home, the line/bar switches
// on the chart pages, and the sortable table plus province picker on regions.
// Nothing here fetches anything: all figures live in data.js.

import {
  GDP,
  INFLATION,
  POPULATION,
  PROVINCES,
  UNEMPLOYMENT,
} from "./data.js";
import { barChart, lineChart } from "./charts.js";
import {
  economyView,
  educationView,
  healthView,
  homeView,
  labourView,
  populationView,
  pricesView,
  regionsView,
  sourcesView,
} from "./views.js";

const ROUTES = {
  "": { view: homeView, title: "Nusara Statistics — National Statistics Office" },
  population: { view: populationView, title: "Population — Nusara Statistics" },
  economy: { view: economyView, title: "Economy — Nusara Statistics" },
  labour: { view: labourView, title: "Labour — Nusara Statistics" },
  prices: { view: pricesView, title: "Prices — Nusara Statistics" },
  health: { view: healthView, title: "Health — Nusara Statistics" },
  education: { view: educationView, title: "Education — Nusara Statistics" },
  regions: { view: regionsView, title: "Regions — Nusara Statistics" },
  sources: { view: sourcesView, title: "Sources & methods — Nusara Statistics" },
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, "");
  return Object.prototype.hasOwnProperty.call(ROUTES, hash) ? hash : "";
}

function markActiveNav(route) {
  document.querySelectorAll("nav a").forEach((a) => {
    const target = a.getAttribute("href").replace(/^#\/?/, "");
    a.classList.toggle("active", target === route);
    if (target === route) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}

function wireChartToggle(containerId, series, label, initial) {
  // A pair of Line/Bars buttons that re-draw one chart. The buttons carry
  // data-chart="line" or "bar"; the active one is highlighted.
  const container = document.getElementById(containerId);
  if (!container) return;
  const host = container.closest("section");
  if (!host) return;
  host.querySelectorAll(".chart-toggle .toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      host.querySelectorAll(".chart-toggle .toggle").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const kind = btn.dataset.chart;
      container.innerHTML = kind === "bar" ? barChart(series, label) : lineChart(series, label);
    });
  });
}

function wireHome() {
  const search = document.getElementById("indicator-search");
  const grid = document.getElementById("indicator-grid");
  if (search && grid) {
    search.addEventListener("input", () => {
      const needle = search.value.trim().toLowerCase();
      grid.querySelectorAll(".stat-card").forEach((card) => {
        card.style.display = !needle || card.dataset.search.includes(needle) ? "" : "none";
      });
    });
  }
  const chartHost = document.getElementById("home-population-chart");
  if (chartHost) {
    const host = chartHost.closest("section");
    host.querySelectorAll(".chart-toggle .toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        host.querySelectorAll(".chart-toggle .toggle").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const years = Number(btn.dataset.range);
        chartHost.innerHTML = lineChart(POPULATION.slice(-years), "Population of Nusara, millions");
      });
    });
  }
}

function wireRegions() {
  const table = document.getElementById("province-table");
  if (table) {
    const body = table.querySelector("tbody");
    const rows = Array.from(body.querySelectorAll("tr"));
    let ascending = true;
    let lastKey = "";
    table.querySelectorAll("thead th").forEach((th) => {
      th.addEventListener("click", () => {
        const key = th.dataset.key;
        ascending = key === lastKey ? !ascending : true;
        lastKey = key;
        const col = Array.from(th.parentNode.children).indexOf(th);
        rows.sort((a, b) => {
          const av = a.children[col].dataset.sort ?? a.children[col].textContent;
          const bv = b.children[col].dataset.sort ?? b.children[col].textContent;
          const an = Number(av);
          const bn = Number(bv);
          const cmp = Number.isNaN(an) || Number.isNaN(bn) ? String(av).localeCompare(String(bv)) : an - bn;
          return ascending ? cmp : -cmp;
        });
        rows.forEach((row) => body.appendChild(row));
        table.querySelectorAll("thead th").forEach((h) => h.removeAttribute("aria-sort"));
        th.setAttribute("aria-sort", ascending ? "ascending" : "descending");
      });
    });
  }
  const select = document.getElementById("province-select");
  const detail = document.getElementById("province-detail");
  if (select && detail) {
    const showProvince = (name) => {
      const p = PROVINCES.find((prov) => prov.name === name) ?? PROVINCES[0];
      const share = ((p.population / 18400) * 100).toFixed(1);
      detail.innerHTML = `<table class="data-table"><tbody>
        <tr><th scope="row">Population, 2025</th><td>${p.population.toLocaleString("en-US")} thousand (${share}% of Nusara)</td></tr>
        <tr><th scope="row">GDP per capita, 2025</th><td>$${p.gdpPerCapita.toLocaleString("en-US")}</td></tr>
        <tr><th scope="row">Unemployment, Sep 2025</th><td>${p.unemployment.toFixed(1)}%</td></tr>
        </tbody></table>
        <p class="source">Source: NSO, Regional Statistics 2025.</p>`;
    };
    select.addEventListener("change", () => showProvince(select.value));
    showProvince(select.value);
  }
}

function render() {
  const route = currentRoute();
  const entry = ROUTES[route];
  document.title = entry.title;
  document.getElementById("app").innerHTML = entry.view();
  markActiveNav(route);
  window.scrollTo(0, 0);
  if (route === "") wireHome();
  if (route === "population") wireChartToggle("population-chart", POPULATION, "Population of Nusara, millions");
  if (route === "economy") wireChartToggle("gdp-chart", GDP, "Gross domestic product of Nusara, USD billion");
  if (route === "labour") wireChartToggle("unemployment-chart", UNEMPLOYMENT, "Unemployment rate of Nusara, percent of labour force");
  if (route === "prices") wireChartToggle("inflation-chart", INFLATION, "Consumer price inflation in Nusara, percent year on year");
  if (route === "regions") wireRegions();
}

window.addEventListener("hashchange", render);
render();
