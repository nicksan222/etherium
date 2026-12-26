# Skeleton della repo

> **Per gli agenti:** eseguire con `superpowers:subagent-driven-development` o `superpowers:executing-plans`, un compito alla volta. Le caselle `- [ ]` tracciano l'avanzamento.

> **Aggiornamento del 26 dicembre 2026:** su richiesta di Nicholas la radice usa Bun 1.4.4 al posto di Yarn, come study, e il lavoro va direttamente su `main`. Dove il piano dice `yarn …` alla radice, vale `bun run …`. Yarn resta solo per installare `apps/twenty`, perché la CLI di Twenty pretende il suo `yarn.lock`. Le eliminazioni di schema si approvano nella descrizione della PR, non in `approved-deletions.json`. In CI il server parte con `twenty local start`, lo stesso comando che si usa in locale, invece dell'azione `spawn-twenty-app-dev-test`. `docs/spec.md` e `docs/implementation.md` non sono ancora nella repo.

**Obiettivo:** una repo vuota di funzionalità in cui un errore di forma, un test debole o un'eliminazione di schema non possono arrivare in `main`.

**Architettura:** monorepo Yarn con due app: `apps/twenty`, il gestionale, e `apps/landing`, il sito pubblico in Astro. Regole e script stanno in `tooling/` e valgono per tutta la repo. Tutto passa da `yarn check` alla radice, in locale e in CI.

**Stack:** Node 24, Yarn 4.18.1, Twenty 2.75.0, Astro 7.5.3, Vite+ 1.4.0 (oxlint, oxfmt, Vitest 5.0.5), Fallow 3.38.0, GitHub Actions.

**Modello:** `nicksan222/study` al commit `7e435523030d2d4ee6b4a2f708a75031e45cd00d`. Dove questo piano dice «da study», si copia da quel commit e si adatta.

**Fuori dal piano:** oggetti, campi, comandi, agenti AI, contenuti e grafica del sito, deploy. Sostituisce i compiti 1–3 del piano di implementazione; dal compito 4 si prosegue lì.

## Che cosa si prende da study

| In study | Qui | Perché |
| --- | --- | --- |
| Plugin oxlint proprio, una regola e un test per file | Uguale | È il cuore del metodo |
| Un test verifica che ogni regola sia attiva e provata | Uguale | Una regola spenta per sbaglio non si nota |
| `vp check --deny-warnings`, formato, import ordinati | Uguale | |
| Fallow: codice morto, cicli, confini, duplicati | Uguale, con le cartelle di Twenty come punti di ingresso | Senza, Fallow segnala come inutilizzate le entità che Twenty carica da sé |
| Un solo controllo obbligatorio, `Test and build` | Uguale | Un job saltato o annullato blocca il merge |
| Landing Astro con installazione separata | Il contrario: isolata è l'app Twenty | Vedi «Come sono collegate le app» |
| CRAP spento, nessuna soglia di coverage | **Accesi tutti e due** | Li hai chiesti, e su una repo vuota non costano nulla |
| Bun | Yarn e Node | Il template di Twenty richiede Yarn |
| Turbo | Rimandato | L'intero controllo dura circa 14 secondi. Si aggiunge quando supera i due minuti |
| 55 regole | 13 | Le altre riguardano NestJS, Drizzle, UI e desktop |

## Come sono collegate le app

`apps/twenty` **non è un workspace Yarn**. La CLI di Twenty pretende un `yarn.lock` accanto al `package.json` dell'app e lo spedisce al server, che lo usa per installare le dipendenze. Come workspace il lockfile sta alla radice e la build fallisce con `yarn.lock not found`. Quindi l'app è un progetto Yarn a sé dentro la stessa repo.

| Parte | Installazione | Lockfile |
| --- | --- | --- |
| `apps/landing`, `tooling`, `packages/*` | workspace della radice | `yarn.lock` |
| `apps/twenty` | progetto a sé | `apps/twenty/yarn.lock` |

`node tooling/scripts/prerequisites.ts --install` esegue entrambe, come lo script omonimo di study. Non può essere uno script Yarn: su un clone pulito Yarn non ne avvia nessuno prima dell'installazione.

Dalla separazione derivano tre regole:

