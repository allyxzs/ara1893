<p align="center"><img src="assets/demo.gif" alt="ARA 1893 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1893 logo" width="120"></p>

# ARA 1893 — Planificador de Parques Nacionales

**Pases, senderos y pueblos puerta bajo el arco del parque — planificado localmente.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1893/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1893 compara parques nacionales: el día de equilibrio en que el pase anual supera la entrada diaria, la opción de pase más barata para tus días, alojamiento en el pueblo puerta, kilómetros totales de senderos y el sendero más duro, ordenados por coste del viaje.

- Panel oscuro premium con metáfora, paleta e interacción propias
- Interfaz trilingüe EN (predeterminado) / PT / ES con preferencia guardada
- CLI + API JSON local, demo offline determinista
- Gráfico SVG generado por el propio código, reproducible byte a byte

## Interfaz

![ARA 1893](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Sin dependencias externas. Solo biblioteca estándar. (Node 22+ (type stripping nativo), cero dependencias)

```bash
./bin/ara1893 demo
./bin/ara1893 plan exemplo/parks.json
./bin/ara1893 grafico assets/grafico.svg
./bin/ara1893 serve   # http://127.0.0.1:18930
make check
```

## Demo determinista

```text
ARA 1893 — National Parks Trip Planner (demo, 2026-12-18)
- Canyon Verde     Vila Pedra · 4 days · annual pass · break-even 3d · trails 36 km · hardest Canyon Floor · total 460.00
- Lagoa Azul       Porto Lago · 2 days · daily entry · break-even 3d · trails 13 km · hardest Shore Walk · total 216.00
- Serra do Vento   Alto Vento · 6 days · annual pass · break-even 3d · trails 45 km · hardest Summit Ridge · total 720.00
- Dunas do Sul     Praia Sul · 3 days · annual pass · break-even 3d · trails 18 km · hardest Lagoon Crossing · total 285.00
4 parks · cheapest Lagoa Azul · annual pass wins: Canyon Verde, Serra do Vento, Dunas do Sul
```

## Entrada de ejemplo

Datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente offline — mira [`exemplo/`](exemplo/).

## API local

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1893","porta":18930}` |
| GET | `/api/demo` | plan de la demo determinista en JSON |
| POST | `/api/plan` | tu entrada JSON, con la misma forma que el ejemplo |

## Pruebas

`make check` — pruebas unitarias/de integración (incluyendo paridad de diccionarios EN/PT/ES y los tres README), demo, comando en el ejemplo y diff byte a byte del gráfico.

## Privacidad

Local-first: el servidor escucha solo en 127.0.0.1, sin cuenta, sin telemetría, sin CDN y sin llamadas de red externas. Tu entrada nunca sale de tu máquina.

## Límites honestos

Precios de pases, cierres de senderos y permisos los fijan las autoridades del parque y cambian; confirma en la página oficial antes de ir. Los parques de la demo son ficticios.

## Licencia

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
