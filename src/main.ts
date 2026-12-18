import { readFileSync, writeFileSync } from "node:fs";
import { plan, demoData, show, type Input } from "./core.ts";
import { demoChart } from "./grafico.ts";
import { makeServer, PORT } from "./servidor.ts";

const args = process.argv.slice(2);
let lang = "en";
const li = args.indexOf("--lang");
if (li >= 0) { lang = args[li + 1] ?? "en"; args.splice(li, 2); }
const cmd = args[0] ?? "demo";
try {
  if (cmd === "--version" || cmd === "version") console.log("ara1893 1.0.0");
  else if (cmd === "demo") console.log(show(plan(demoData), lang));
  else if (cmd === "plan") {
    if (!args[1]) throw new Error("usage: ara1893 plan exemplo/parks.json");
    console.log(show(plan(JSON.parse(readFileSync(args[1], "utf-8")) as Input), lang));
  } else if (cmd === "grafico") {
    const out = args[1];
    if (out) { writeFileSync(out, demoChart()); console.log("wrote " + out); }
    else process.stdout.write(demoChart());
  } else if (cmd === "serve") {
    makeServer().listen(PORT, "127.0.0.1", () =>
      console.log("ARA 1893 at http://127.0.0.1:" + PORT));
  } else {
    console.error("commands: demo | plan <file.json> | grafico [out.svg] | serve | --version [--lang en|pt|es]");
    process.exit(2);
  }
} catch (e) {
  console.error("error: " + (e as Error).message);
  process.exit(1);
}