- **Codice condiviso:** va in `packages/<nome>`, che nasce con il primo vero uso. La landing lo importa come workspace, Twenty tramite `paths` nel suo `tsconfig.json`. La build di Twenty lo include nel bundle: niente da installare sul server.
- **Le app non si importano tra loro.** Lo controlla Fallow.
- **Dipendenze sfuggite:** Node risale le cartelle, quindi `apps/twenty` può importare per sbaglio un pacchetto della radice. Né i tipi né Fallow se ne accorgono: lo ferma `architecture:check`, e in CI il job di Twenty installa solo il suo progetto.

La landing è un sito statico, senza segreti e senza accesso a Twenty. Pagine evento, moduli e approvazioni restano al portale di R3. Allora conviene chiedersi se farlo in Astro anziché in Next.js, per avere un solo framework web.

## Vincoli globali

- Versioni esatte per Twenty, Astro, Vite+, Vitest, coverage, Fallow e Stylistic. Mai `latest`, nemmeno in CI.
- Nessun codice di dominio, nemmeno di esempio. Gli esempi per le regole stanno nei loro test.
- Una regola nuova arriva insieme al suo test e all'attivazione come `error`. Niente avvisi.
- Un'eccezione è un commento sulla riga con il motivo. Quelle inutili fanno fallire il controllo.
- Codice e messaggi delle regole in inglese.
- Commit di una riga, massimo 80 caratteri, `type: description`. Nessun riferimento all'AI in commit e PR.
- Un compito, una PR. Gli agenti non fanno merge.

## Struttura finale

```text
.github/
  actions/setup/action.yml
  workflows/ci.yml  dependabot-auto-merge.yml
  dependabot.yml  pull_request_template.md
apps/
  twenty/                         progetto Yarn a sé
    package.json  yarn.lock  .yarnrc.yml
    tsconfig.json  tsconfig.spec.json  vite.integration.config.ts
    src/application-config.ts  src/default-role.ts
    src/constants/universal-identifiers.ts
    src/logic-functions/health-check.ts
    src/__tests__/                installazione su un server vero
  landing/                        workspace
    package.json  astro.config.ts  tsconfig.json
    src/layouts/Base.astro  src/pages/index.astro
docs/spec.md  docs/implementation.md  docs/skeleton.md
tooling/                          workspace
  fallow.jsonc
  oxc/fmt.ts  oxc/lint.ts
  oxc/plugin/index.ts             elenco delle regole
  oxc/plugin/rules/<regola>.ts    con <regola>.test.ts accanto
  oxc/plugin/test/                lint-rule.ts, wiring.test.ts
  architecture/check.ts           controlli che attraversano più file
  scripts/prerequisites.ts
  scripts/ci/required-lanes.ts  scripts/ci/schema-deletions.ts
AGENTS.md  CLAUDE.md  README.md
package.json  yarn.lock  tsconfig.json  vite.config.ts
```

Da qui in poi `src/` senza altro prefisso è `apps/twenty/src/`.

`src/domain`, `src/commands`, `src/repositories` e `packages/` nascono con il primo file vero. Regole, soglie e confini li conoscono già.

## Le regole

### Forma

| Regola `events/…` | Che cosa impone |
| --- | --- |
| `source-layout` | In `src/` solo le cartelle previste, e in `apps/landing/src` solo `pages`, `layouts`, `components`, `styles`, `assets`, `i18n`; file in kebab-case; niente `utils`, `helpers`, `common`; niente `index.ts` che riesportano |
| `entity-shape` | Un'entità per file, con `export default defineX({ … })` scritto direttamente e la `defineX` giusta per la cartella |
| `stable-identifiers` | `universalIdentifier` è un UUID v4 scritto per esteso o una costante da `src/constants`; mai generato |
| `layer-dependencies` | `domain` importa solo file di `domain`, più `createHash` da `node:crypto` per le impronte; `twenty-client-sdk/core` e `/metadata` solo in `repositories` e nei test di integrazione; `twenty-client-sdk/rest` anche in `front-components` |
| `domain-purity` | In `domain` niente `Date.now()`, `new Date()` senza argomenti, `Math.random()`, `randomUUID()`, `fetch`: ora e identificativi arrivano da fuori |
| `authenticated-routes` | Ogni rotta HTTP dichiara `isAuthRequired: true`, letterale. Una rotta pubblica richiede un'eccezione motivata |

### Qualità, da study

