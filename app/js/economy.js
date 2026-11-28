import { drawBars, drawLine } from "./chart.js";
import { markCurrentPage } from "./shell.js";
import { signedPercent } from "./format.js";

const SERIES = {
  growth: {
    name: "Economic growth",
    unit: "percent, year on year",
    source: "Bank Indonesia, Economic Report on Indonesia, Table 2.1, citing BPS. 2023 is preliminary and 2024 is very preliminary. The 2024 rate matches the BPS national-accounts release of 5 February 2025.",
    points: [
      { label: "2019", value: 5.02 },
      { label: "2020", value: -2.07 },
      { label: "2021", value: 3.7 },
      { label: "2022", value: 5.31 },
      { label: "2023", value: 5.05 },
      { label: "2024", value: 5.03 },
    ],
  },
  inflation: {
    name: "Consumer-price inflation",
    unit: "percent, December on December",
    source: "Bank Indonesia, Economic Report on Indonesia, Table 2.1, citing BPS. December 2024 matches the BPS inflation release of 2 January 2025 (1.57 percent).",
    points: [
      { label: "2019", value: 2.72 },
      { label: "2020", value: 1.68 },
      { label: "2021", value: 1.87 },
      { label: "2022", value: 5.51 },
      { label: "2023", value: 2.61 },
      { label: "2024", value: 1.57 },
    ],
  },
  account: {
    name: "Current account",
    unit: "percent of GDP",
    source: "Bank Indonesia, Economic Report on Indonesia, Table 2.1. 2023 is preliminary and 2024 is very preliminary.",
    points: [
      { label: "2019", value: -2.71 },
      { label: "2020", value: -0.42 },
      { label: "2021", value: 0.3 },
      { label: "2022", value: 1.0 },
      { label: "2023", value: -0.15 },
      { label: "2024", value: -0.62 },
    ],
  },
};

const EXPENDITURE = [
  { label: "Nonprofit bodies", value: 12.48, display: "+12.48%" },
  { label: "Imports", value: 7.95, display: "+7.95%" },
  { label: "Government", value: 6.61, display: "+6.61%" },
  { label: "Exports", value: 6.51, display: "+6.51%" },
  { label: "Households", value: 5.11, display: "+5.11%" },
  { label: "Investment", value: 4.61, display: "+4.61%" },
];

function showSeries(key) {
  const series = SERIES[key];
  document.querySelector("#series-title").textContent = series.name;
  document.querySelector("#series-unit").textContent = series.unit;
  document.querySelector("#series-source").textContent = series.source;
  drawLine(document.querySelector("#trend"), series.points, series.unit, 150);
  const body = document.querySelector("#series-rows");
  body.replaceChildren();
  for (const point of series.points) {
    const row = document.createElement("tr");
    const year = document.createElement("td");
    const value = document.createElement("td");
    year.textContent = point.label;
    value.className = "num";
    value.textContent = signedPercent(point.value);
    row.append(year, value);
    body.append(row);
  }
  for (const button of document.querySelectorAll(".switch button")) {
    button.setAttribute("aria-pressed", button.dataset.series === key ? "true" : "false");
  }
}

markCurrentPage();
drawBars(document.querySelector("#expenditure"), EXPENDITURE);
for (const button of document.querySelectorAll(".switch button")) {
  button.addEventListener("click", () => showSeries(button.dataset.series));
}
showSeries("growth");
