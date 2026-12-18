# ARA 1565 · Selector de Licencias de Código Abierto

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![ARA 1565 Selector de Licencias de Código Abierto demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1565 logo" width="96" align="left">

**Pesa la libertad permisiva frente a los deberes del copyleft — localmente, antes de publicar.**

Open source license comparison and picker — balanza de licencias · solo local. Todo funciona en tu máquina: solo biblioteca estándar, cero dependencias, sin telemetría, sin red externa, sin CDN. Tus entradas nunca salen de `127.0.0.1`.

<br clear="left">

![La página local](assets/print.png)

## Qué hace

- Catálogo de ocho licencias (MIT, Unlicense, BSD-3-Clause, Apache-2.0, MPL-2.0, LGPL-3.0, GPL-3.0, AGPL-3.0) con nivel de copyleft, patentes, atribución y permisividad.
- Puntuación por preferencias: copyleft, patentes, código cerrado y servicio en red se convierten en nota de 0–100 con alertas explícitas.
- Lista ordenada con próximos pasos honestos: leer el texto completo, incluir avisos, comprobar dependencias.
- **Trilingual interface** — complete EN (default) / PT / ES page with a visible selector and the preference saved in `localStorage`; READMEs in the three languages.

![Puntuaciones de la demo determinista, generadas por el propio agente](assets/grafico.svg)

## Ejemplo real (demo determinista)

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

Input format: Objeto de preferencias: `project`, `copyleft` (none|weak|strong|network), `patentGrant`, `closedSource`, `networkService`, `attributionOk` (booleanos).

```console
./bin/ara1565 pick exemplo/preferences.json
./bin/ara1565 pick exemplo/preferences.json --json
```

## Cómo ejecutar

Requires Node.js 22.18+ (native TypeScript type stripping). Sin instalación, sin dependencias, sin cuenta. El servidor escucha solo en `127.0.0.1:15650`.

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

| Ruta | Descripción |
|---|---|
| `GET /` | Página trilingüe (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1565","porta":15650}` |
| `GET /api/demo` | Deterministic demo analysis |
| `POST /api/pick` | Main analysis (JSON body as above) |

La entrada inválida devuelve HTTP 400 con un mensaje `error` claro.

## Pruebas

```console
make test
```

14 pruebas cubren las reglas del núcleo, la validación, la demo y el gráfico deterministas, el contrato HTTP y la regla trilingüe (diccionarios EN/PT/ES con las mismas claves, selector + preferencia guardada + inglés por defecto en el HTML servido, y los tres README enlazándose).

## Privacidad

Todo funciona en tu máquina: solo biblioteca estándar, cero dependencias, sin telemetría, sin red externa, sin CDN. Tus entradas nunca salen de `127.0.0.1`.

## Límites honestos

Este selector es una ayuda educativa de comparación, no es asesoramiento jurídico. Los resúmenes son simplificados; solo el texto completo de la licencia y la asesoría jurídica cualificada indican tus obligaciones reales.

## Licencia

MIT: ver [LICENSE](LICENSE). Copyright (c) 2026 allyxzs.
