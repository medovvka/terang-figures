import { drawBars, drawLine } from "./chart.js";
import { markCurrentPage } from "./shell.js";

markCurrentPage();
drawLine(document.querySelector("#inflation"), [
  { label: "2019", value: 2.72 },
  { label: "2020", value: 1.68 },
  { label: "2021", value: 1.87 },
  { label: "2022", value: 5.51 },
  { label: "2023", value: 2.61 },
  { label: "2024", value: 1.57 },
], "percent");
drawBars(document.querySelector("#groups"), [
  { label: "Personal care", value: 7.02, display: "+7.02%" },
  { label: "Restaurants", value: 2.48, display: "+2.48%" },
  { label: "Education", value: 1.94, display: "+1.94%" },
  { label: "Health", value: 1.93, display: "+1.93%" },
  { label: "Food", value: 1.9, display: "+1.90%" },
  { label: "Recreation", value: 1.17, display: "+1.17%" },
  { label: "Clothing", value: 1.16, display: "+1.16%" },
  { label: "Furnishings", value: 1.04, display: "+1.04%" },
  { label: "Housing", value: 0.59, display: "+0.59%" },
  { label: "Transport", value: -0.3, display: "−0.30%" },
  { label: "Information", value: -0.27, display: "−0.27%" },
]);
