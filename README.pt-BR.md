<p align="center"><img src="assets/demo.gif" alt="ARA 1893 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1893 logo" width="120"></p>

# ARA 1893 — Planejador de Parques Nacionais

**Passes, trilhas e cidades-porta sob o arco do parque — planejado localmente.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1893/actions/workflows/ci.yml/badge.svg)

## O que faz

ARA 1893 compara parques nacionais: o dia de equilíbrio em que o passe anual vence a entrada diária, a escolha de passe mais barata para os seus dias, hospedagem na cidade-porta, quilômetros totais de trilhas e a trilha mais dura, ordenados pelo custo da viagem.

- Dashboard escuro premium com metáfora, paleta e interação próprias
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo offline determinística
- Gráfico SVG gerado pelo próprio código, reproduzível byte a byte

## Interface

![ARA 1893](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

Sem dependências externas. Só biblioteca padrão. (Node 22+ (type stripping nativo), zero dependências)

```bash
./bin/ara1893 demo
./bin/ara1893 plan exemplo/parks.json
./bin/ara1893 grafico assets/grafico.svg
./bin/ara1893 serve   # http://127.0.0.1:18930
make check
```

## Demo determinística

```text
ARA 1893 — National Parks Trip Planner (demo, 2026-12-18)
- Canyon Verde     Vila Pedra · 4 days · annual pass · break-even 3d · trails 36 km · hardest Canyon Floor · total 460.00
- Lagoa Azul       Porto Lago · 2 days · daily entry · break-even 3d · trails 13 km · hardest Shore Walk · total 216.00
- Serra do Vento   Alto Vento · 6 days · annual pass · break-even 3d · trails 45 km · hardest Summit Ridge · total 720.00
- Dunas do Sul     Praia Sul · 3 days · annual pass · break-even 3d · trails 18 km · hardest Lagoon Crossing · total 285.00
4 parks · cheapest Lagoa Azul · annual pass wins: Canyon Verde, Serra do Vento, Dunas do Sul
```

## Entrada de exemplo

Dados fictícios e fixos (data de referência 2026-12-18), totalmente offline — veja [`exemplo/`](exemplo/).

## API local

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1893","porta":18930}` |
| GET | `/api/demo` | plano da demo determinística em JSON |
| POST | `/api/plan` | sua entrada JSON, no mesmo formato do exemplo |

## Testes

`make check` — testes unitários/de integração (incluindo paridade dos dicionários EN/PT/ES e os três READMEs), demo, comando no exemplo e diff byte a byte do gráfico.

## Privacidade

Local-first: o servidor escuta só em 127.0.0.1, sem conta, sem telemetria, sem CDN e sem chamada de rede externa. Sua entrada nunca sai da sua máquina.

## Limites honestos

Preços de passes, fechamentos de trilhas e permissões são definidos pelas autoridades do parque e mudam; confirme na página oficial do parque antes de ir. Os parques da demo são fictícios.

## Licença

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
