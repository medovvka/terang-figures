const WIDTH = 640;
const HEIGHT = 240;

function svgText(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export function drawLine(svg, points, unit, height = HEIGHT) {
  const pad = { left: 46, right: 12, top: 16, bottom: 28 };
  const values = points.map((point) => point.value);
  let min = Math.min(0, ...values);
  let max = Math.max(0, ...values);
  const span = max - min || 1;
  min -= span * 0.08;
  max += span * 0.14;
  const innerW = WIDTH - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;
  const xAt = (index) => pad.left + (index / (points.length - 1)) * innerW;
  const yAt = (value) => pad.top + ((max - value) / (max - min)) * innerH;
  const line = points.map((point, index) => `${xAt(index).toFixed(1)},${yAt(point.value).toFixed(1)}`).join(" ");
  const step = span > 8 ? 2 : 1;
  const ticks = [];
  for (let tick = Math.ceil(min / step) * step; tick <= max; tick += step) ticks.push(tick);
  const grid = ticks.map((tick) => {
    const y = yAt(tick);
    const label = Number.isInteger(tick) ? String(tick) : tick.toFixed(1);
    return `<line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${WIDTH - pad.right}" y2="${y.toFixed(1)}" stroke="currentColor" stroke-opacity="${tick === 0 ? 0.45 : 0.15}"/>
      <text x="${pad.left - 8}" y="${(y + 3).toFixed(1)}" text-anchor="end">${svgText(label)}</text>`;
  });
  const dots = points
    .map((point, index) => {
      const x = xAt(index);
      const y = yAt(point.value);
      const anchor = index === 0 ? "start" : index === points.length - 1 ? "end" : "middle";
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.2" fill="var(--color-accent)">
        <title>${svgText(point.label)}: ${svgText(point.value)} ${svgText(unit)}</title>
      </circle>
      <text x="${x.toFixed(1)}" y="${height - 8}" text-anchor="${anchor}">${svgText(point.label)}</text>`;
    })
    .join("");
  svg.setAttribute("viewBox", `0 0 ${WIDTH} ${height}`);
  svg.setAttribute("preserveAspectRatio", "none");
  svg.setAttribute("role", "img");
  svg.classList.add("chart-line");
  svg.innerHTML = `${grid.join("")}
    <polyline points="${line}" fill="none" stroke="var(--color-accent)" stroke-width="2"/>
    ${dots}`;
}

export function drawBars(svg, rows) {
  const pad = { left: 132, right: 64, top: 8, bottom: 8 };
  const height = Math.max(120, rows.length * 28 + pad.top + pad.bottom);
  const innerW = WIDTH - pad.left - pad.right;
  const min = Math.min(0, ...rows.map((row) => row.value));
  const max = Math.max(0, ...rows.map((row) => row.value), 0.001);
  const span = max - min || 1;
  const zeroX = pad.left + ((0 - min) / span) * innerW;
  const bars = rows
    .map((row, index) => {
      const y = pad.top + index * 28;
      const end = pad.left + ((row.value - min) / span) * innerW;
      const x = Math.min(zeroX, end);
      const width = Math.max(Math.abs(end - zeroX), 1);
      const label = svgText(row.label);
      const printed = svgText(row.display ?? String(row.value));
      return `<text x="${pad.left - 8}" y="${y + 14}" text-anchor="end">${label}</text>
        <rect x="${x.toFixed(1)}" y="${y + 4}" width="${width.toFixed(1)}" height="14" fill="${row.value < 0 ? "var(--color-down)" : "var(--color-accent)"}"/>
        <text x="${(pad.left + innerW + 8).toFixed(1)}" y="${y + 15}">${printed}</text>`;
    })
    .join("");
  svg.setAttribute("viewBox", `0 0 ${WIDTH} ${height}`);
  svg.setAttribute("role", "img");
  svg.innerHTML = `${bars}<line x1="${zeroX.toFixed(1)}" y1="${pad.top}" x2="${zeroX.toFixed(1)}" y2="${height - pad.bottom}" stroke="currentColor" stroke-opacity="0.35"/>`;
}
