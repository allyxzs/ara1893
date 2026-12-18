// ARA 1893 National Parks Trip Planner — core (zero dependencies).
export interface Trail { name: string; km: number; difficulty: string }
export interface Park {
  name: string; gateway: string; entry_day: number; annual_pass: number;
  planned_days: number; lodging_night: number; trails: Trail[];
}
export interface Input { budget?: number; parks: Park[] }

export const demoData: Input = { budget: 900, parks: [
  { name: "Canyon Verde", gateway: "Vila Pedra", entry_day: 35, annual_pass: 80, planned_days: 4, lodging_night: 95,
    trails: [{ name: "Rim Loop", km: 12, difficulty: "moderate" }, { name: "Falls Path", km: 6, difficulty: "easy" }, { name: "Canyon Floor", km: 18, difficulty: "hard" }] },
  { name: "Lagoa Azul", gateway: "Porto Lago", entry_day: 28, annual_pass: 70, planned_days: 2, lodging_night: 80,
    trails: [{ name: "Shore Walk", km: 8, difficulty: "easy" }, { name: "Reed Boardwalk", km: 5, difficulty: "easy" }] },
  { name: "Serra do Vento", gateway: "Alto Vento", entry_day: 40, annual_pass: 90, planned_days: 6, lodging_night: 105,
    trails: [{ name: "Summit Ridge", km: 22, difficulty: "hard" }, { name: "Pine Traverse", km: 14, difficulty: "moderate" }, { name: "Meadow Circuit", km: 9, difficulty: "easy" }] },
  { name: "Dunas do Sul", gateway: "Praia Sul", entry_day: 22, annual_pass: 60, planned_days: 3, lodging_night: 75,
    trails: [{ name: "Dune Crest", km: 7, difficulty: "moderate" }, { name: "Lagoon Crossing", km: 11, difficulty: "moderate" }] },
]};

const rank: Record<string, number> = { easy: 1, moderate: 2, hard: 3 };
const round2 = (v: number) => Math.round(v * 100) / 100;

export function plan(input: Input) {
  if (!input.parks?.length) throw new Error("no parks");
  const items = input.parks.map((p) => {
    if (p.entry_day <= 0 || p.annual_pass <= 0 || p.planned_days < 1) throw new Error("invalid park: " + p.name);
    const breakEven = Math.ceil(p.annual_pass / p.entry_day);
    const dailyTotal = p.entry_day * p.planned_days;
    const usePass = p.annual_pass <= dailyTotal;
    const passCost = Math.min(p.annual_pass, dailyTotal);
    const lodging = p.lodging_night * p.planned_days;
    const trailKm = p.trails.reduce((a, t) => a + t.km, 0);
    const hardest = [...p.trails].sort((a, b) =>
      (rank[b.difficulty] ?? 0) - (rank[a.difficulty] ?? 0) || b.km - a.km)[0];
    const total = round2(passCost + lodging);
    return {
      name: p.name, cost: total, metric: trailKm,
      sub: p.gateway + " · " + p.planned_days + " days · " + (usePass ? "annual pass" : "daily entry"),
      badge: usePass ? "pass saves " + round2(dailyTotal - p.annual_pass) : "daily is cheaper",
      gateway: p.gateway, break_even_days: breakEven, use_annual_pass: usePass,
      pass_cost: round2(passCost), lodging_total: round2(lodging), total,
      trail_km: trailKm, hardest_trail: hardest ? hardest.name : null,
      within_budget: input.budget ? total <= input.budget : null,
    };
  });
  const ranked = [...items].sort((a, b) => a.total - b.total);
  return { items, cheapest: ranked[0].name, budget: input.budget ?? null,
    pass_wins: items.filter((x) => x.use_annual_pass).map((x) => x.name) };
}

export function show(result: ReturnType<typeof plan>, lang = "en"): string {
  const titles: Record<string, string> = {
    en: "ARA 1893 — National Parks Trip Planner (demo, 2026-12-18)",
    pt: "ARA 1893 — Planejador de Parques Nacionais (demo, 2026-12-18)",
    es: "ARA 1893 — Planificador de Parques Nacionales (demo, 2026-12-18)",
  };
  const lines = [titles[lang] ?? titles.en];
  for (const x of result.items) {
    lines.push("- " + x.name.padEnd(16) + " " + x.sub + " · break-even " + x.break_even_days +
      "d · trails " + x.trail_km + " km · hardest " + x.hardest_trail + " · total " + x.total.toFixed(2));
  }
  lines.push(result.items.length + " parks · cheapest " + result.cheapest +
    " · annual pass wins: " + (result.pass_wins.join(", ") || "none"));
  return lines.join("\n");
}
