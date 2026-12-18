import { createServer } from "node:http";
import { plan, demoData, type Input } from "./core.ts";
import { PAGE } from "./pagina.ts";

export const PORT = 18930;
export function makeServer() {
  return createServer((req, res) => {
    const send = (code: number, type: string, body: string) => {
      res.writeHead(code, { "Content-Type": type }); res.end(body);
    };
    if (req.url === "/api/health") return send(200, "application/json", '{"ok":true,"agente":"ara1893","porta":18930}');
    if (req.url === "/api/demo") return send(200, "application/json", JSON.stringify(plan(demoData)));
    if (req.url === "/api/plan" && req.method === "POST") {
      let raw = "";
      req.on("data", (c) => { raw += c; });
      req.on("end", () => {
        try { send(200, "application/json", JSON.stringify(plan(JSON.parse(raw) as Input))); }
        catch (e) { send(400, "application/json", JSON.stringify({ error: String((e as Error).message) })); }
      });
      return;
    }
    if (req.url === "/" || req.url === "/index.html") return send(200, "text/html; charset=utf-8", PAGE);
    send(404, "application/json", '{"error":"not found"}');
  });
}
