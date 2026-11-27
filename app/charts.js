// Small SVG chart builders for the Nusara statistics site.
//
// Every chart is drawn by these functions from the datasets in data.js —
// no chart library, no network request, and the same input always draws the
// same SVG. Colours come from the site palette: deep teal for the series,
// warm amber for the highlight, slate for axes and labels.

const TEAL = "#0f766e";
const TEAL_LIGHT = "#14b8a6";
const AMBER = "#d97706";
const SLATE = "#475569";
const GRID = "#e2e8f0";

function niceMax(value) {
  // Round the axis maximum up to a tidy step so gridlines land on round numbers.
  const step = value <= 10 ? 1 : value <= 50 ? 5 : value <= 200 ? 20 : 50;
  return Math.ceil(value / step) * step;
}

function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function axisLabels(max, steps) {
  const labels = [];
  for (let i = 0; i <= steps; i += 1) {
    labels.push(((max * i) / steps).toFixed(max < 10 ? 1 : 0));
  }
  return labels;
}

// A line chart with dots, a filled area under the line and labelled axes.
// series: [{year, value}], label: y-axis unit shown in the chart title.
export function lineChart(series, label, width = 640, height = 260) {
  const padL = 44;
  const padR = 12;
  const padT = 14;
  const padB = 28;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const values = series.map((p) => p.value);
  const max = niceMax(Math.max(...values) * 1.08);
  const min = Math.min(0, ...values) < 0 ? Math.floor(Math.min(...values) * 1.15) : 0;
  const x = (i) => padL + (i * innerW) / (series.length - 1);
  const y = (v) => padT + innerH - ((v - min) / (max - min)) * innerH;
  const points = series.map((p, i) => `${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  const area = `${padL},${y(min)} ${points} ${x(series.length - 1)},${y(min)}`;
  let grid = "";
  for (let i = 0; i <= 4; i += 1) {
    const gy = padT + (i * innerH) / 4;
    const gv = max - ((max - min) * i) / 4;
    grid += `<line x1="${padL}" y1="${gy}" x2="${width - padR}" y2="${gy}" stroke="${GRID}" stroke-width="1"/>` +
      `<text x="${padL - 6}" y="${gy + 4}" text-anchor="end" font-size="11" fill="${SLATE}">${gv.toFixed(max < 10 ? 1 : 0)}</text>`;
  }
  const dots = series
    .map((p, i) => `<circle cx="${x(i)}" cy="${y(p.value)}" r="3.5" fill="${TEAL}"><title>${p.year}: ${p.value}</title></circle>`)
    .join("");
  const yearTicks = series
    .filter((p, i) => i % 2 === 0 || i === series.length - 1)
    .map((p, i) => {
      const idx = series.indexOf(p);
      return `<text x="${x(idx)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="${SLATE}">${p.year}</text>`;
    })
    .join("");
  const last = series[series.length - 1];
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(label)} line chart, latest value ${last.value} in ${last.year}" preserveAspectRatio="xMidYMid meet">` +
    `${grid}<polygon points="${area}" fill="${TEAL_LIGHT}" opacity="0.18"/>` +
    `<polyline points="${points}" fill="none" stroke="${TEAL}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>` +
    `${dots}${yearTicks}</svg>`;
}