| Regola `events/…` | Che cosa vieta |
| --- | --- |
| `no-double-assertion` | `x as unknown as Y` |
| `no-deep-relative-imports` | `../../` o più: si usa `src/…`, nella landing `#landing/…` |
| `preserve-error-cause` | Rilanciare un errore perdendo l'originale |
| `no-error-message-matching` | Decidere in base al testo di un errore |
| `environment` | `process.env` fuori da `src/environment.ts`, `src/__tests__`, `apps/twenty/scripts` e `tooling/scripts`; nella landing non è mai ammesso |
| `assertion-boundary` | `node:assert` ovunque; librerie di test nel codice di produzione |
| `test-guard-assertions` | `if (!x) return` in un test, che lo fa passare senza verificare nulla |

### Native di oxlint

`correctness` tutta a `error`, più: profondità massima 3, callback annidate massimo 3, nessun `any`, nessuna variabile inutilizzata, import di tipo separati, regole React di study, nessun test con `only` o `skip`, nessuna `expect` fuori da un test. Nei test di integrazione sono vietati i mock.

La landing passa anche da `astro check`. **Limite noto:** nei file `.astro` oxlint controlla solo la parte TypeScript in testa, e oxfmt non li formatta. HTML e accessibilità della pagina restano alla revisione. Quando il sito avrà contenuti veri conviene aggiungere un controllo sull'HTML generato; è una dipendenza nuova, quindi la decide Nicholas.

## Coverage e complessità

| Che cosa | Soglia |
| --- | --- |
| `src/domain`, per ogni file | righe, funzioni, istruzioni 100%; rami 95% |
| `src/domain`, `src/commands`, `src/repositories` insieme | righe, funzioni, istruzioni 90%; rami 85% |
| Complessità per funzione | ciclomatica 10, cognitiva 15, 60 righe |
| CRAP (complessità non coperta da test) | 30, sulla coverage misurata |
| Duplicati | zero blocchi da 50 token e 5 righe |

Entità, componenti Twenty e landing restano fuori dalla percentuale: li provano la build e, per Twenty, l'installazione. Le regole del plugin girano in un processo separato, quindi la loro coverage non si misura; le garantisce il test che ne pretende uno per regola.

La percentuale dice che una riga è stata eseguita, non che è stata verificata. A quello servono le regole sui test e la revisione.

## Già provato

Su un prototipo con Twenty 2.75.0 e Astro 7.5.3 nella stessa repo, senza server:

- la repo senza dominio passa formato, lint, tipi, test, coverage, Fallow, `twenty app build`, `astro check` e `astro build`;
- da un clone pulito, installazione e `yarn check` arrivano in fondo con un comando ciascuno;
- come workspace della radice, l'app Twenty non si compila; come progetto a sé sì;
- un pacchetto in `packages/` finisce nel bundle di Twenty;
- un import dalla landing verso `apps/twenty` fa fallire Fallow;
- un file di dominio senza test fa fallire la coverage;
- un import da `domain` verso un'altra cartella fa fallire Fallow;
- un'esportazione non diretta, una rotta senza autenticazione e un import vietato nel dominio fanno fallire oxlint.

Sono scritte e provate in prima versione `entity-shape`, `layer-dependencies` (solo la parte su `domain`) e `authenticated-routes`. Le altre dieci e gli script sono da scrivere. **Non è stato provato nulla su un server Twenty**: l'ambiente usato blocca Docker Hub.

### Trappole già trovate

1. Il template usa Vitest 4 e Vite+ usa Vitest 5: insieme la coverage si rompe con `coverage.result is not iterable`. Serve la `resolution` di Vitest del compito 1. **Non** aggiungerne una per `vite`: Astro usa Vite, Vite+ il proprio.
2. `twenty app build` controlla i tipi di tutto ciò che è in `tsconfig.json`, test compresi. Per questo `tsconfig.json` li esclude e ne esiste un secondo.
3. Senza `coverage.include`, un file mai importato da un test non compare e la soglia passa.
4. Fallow legge `coverage/coverage-final.json`: la coverage deve girare prima.
5. La pagina di benvenuto del template viola una regola React. Si elimina.
6. Il `.gitignore` del template ha percorsi ancorati (`/dist/`, `/node_modules`) che alla radice non coprono le app. Vanno scritti senza la barra iniziale, con `.astro/` in più.
7. Fallow vede l'app Twenty solo se è elencata in `workspaces.patterns`; altrimenti segnala come inutilizzate tutte le entità.

