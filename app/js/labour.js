import { drawBars } from "./chart.js";
import { markCurrentPage } from "./shell.js";

markCurrentPage();
drawBars(document.querySelector("#wages"), [
  { label: "Mining", value: 5.23, display: "5.23" },
  { label: "Men", value: 3.54, display: "3.54" },
  { label: "All employees", value: 3.27, display: "3.27" },
  { label: "Women", value: 2.77, display: "2.77" },
  { label: "Other services", value: 1.99, display: "1.99" },
]);
