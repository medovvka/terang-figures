import { drawLine } from "./chart.js";
import { markCurrentPage } from "./shell.js";

const GROWTH = [
  { label: "2019", value: 5.02 },
  { label: "2020", value: -2.07 },
  { label: "2021", value: 3.7 },
  { label: "2022", value: 5.31 },
  { label: "2023", value: 5.05 },
  { label: "2024", value: 5.03 },
];

markCurrentPage();
drawLine(document.querySelector("#growth"), GROWTH, "percent");
