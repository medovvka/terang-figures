import { drawBars } from "./chart.js";
import { markCurrentPage } from "./shell.js";

markCurrentPage();
drawBars(document.querySelector("#export-split"), [
  { label: "Non-oil and gas", value: 248.83, display: "248.83" },
  { label: "Oil and gas", value: 15.88, display: "15.88" },
]);
