import { groupThousands, oneDecimal } from "./format.js";
import { markCurrentPage } from "./shell.js";
import { PROVINCES, REGISTERED_PEOPLE } from "./data-provinces.js";

const ISLANDS = ["Java", "Sumatra", "Kalimantan", "Sulawesi", "Bali and Nusa Tenggara", "Maluku", "Papua"];

function readFilters() {
  const params = new URLSearchParams(location.search);
  return {
    query: params.get("q") ?? "",
    island: params.get("island") ?? "all",
    sort: params.get("sort") ?? "people",
  };
}

function writeFilters(filters) {
  const params = new URLSearchParams();
  if (filters.query) params.set("q", filters.query);
  if (filters.island !== "all") params.set("island", filters.island);
  if (filters.sort !== "people") params.set("sort", filters.sort);
  const next = params.toString();
  history.replaceState(null, "", next ? `?${next}` : location.pathname);
}

function matching(filters) {
  const query = filters.query.trim().toLowerCase();
  const rows = PROVINCES.filter((province) => {
    const islandOk = filters.island === "all" || province.island === filters.island;
    const queryOk = query === "" || province.name.toLowerCase().includes(query);
    return islandOk && queryOk;
  });
  rows.sort((a, b) => (filters.sort === "name" ? a.name.localeCompare(b.name) : b.people - a.people));
  return rows;
}

function render(filters) {
  const rows = matching(filters);
  const body = document.querySelector("#province-rows");
  body.replaceChildren();
  let people = 0;
  for (const province of rows) {
    people += province.people;
    const tr = document.createElement("tr");
    const name = document.createElement("td");
    const island = document.createElement("td");
    const count = document.createElement("td");
    const share = document.createElement("td");
    name.textContent = province.name;
    island.textContent = province.island;
    count.className = "num";
    count.textContent = groupThousands(province.people);
    share.className = "num col-share";
    share.textContent = oneDecimal((province.people / REGISTERED_PEOPLE) * 100) + "%";
    tr.append(name, island, count, share);
    body.append(tr);
  }
  const empty = document.querySelector("#province-empty");
  empty.hidden = rows.length !== 0;
  document.querySelector("#province-count").textContent =
    rows.length === 0
      ? "No province matches."
      : `${rows.length} provinces · ${groupThousands(people)} people · ${oneDecimal((people / REGISTERED_PEOPLE) * 100)}% of the register`;
  document.querySelector("#q").value = filters.query;
  document.querySelector("#sort").value = filters.sort;
  for (const button of document.querySelectorAll("[data-island]")) {
    button.setAttribute("aria-pressed", button.dataset.island === filters.island ? "true" : "false");
  }
}

markCurrentPage();
const filters = readFilters();
document.querySelector("#q").addEventListener("input", (event) => {
  filters.query = event.target.value;
  writeFilters(filters);
  render(filters);
});
document.querySelector("#sort").addEventListener("change", (event) => {
  filters.sort = event.target.value;
  writeFilters(filters);
  render(filters);
});
for (const button of document.querySelectorAll("[data-island]")) {
  button.addEventListener("click", () => {
    filters.island = button.dataset.island;
    writeFilters(filters);
    render(filters);
  });
}
render(filters);
