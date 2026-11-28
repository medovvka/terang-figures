import { drawBars } from "./chart.js";
import { markCurrentPage } from "./shell.js";

markCurrentPage();
drawBars(document.querySelector("#islands"), [
  { label: "Java", value: 55.93, display: "55.93%" },
  { label: "Sumatra", value: 21.81, display: "21.81%" },
  { label: "Sulawesi", value: 7.36, display: "7.36%" },
  { label: "Kalimantan", value: 6.18, display: "6.18%" },
  { label: "Bali–Nusa", value: 5.56, display: "5.56%" },
  { label: "Papua", value: 2.0, display: "2.00%" },
  { label: "Maluku", value: 1.17, display: "1.17%" },
]);