// A vertical bar chart. Negative values draw below the zero line.
export function barChart(series, label, width = 640, height = 260) {
  const padL = 44;
  const padR = 12;
  const padT = 14;
  const padB = 28;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const values = series.map((p) => p.value);
  const top = niceMax(Math.max(...values, 0) * 1.08);
  const bottom = Math.min(0, ...values) < 0 ? Math.floor(Math.min(...values) * 1.15) : 0;
  const y = (v) => padT + innerH - ((v - bottom) / (top - bottom)) * innerH;
  const slot = innerW / series.length;
  const barW = Math.min(34, slot * 0.62);
  let grid = "";
  for (let i = 0; i <= 4; i += 1) {
    const gy = padT + (i * innerH) / 4;
    const gv = top - ((top - bottom) * i) / 4;
    grid += `<line x1="${padL}" y1="${gy}" x2="${width - padR}" y2="${gy}" stroke="${GRID}" stroke-width="1"/>` +
      `<text x="${padL - 6}" y="${gy + 4}" text-anchor="end" font-size="11" fill="${SLATE}">${gv.toFixed(top < 10 ? 1 : 0)}</text>`;
  }
  const bars = series
    .map((p, i) => {
      const bx = padL + i * slot + (slot - barW) / 2;
      const by = p.value >= 0 ? y(p.value) : y(0);
      const bh = Math.abs(y(p.value) - y(0));
      const fill = p.value < 0 ? AMBER : TEAL;
      return `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(bh, 1).toFixed(1)}" rx="2" fill="${fill}"><title>${p.year}: ${p.value}</title></rect>` +
        `<text x="${(bx + barW / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="${SLATE}">${p.year}</text>`;
    })
    .join("");
  const last = series[series.length - 1];
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(label)} bar chart, latest value ${last.value} in ${last.year}" preserveAspectRatio="xMidYMid meet">` +
    `${grid}${bars}</svg>`;
}

// A horizontal bar chart for shares (sectors, age groups, export items).
// parts: [{name, value}] where value is a percent.
export function shareBars(parts, label, width = 640) {
  const rowH = 34;
  const height = 18 + parts.length * rowH + 8;
  const max = niceMax(Math.max(...parts.map((p) => p.value)) * 1.1);
  const rows = parts
    .map((p, i) => {
      const y = 18 + i * rowH;
      const bw = ((p.value / max) * (width - 190)).toFixed(1);
      return `<text x="0" y="${y + 15}" font-size="13" fill="#0f172a">${esc(p.name)}</text>` +
        `<rect x="180" y="${y}" width="${bw}" height="20" rx="3" fill="${i === 0 ? AMBER : TEAL}"><title>${esc(p.name)}: ${p.value}%</title></rect>` +
        `<text x="${190 + Number(bw)}" y="${y + 15}" font-size="13" font-weight="700" fill="#0f172a">${p.value}%</text>`;
    })
    .join("");
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(label)}" preserveAspectRatio="xMidYMid meet">${rows}</svg>`;
}

// A donut chart for a two- or three-part split, with a legend.
export function donutChart(parts, label, size = 220) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const colours = [TEAL, AMBER, TEAL_LIGHT, "#334155", "#94a3b8"];
  const total = parts.reduce((sum, p) => sum + p.value, 0);
  let offset = 25; // start at the top
  const slices = parts
    .map((p, i) => {
      const frac = p.value / total;
      const large = frac > 0.5 ? 1 : 0;
      const a0 = ((offset - 90) * Math.PI) / 180;
      const a1 = ((offset + frac * 360 - 90) * Math.PI) / 180;
      const x0 = cx + r * Math.cos(a0);
      const y0 = cy + r * Math.sin(a0);
      const x1 = cx + r * Math.cos(a1);
      const y1 = cy + r * Math.sin(a1);
      offset += frac * 360;
      return `<path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${colours[i % colours.length]}"><title>${esc(p.name)}: ${p.value}%</title></path>`;
    })
    .join("");
  const hole = `<circle cx="${cx}" cy="${cy}" r="${(r * 0.58).toFixed(1)}" fill="#ffffff"/>`;
  const legend = parts
    .map((p, i) => `<span class="legend-item"><span class="swatch" style="background:${colours[i % colours.length]}"></span>${esc(p.name)} — ${p.value}%</span>`)
    .join("");
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc(label)}" width="${size}" height="${size}">${slices}${hole}<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">${total.toFixed(0)}%</text><text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="${SLATE}">of total</text></svg><div class="legend">${legend}</div></div>`;
}
