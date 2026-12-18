import { plan, demoData } from "./core.ts";

export function chartSvg(result: ReturnType<typeof plan>): string {
  const mx = Math.max(...result.items.map((x) => x.cost)) || 1;
  const rows = result.items.map((x, i) => {
    const y = 70 + i * 64, w = (520 * x.cost) / mx;
    return '<text x="24" y="' + (y + 22) + '" fill="#e8eef7" font-size="17">' + x.name + "</text>" +
      '<rect x="24" y="' + (y + 30) + '" width="' + w.toFixed(2) + '" height="20" rx="9" fill="#a3e635"/>' +
      '<text x="' + (34 + w).toFixed(2) + '" y="' + (y + 46) + '" fill="#f59e0b" font-size="16">' + x.cost.toFixed(2) + "</text>";
  }).join("");
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 360">' +
    '<rect width="760" height="360" fill="#0d1424"/>' +
    '<text x="24" y="40" fill="#ffffff" font-size="23" font-weight="bold">ARA 1893 · trip cost by park</text>' +
    rows + "</svg>\n";
}
export const demoChart = () => chartSvg(plan(demoData));