## Da provare con attenzione

1. Una regola scritta ma non attivata: deve fallire il test di `wiring` (compito 3).
2. Percorsi Windows con `\` nelle regole: stesso risultato (compito 3).
3. Lo stesso UUID in due file: il controllo li nomina entrambi (compito 5).
4. Un job di CI annullato o rinominato: `Test and build` fallisce (compito 6).
5. Un pacchetto della radice importato da `apps/twenty`: bloccato prima della build (compito 5).
6. Un formato inatteso di `twenty app plan`: il controllo si ferma, non risponde «nessuna eliminazione» (compito 7).

---

# Compiti

### Compito 1: monorepo, Twenty e strumenti

**Prima serve Nicholas:** creare la repo privata vuota e dare accesso in scrittura. Nome proposto: `nicksan222/event-platform`.

**File:** `package.json`, `yarn.lock`, `.yarnrc.yml`, `.nvmrc`, `.gitignore`, `tsconfig.json`, `vite.config.ts` alla radice; `apps/twenty/**`; `tooling/package.json`, `tooling/oxc/{fmt,lint}.ts`, `tooling/scripts/prerequisites.ts` con test; `AGENTS.md`, `CLAUDE.md`, `README.md`, `docs/`.

**Produce:** dalla radice `yarn format`, `lint`, `typecheck`, `test`, `test:coverage`, `test:integration`, `build`, `check`; `checkPrerequisites(found: Versions, required: Versions): string[]`.

- [x] `npm install -g twenty@2.75.0`, poi `twenty app init event-platform-twenty --path apps/twenty --display-name "Eventi" --description "Gestione eventi"`.
- [x] In `apps/twenty` eliminare `.github`, `.oxlintrc.json`, `vitest.config.ts`, `vitest.unit.config.ts`, `AGENTS.md`, `CLAUDE.md` (contenuto unito a quello della radice), la pagina di benvenuto con layout, menu e identificativi. Togliere `oxlint`, `vitest` e `vite-tsconfig-paths`. `"private": true`, `"type": "module"`, `"license": "UNLICENSED"`. Tenere `yarn.lock` e `.yarnrc.yml`.
- [x] Radice: `"private": true`, `"workspaces": ["packages/*", "tooling"]`, `yarn@4.18.1`, `nodeLinker: node-modules`. Versioni esatte: `vite-plus` 1.4.0, `vitest` e `@vitest/coverage-v8` 5.0.5, `@stylistic/eslint-plugin` 5.10.0, `fallow` 3.38.0. `"resolutions": { "vitest": "5.0.5" }`.
- [x] `prerequisites.ts --install` esegue `yarn install --immutable` alla radice e in `apps/twenty`, usando solo moduli di Node. In `AGENTS.md` spiegare perché i lockfile sono due.
- [x] Gli script della radice entrano nell'app con `(cd apps/twenty && yarn …)`: `yarn --cwd` non funziona dentro uno script.
- [x] `fmt.ts` da study: LF, 100 colonne, virgolette singole, nessuna virgola finale, import ordinati. `lint.ts`: le regole native elencate sopra, `reportUnusedDisableDirectives: 'error'`.
- [x] `vite.config.ts` alla radice: `fmt`, `lint`, alias `src` verso `apps/twenty/src`, test in `apps/**/*.test.ts` e `tooling/**/*.test.ts`.
- [x] `apps/twenty/tsconfig.json` include solo `src` senza test; `tsconfig.spec.json` aggiunge i test; `tsconfig.json` alla radice copre `vite.config.ts` e `tooling`. Attivi `noUncheckedIndexedAccess`, `noImplicitOverride`, `noFallthroughCasesInSwitch`.
- [x] Test di `checkPrerequisites`: versioni giuste → `[]`; Node 22 → un messaggio con versione trovata e richiesta; `twenty` assente → un messaggio con il comando di installazione; `apps/twenty/node_modules` mancante → un messaggio con il comando `--install`.
- [x] `check` esegue in ordine: prerequisiti, `lint`, `typecheck`, `test:coverage`, `build`.
- [x] `AGENTS.md`: tabella di app e pacchetti come in study, vincoli globali, «Come si lavora» del piano di implementazione, comandi. `CLAUDE.md` contiene solo `@AGENTS.md`.
- [x] Da un clone pulito eseguire `node tooling/scripts/prerequisites.ts --install && yarn check`. Atteso: uscita 0 e «Nothing was uploaded».
- [x] Commit: `chore: scaffold monorepo with twenty app`

**Da controllare:** da un clone pulito, il README porta a `yarn check` verde.

### Compito 2: landing Astro

**File:** `apps/landing/{package.json,astro.config.ts,tsconfig.json}`, `apps/landing/src/layouts/Base.astro`, `apps/landing/src/pages/index.astro`; modificare `package.json` e `lint.ts`.

**Produce:** workspace `@events/landing` con `dev`, `check`, `build`; dalla radice `yarn landing`.

- [x] Aggiungere `apps/landing` ai `workspaces` della radice. Dipendenze: `astro` 7.5.3; sviluppo `@astrojs/check` 0.9.12 e `typescript` 5.9.3. Nessuna integrazione, nessun framework UI, uscita statica.
- [x] `astro.config.ts`: `trailingSlash: 'always'`, `devToolbar: { enabled: false }`. `site` si aggiunge quando c'è il dominio. `imports`: `"#landing/*": "./src/*"`.
- [x] `tsconfig.json` estende `astro/tsconfigs/strict`.
- [x] `Base.astro` riceve `title: string`, imposta `lang="it"`, viewport e `<meta name="robots" content="noindex" />`. `index.astro` contiene solo il titolo «Eventi»: nessun testo di marketing inventato.
- [x] `yarn typecheck` include `astro check`, `yarn build` include `astro build`. Telemetria spenta con `ASTRO_TELEMETRY_DISABLED=1`.
- [x] Eseguire `yarn check`. Atteso: verde e `apps/landing/dist/index.html` presente, non tracciato da git.
- [x] Commit: `chore: scaffold astro landing`

**Da controllare:** `yarn landing` mostra la pagina; `yarn why vite` mostra la versione di Astro senza forzature.

### Compito 3: plugin e regole di forma

**File:** creare `tooling/oxc/plugin/index.ts`, `plugin/test/lint-rule.ts`, `plugin/test/wiring.test.ts`, le sei regole di forma con i loro test; modificare `tooling/oxc/lint.ts`.

**Produce:** `lintRule(rule: string, files: Record<string, string>): string[]`, che lancia l'oxlint vero su file temporanei e restituisce `percorso: messaggio`; `wiringProblems(rules: string[], config: LintConfig, files: string[]): string[]`.

- [x] Test di `wiringProblems`: regola non attivata, attivata come `warn`, spenta in un `override`, senza test, sconosciuta → un problema ciascuna; tutto a posto → `[]`. Un secondo test la applica alla configurazione vera.
- [x] Per ogni regola scrivere prima il test, con almeno un caso ammesso e questi casi rifiutati:

| Regola | Rifiutati |
| --- | --- |
| `source-layout` | `src/utils/money.ts`; `apps/landing/src/lib/a.ts`; `src/domain/Money.ts`; `src/domain/index.ts` con `export * from` |
| `entity-shape` | `const x = defineObject({}); export default x`; `defineField` in `src/objects/` |
| `stable-identifiers` | `randomUUID()`; `'evento-1'`; un UUID v1 |
| `layer-dependencies` | `twenty-sdk` in `domain`; `randomUUID` da `node:crypto` in `domain`; `twenty-client-sdk/core` in `logic-functions` |
| `domain-purity` | `Date.now()`; `new Date()`; `Math.random()` (ammesso: `new Date(value)`) |
| `authenticated-routes` | `isAuthRequired` assente, `false` o variabile |

- [x] Per `source-layout` ed `entity-shape` ripetere un caso con percorso `C:\\repo\\src\\…`, chiamando la regola tramite una funzione pura `sourceFolder(filename: string): string | undefined`.
- [x] Ogni regola inizia con il riquadro di study: `@file`, `Prevents`, `Allowed`, `Rejected`.
- [x] Eseguire `yarn check`. Atteso: verde, senza eccezioni in `src/`.
- [x] Commit, uno per regola: `feat: enforce <regola>`

**Da controllare:** i messaggi dicono che cosa fare, non solo che cosa è vietato.

### Compito 4: regole di qualità da study

**File:** le sette regole di qualità con i test; `plugin/{architecture-imports,lexical-bindings,syntax,test-owners}.ts`, ridotti a ciò che serve.

- [x] Copiare i test da study, sostituire i percorsi dei workspace con quelli di questa repo e vederli fallire.
- [x] Copiare le regole. Togliere `StudyError`, `@study/*`, Bun e i percorsi dei workspace di study.
- [x] `environment`: qui non c'è il catalogo di study. Regola semplice: `process.env` solo nei percorsi ammessi in tabella.
- [x] In `lint.ts`, per `src/**/*.integration-test.ts` e `src/__tests__/**`, vietare `vi.mock`, `vi.fn` e `vi.spyOn`. Provare che un `vi.mock` lì fallisce.
- [x] Cercare `study` e `Bun` in `tooling/`. Atteso: nessun risultato nel codice.
- [x] Commit, uno per regola: `feat: enforce <regola>`

**Da controllare:** nella PR, per ogni regola, il link all'originale in study e che cosa è cambiato.

### Compito 5: architettura, Fallow e coverage

**File:** creare `tooling/fallow.jsonc`, `tooling/architecture/check.ts` con test; modificare `vite.config.ts`, `package.json`.

**Produce:** `architectureProblems(files: ReadonlyMap<string, string>): string[]`; script `architecture:check` e `fallow:check`.

- [x] Test di `architectureProblems`: stesso UUID in due file → un problema che li nomina entrambi; relazione senza il lato opposto → un problema; `src/domain/x.ts` o `src/commands/x.ts` senza `x.test.ts` accanto → un problema; `apps/twenty/src` che importa un pacchetto assente dal suo `package.json` → un problema, anche se è installato alla radice (test esclusi: usano Vitest della radice); repo vuota → `[]`. Leggere il codice con l'API di TypeScript, non con espressioni regolari.
- [x] Coverage v8 con le soglie sopra, `perFile: true` per `src/domain/**`, `include` limitato a `apps/twenty/src/{domain,commands,repositories}/**/*.ts`, report `text`, `json`, `lcov`.
- [x] Fallow da study: codice morto, dipendenze, cicli, eccezioni senza motivo o scadute, tutto a `error`. `maxCrap: 30`, `coverage: "coverage/coverage-final.json"`.
- [x] Fallow, `workspaces.patterns: ["apps/twenty"]`, come study fa con la sua landing. `framework`: punti di ingresso `application-config.ts`, `default-role.ts`, le cartelle di entità Twenty, `src/__tests__/**`, `tooling/oxc/plugin/index.ts` e gli script.
- [x] Fallow, confini con `requireAllFiles: true`:

| Da | Può importare |
| --- | --- |
| `domain`, `constants` | nulla fuori da sé |
| `repositories` | `domain` |
| `commands` | `domain`, `repositories` |
| `front-components` | `domain`, `constants` |
| entità Twenty | `constants`, `domain`, `repositories`, `commands`, altre entità |
| `apps/twenty/scripts` | tutto `apps/twenty/src` |
| `apps/landing` | `apps/landing`, `packages` |
| `packages` | `packages` |
| `tooling` | `tooling` |

- [x] `maxCrap` alzato solo per `tooling/oxc/**` e `src/__tests__/**`, con `reason`: girano fuori dalla coverage misurata.
- [x] `check` diventa: prerequisiti, `lint`, `architecture:check`, `typecheck`, `test:coverage`, `fallow:check`, `build`.
- [x] Prova su un ramo temporaneo, con l'output nella PR: file di dominio senza test, export inutilizzato, blocco duplicato, import `domain` → `constants`, import dalla landing verso `apps/twenty`, `astro/config` importato da `apps/twenty`. Attesi: sei fallimenti.
- [x] Commit: `feat: check architecture across files`, `feat: enforce coverage and code health`

**Da controllare:** le soglie. Alzarle dopo è facile, abbassarle diventa un'abitudine.

### Compito 6: CI

**File:** creare `.github/workflows/ci.yml`, `.github/actions/setup/action.yml`, `.github/dependabot.yml`, `.github/workflows/dependabot-auto-merge.yml`, `.github/pull_request_template.md`, `tooling/scripts/ci/required-lanes.ts` con test.

**Produce:** `summarize(results: Results): { summary: string; passed: boolean }` e il controllo `Test and build`.

| Job | Esegue | Dopo |
| --- | --- | --- |
| `hygiene` | `lint`, `architecture:check` | |
| `types` | `typecheck` di Twenty, landing e `tooling` | |
| `unit` | `test:coverage`, `fallow:check`; conserva il report 7 giorni | `hygiene`, `types` |
| `twenty` | installa solo `apps/twenty`, poi `twenty app build` | `hygiene`, `types` |
| `landing` | installa solo la radice, poi `astro build`; conserva `dist` 7 giorni | `hygiene`, `types` |
| `test-and-build` (`Test and build`) | `node tooling/scripts/ci/required-lanes.ts`, sempre | tutti |

- [x] Test di `summarize`: tutti `success` → passa; `skipped`, `cancelled`, `failure`, job mancante, job non in elenco → non passa e compare nel riepilogo.
- [x] Azione `setup` con ingresso `projects` (`all`, `root`, `twenty`): Node da `.nvmrc`, corepack, cache di Yarn sulla base dei due lockfile, installazione `--immutable`, CLI Twenty 2.75.0 dove serve.
- [x] `ubuntu-24.04`, `permissions: contents: read`, 20 minuti al massimo, SHA completi per le azioni. Le PR annullano l'esecuzione precedente, `main` no.
- [x] La logica sta negli script con test; le espressioni GitHub passano da `env`, mai dentro `run`.
- [x] Dependabot settimanale per npm in `/` e in `/apps/twenty`, e per GitHub Actions. I pacchetti Twenty stanno in un solo gruppo. Merge automatico solo per patch, esclusi Twenty, Vite+, Vitest e Astro.
- [x] Modello di PR: Motivation, Approach (con «Also considered»), How to review (con Validation checklist).
- [ ] Prova con un commit temporaneo: un test rotto blocca la PR. Link nella descrizione, poi annullarlo.
- [x] Commit: `ci: gate pull requests on one required check`

**Da controllare:** nessun workflow di deploy o pubblicazione, nessun segreto.

### Compito 7: server Twenty ed eliminazioni

**File:** `src/__tests__/{global-setup,run-twenty}.ts`, `src/__tests__/schema.integration-test.ts`, `tooling/scripts/ci/schema-deletions.ts` con test ed esempi in `tooling/scripts/ci/fixtures/`, `apps/twenty/approved-deletions.json` con `[]`; modificare `ci.yml` e `required-lanes.ts`.

**Produce:** `findDeletions(plan: unknown): Deletion[]`, con `Deletion = { type: string; name: string }`; job `integration` e `schema-safety`.

- [x] In locale, su una macchina con Docker: `twenty local start 2.75.0 --test`, poi `yarn test:integration`. Atteso: app installata, health check riuscito, nota creata ed eliminata.
- [x] Job `integration`: istanza con `twentyhq/twenty/.github/actions/spawn-twenty-app-dev-test`, fissata a uno SHA, versione del server 2.75.0. Il formato del tag è da verificare: qui non è stato provato.
- [x] Salvare due output reali di `twenty app plan --json`: uno che aggiunge un campo, uno che elimina un oggetto. Il formato non è documentato: si ricava da qui.
- [x] Test di `findDeletions`: aggiunta → `[]`; eliminazione → una voce; formato sconosciuto o vuoto → errore.
- [x] Job `schema-safety`: installa la versione di `main`, poi `twenty app plan --prune --json` sulla PR. Passano solo le eliminazioni in `approved-deletions.json`, con tipo, nome e motivo.
- [x] Aggiungere entrambi i job a `required-lanes.ts`.
- [ ] Prova con una PR temporanea che elimina un campo: viene bloccata. Link nella descrizione.
- [x] Commit: `ci: test installation on a twenty server`, `ci: block unapproved schema deletions`

**Da controllare, G0:** Nicholas protegge `main` e rende obbligatorio `Test and build`. Da qui parte il compito 4 del piano di implementazione.

---

## Regole che arrivano con le funzionalità

Scriverle ora vorrebbe dire indovinare la forma del codice. Ognuna entra nella PR che introduce ciò che protegge:

| Regola | Con il compito |
| --- | --- |
| Gli stati critici cambiano solo tramite `runCommand` | 8 |
| `approve` non è mai uno strumento AI né un'azione di workflow | 9 |
| Gli importi non usano `number` | 7 |
| I margini non compaiono nei file dell'offerta per il cliente | 16 |
