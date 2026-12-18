# ARA 1565 · Seletor de Licenças de Código Aberto

[English](README.md) · **Português** · [Español](README.es.md)

![ARA 1565 Seletor de Licenças de Código Aberto demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1565 logo" width="96" align="left">

**Pese a liberdade permissiva contra os deveres do copyleft — localmente, antes de publicar.**

Open source license comparison and picker — balança de licenças · só local. Tudo roda na sua máquina: só biblioteca padrão, zero dependências, sem telemetria, sem rede externa, sem CDN. Suas entradas nunca saem de `127.0.0.1`.

<br clear="left">

![A página local](assets/print.png)

## O que faz

- Catálogo de oito licenças (MIT, Unlicense, BSD-3-Clause, Apache-2.0, MPL-2.0, LGPL-3.0, GPL-3.0, AGPL-3.0) com nível de copyleft, patentes, atribuição e permissividade.
- Pontuação por preferências: copyleft, patentes, código fechado e serviço em rede viram nota de 0–100 com alertas explícitos.
- Lista ordenada com próximos passos honestos — ler o texto completo, enviar avisos, conferir dependências.
- **Trilingual interface** — complete EN (default) / PT / ES page with a visible selector and the preference saved in `localStorage`; READMEs in the three languages.

![Notas da demo determinística, geradas pelo próprio agente](assets/grafico.svg)

## Exemplo real (demo determinística)

```console
$ ./bin/ara1565 demo
ARA 1565 — Open Source License Picker (demo, 2026-12-18)
- Apache License 2.0  score 90  strong_fit  [attribution_required]
- Mozilla Public License 2.0  score 69  possible  [attribution_required]
- GNU LGPL v3  score 69  possible  [attribution_required]
- The Unlicense  score 60  possible  [patent_missing]
- MIT License  score 60  possible  [patent_missing, attribution_required]
- BSD 3-Clause  score 60  possible  [patent_missing, attribution_required]
- GNU GPL v3  score 41  poor_fit  [copyleft_mismatch, attribution_required]
- GNU AGPL v3  score 11  poor_fit  [copyleft_mismatch, attribution_required, network_copyleft]
8 items · average 57.5 · flagged 2 · top Apache License 2.0
next: read_full_text, add_notice, check_dependencies, keep_license_file, seek_counsel
```

Input format: Objeto de preferências: `project`, `copyleft` (none|weak|strong|network), `patentGrant`, `closedSource`, `networkService`, `attributionOk` (booleanos).

```console
./bin/ara1565 pick exemplo/preferences.json
./bin/ara1565 pick exemplo/preferences.json --json
```

## Como rodar

Requires Node.js 22.18+ (native TypeScript type stripping). Sem instalação, sem dependências, sem conta. O servidor escuta só em `127.0.0.1:15650`.

```console
./bin/ara1565 demo            # offline deterministic demo (fictional data, 2026-12-18)
./bin/ara1565 pick exemplo/preferences.json
./bin/ara1565 grafico         # deterministic SVG chart
./bin/ara1565 serve           # http://127.0.0.1:15650/
./bin/ara1565 --version
make test
make check                   # tests + chart diff + demo + example
```

CLI accepts `--lang en|pt|es` for its title line; the page and READMEs cover the three languages fully.

## API local

| Rota | Descrição |
|---|---|
| `GET /` | Página trilíngue (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1565","porta":15650}` |
| `GET /api/demo` | Deterministic demo analysis |
| `POST /api/pick` | Main analysis (JSON body as above) |

Entrada inválida retorna HTTP 400 com mensagem `error` clara.

## Testes

```console
make test
```

14 testes cobrem as regras do núcleo, validação, demo e gráfico determinísticos, o contrato HTTP e a regra trilíngue (dicionários EN/PT/ES com as mesmas chaves, seletor + preferência salva + inglês padrão no HTML servido, e os três READMEs se linkando).

## Privacidade

Tudo roda na sua máquina: só biblioteca padrão, zero dependências, sem telemetria, sem rede externa, sem CDN. Suas entradas nunca saem de `127.0.0.1`.

## Limites honestos

Este seletor é um auxílio educacional de comparação, não é aconselhamento jurídico. Os resumos são simplificados; só o texto completo da licença e assessoria jurídica qualificada dizem suas obrigações reais.

## Licença

MIT — veja [LICENSE](LICENSE). Copyright (c) 2026 allyxzs.
