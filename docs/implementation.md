# Piattaforma eventi: piano di implementazione

> **Per gli agenti:** eseguire con `superpowers:subagent-driven-development` o `superpowers:executing-plans`, un compito alla volta. Le caselle `- [ ]` tracciano l'avanzamento.

**Obiettivo:** arrivare da una repo vuota alla tappa R1a: una richiesta diventa offerta, offerta accettata, evento, attività e budget, senza reinserire dati e senza AI.

**Architettura:** l'app Twenty sta in `apps/twenty`, dentro un monorepo che contiene anche la landing Astro. I percorsi `src/…` sono relativi a `apps/twenty`. Le regole stanno in funzioni pure in `src/domain`; le funzioni Twenty leggono, chiamano il dominio e scrivono. Gli stati critici cambiano solo passando da `runCommand`.

**Stack:** TypeScript, Node 24, Yarn 4.18.1, `twenty-sdk`, `twenty-client-sdk`, `twenty-ui` e CLI `twenty` 2.75.0, Vitest, oxlint, Docker, GitHub Actions.

**Specifica:** «Piattaforma eventi su Twenty: piano delle funzionalità», salvata nella repo come `docs/spec.md` dallo skeleton.

**Fuori da questo piano:** agenti AI (R1b), impegni e controlli (R1c), portale Vercel, Neon, social, deploy. Ognuno avrà il suo piano dopo la prova di R1a.

## Come si lavora

I compiti da 4 a 20 sono in sequenza e partono dopo lo skeleton. Un compito è un ramo e una PR; il successivo parte solo dopo il merge.

1. L'agente crea `task-NN-nome` da `main` aggiornato e legge `AGENTS.md`, questo piano e il solo compito assegnato.
2. Scrive il test, lo vede fallire, scrive il codice, vede passare tutto.
3. Un secondo agente rivede il diff contro il compito e `docs/spec.md`, senza modificarlo.
4. L'agente apre la PR con Motivation, Approach (con «Also considered») e How to review (con checklist). Nella stessa PR spunta il compito.
5. Nicholas controlla la voce **Da controllare** e fa il merge. Gli agenti non fanno mai merge.

L'agente si ferma e chiede quando: un test di R0 contraddice il piano, serve una dipendenza nuova, un piano di sync elimina qualcosa, servono credenziali o dati reali, oppure lo stesso errore resta dopo due tentativi.

### Punti di controllo di Nicholas

| Punto | Dopo | Decisione |
| --- | --- | --- |
| G0 | Skeleton, compito 7 | Repo e CI verdi: proteggere `main` |
| G1 | Compito 6 | Le prove tecniche reggono, o cambia l'architettura |
| G2 | Compito 10 | I comandi e le approvazioni sono abbastanza solidi per costruirci sopra |
| G3 | Compito 17 | Libreria PDF, aspetto dell'offerta |
| G4 | Compito 20 | R1a funziona: scegliere hosting, backup e primo evento reale |

## Vincoli globali

- Versioni fissate: Node `^24.5.0`, Yarn `4.18.1`, pacchetti e server Twenty `2.75.0`. Mai `latest` in CI.
- Codice, file e API in inglese; etichette, messaggi e documenti per gli utenti in italiano.
- Importi in micro come interi (`amountMicros`), date di calendario come `YYYY-MM-DD`, fuso `Europe/Rome`.
- Ogni entità ha un UUID v4 che non cambia mai. Si creano con `twenty app add` o `crypto.randomUUID()`.
- Una relazione si dichiara sempre sui due lati, anche verso gli oggetti standard.
- Ogni stato critico cambia solo tramite `runCommand`. Approvare, inviare e accettare sono rotte HTTP con `isAuthRequired: true`, mai strumenti AI né azioni di workflow.
- Solo dati finti fino a G4.
- Nessuna dipendenza nuova senza approvazione.
- Commit di una riga, massimo 80 caratteri, `type: description`. Nessun riferimento all'AI in commit e PR.
- Azioni GitHub fissate a uno SHA completo, con la versione in commento.

## Che cosa è già stato verificato

Lo scaffold ufficiale è stato generato e compilato con la versione 2.75.0. Lint, tipi, test unitario e `twenty app build` passano con: oggetto e viste, relazione con Opportunità, relazione di Attività con sé stessa, indice unico, rotta autenticata, `runAs: 'application'`, pulsante che chiama la rotta.

**Non è stato provato nessun comportamento su un server.** L'ambiente cloud usato blocca Docker Hub. Gli agenti devono lavorare su una macchina con Docker, almeno 4 GB di RAM liberi e accesso a Docker Hub, npm e GitHub.

## Nomi

| Specifica | Codice | Compito |
| --- | --- | --- |
| RegistroAzioni | `actionLog` | 8 |
| Approvazione | `approval` | 9 |
| Sede, Spazio, CapienzaSpazio | `venue`, `venueSpace`, `spaceCapacity` | 11 |
| Evento, Sessione, RuoloEvento | `eventProject`, `eventSession`, `eventRole` | 12 |
| ModelloEvento, VoceModello | `eventTemplate`, `templateItem` | 13 |
| VoceBudget | `budgetLine` | 14 |
| Offerta, VoceOfferta, MargineOfferta | `offer`, `offerLine`, `offerMargin` | 16 |
| OffertaInviata | `sentOffer` | 17 |
| Trattativa, Attività | `opportunity`, `task` di Twenty | 13, 15 |

## Struttura

```text
docs/r0-results.md  docs/privacy.md  docs/roles.md  docs/manual.md
apps/landing/            sito Astro, dal piano Skeleton
apps/twenty/
  scripts/               dati di prova e cancellazioni
  src/domain/            regole pure
  src/commands/          runCommand e comandi
  src/repositories/      lettura e scrittura tramite CoreApiClient
  src/objects/ fields/ indexes/ views/ page-layouts/ navigation-menu-items/
  src/logic-functions/   una rotta o un evento per file, senza regole
  src/front-components/ command-menu-items/
  src/__tests__/         prove con il server
tooling/                 regole e script, dal piano Skeleton
```

I test unitari stanno accanto al file (`*.test.ts`), quelli con il server sono `*.integration-test.ts`.

## Da provare con attenzione

Sono i casi che più facilmente sfuggono. Ognuno ha un test nel compito indicato.

1. Doppio clic su «Crea evento»: un solo evento (compito 18).
2. Creazione interrotta a metà: ripetendola si completa, senza doppioni (compito 13).
3. Offerta inviata modificata a mano da un amministratore: l'accettazione viene rifiutata (compito 18).
4. Data dell'evento spostata a cavallo dell'ora legale: le scadenze non slittano di un giorno (compito 13).
5. Prezzo pari o inferiore al costo variabile: il pareggio è «mai», non un numero negativo o infinito (compito 14).

---

# Blocco 1: skeleton

I compiti 1–3 sono sostituiti dal piano «Skeleton», nella scheda accanto e in `docs/skeleton.md`: sette compiti che portano a monorepo, landing, regole, coverage e CI. Il compito 4 parte dopo G0.

---

# Blocco 2: prove tecniche

I risultati vanno in `docs/r0-results.md` con versione, comandi, esito e conseguenza. Il codice di prova resta in rami non uniti; in `main` entrano solo documento e test utili.

### Compito 4: chi sta chiamando?

**Domanda:** un comando distingue una persona, una chiave API e un'esecuzione automatica?

- [ ] Rotta di prova che restituisce `workspaceMemberId` e tenta una lettura con `new CoreApiClient()` e una con `new CoreApiClient({ runAs: 'application' })`.
- [ ] Chiamarla da pulsante, con chiave API, senza autenticazione e da cron.
- [ ] Atteso: persona → id presente; chiave e cron → `null`; senza autenticazione → rifiutata prima della funzione.
- [ ] Con un ruolo che non può scrivere un oggetto: scrittura come persona negata, come app riuscita.
- [ ] Documentare come ottenere una sessione di persona nei test. Se non è possibile, il caso positivo si prova a mano e la regola resta coperta da test unitari.
- [ ] Commit: `docs: record caller identity findings`

**Se fallisce:** le approvazioni passano a un workflow manuale con modulo.

### Compito 5: un solo effetto

**Domanda:** l'indice unico regge due richieste nello stesso istante?

- [ ] Oggetto di prova con campo testo e `defineIndex({ isUnique: true, … })`.
- [ ] Test: 20 creazioni in parallelo con la stessa chiave → 1 riuscita, 19 errori, 1 solo record.
- [ ] Salvare la forma dell'errore: servirà a `isUniqueViolation(error: unknown): boolean`.
- [ ] Provare che un record nel cestino occupa ancora la chiave, e scrivere l'esito.
- [ ] Commit: `test: prove unique index under concurrency`

**Se fallisce:** fermarsi. Serve un blocco su un Postgres nostro e il piano va rivisto.

### Compito 6: email, attività e ritorno indietro

- [ ] Email: collegare una casella di prova, verificare che il messaggio appaia su persona e trattativa, e misurare quanti clic servono dall'evento.
- [ ] Attività: verificare che «dipende da» si crei, si filtri e non accetti in silenzio un ciclo A → B → A.
- [ ] Ritorno indietro: installare N con dati, N+1 con un campo nuovo valorizzato, poi la logica di N con lo schema di N+1. Atteso: nessun dato perso.
- [ ] Installazione interrotta: fermare il server durante `apply`, riavviare e ripetere. Atteso: stato completo.
- [ ] Commit: `docs: record email, task and rollback findings`

**Da controllare, G1:** una riga per prova con «regge», «regge con limite» o «cambia il piano». Senza il sì di Nicholas non si prosegue.

---

# Blocco 3: fondamenta

### Compito 7: denaro, date e impronta

**File:** `src/domain/money.ts`, `src/domain/calendar-date.ts`, `src/domain/fingerprint.ts` e relativi test.

**Produce:**

```ts
type Money = { amountMicros: string; currencyCode: 'EUR' };
addMoney(a: Money, b: Money): Money
multiplyMoney(value: Money, quantity: string): Money   // quantità con max 3 decimali
percentOf(value: Money, percent: string): Money        // arrotonda al centesimo, metà in su
addDays(date: string, days: number): string            // 'YYYY-MM-DD'
canonicalize(value: JsonValue): string                 // chiavi ordinate, nessuno spazio
fingerprint(subject: ApprovalSubject): string          // sha256 esadecimale

type ApprovalSubject = {
  subjectType: 'OFFER'; subjectId: string; recipient: string | null;
  account: string | null; amountMicros: string | null; currency: 'EUR' | null;
  content: JsonValue;
};
```

- [ ] Test denaro: 82,50 × 95 = 7.837,50; 10% di 7.837,50 = 783,75; valute diverse → errore; nessun uso di `number` per gli importi.
- [ ] Test date: `addDays('2027-03-29', -1) === '2027-03-28'`; `addDays('2028-02-28', 1) === '2028-02-29'`; `'2027-02-30'` → errore.
- [ ] Test impronta: l'oggetto con `subjectType: 'OFFER'`, `subjectId: '11111111-1111-4111-8111-111111111111'`, `recipient: 'cliente@example.com'`, `account: null`, `amountMicros: '10085250000'`, `currency: 'EUR'`, `content: { lines: 2 }` dà `8ee31275fa221bf0f796c0aba3b1f5c9cb3d3c02885f505a17848f3731b1ccc7`, qualunque sia l'ordine delle chiavi.
- [ ] Commit: `feat: add money, date and fingerprint rules`

### Compito 8: comandi e registro

**File:** `src/objects/action-log.ts`, `src/indexes/action-log-key.ts`, `src/commands/run-command.ts`, `src/repositories/action-log.ts`, `src/__tests__/fakes/in-memory-action-log.ts`.

**Oggetto `actionLog`:** `idempotencyKey` (testo, unico), `command`, `actorKind` (`MEMBER`, `SYSTEM`), `actorMemberId`, `subjectType`, `subjectId`, `status` (`STARTED`, `DONE`, `FAILED`), `errorCode`, `finishedAt`, `deleteAfter` (24 mesi, da confermare in `docs/privacy.md`). Nessun dato personale in chiaro.

**Produce:**

```ts
type Actor = { kind: 'MEMBER'; memberId: string } | { kind: 'SYSTEM' };
type CommandResult<T> =
  | { status: 'DONE'; value: T }
  | { status: 'ALREADY_DONE' }
  | { status: 'IN_PROGRESS' }
  | { status: 'PREVIOUS_ATTEMPT_FAILED' };

runCommand<T>(input: {
  command: string; actor: Actor; subject: { type: string; id: string };
  idempotencyKey: string; actionLog: ActionLogRepository; execute: () => Promise<T>;
}): Promise<CommandResult<T>>

requireMember(context: { workspaceMemberId: string | null }): Actor
```

- [ ] Test: due chiamate con la stessa chiave → `execute` parte una volta, la seconda dà `ALREADY_DONE`.
- [ ] Test: errore in `execute` → riga `FAILED`, errore rilanciato; stessa chiave → `PREVIOUS_ATTEMPT_FAILED`; un nuovo tentativo usa `chiave:2`.
- [ ] Test: `requireMember({ workspaceMemberId: null })` → errore «Serve una persona autenticata».
- [ ] Test di integrazione: due comandi in parallelo → un solo effetto.
- [ ] Commit: `feat: route critical changes through commands`

**Da controllare:** il registro non contiene nomi, email o testi liberi.

### Compito 9: approvazioni

**File:** `src/objects/approval.ts`, `src/domain/approval.ts`, `src/commands/{request,approve,consume}-approval.ts`, `src/logic-functions/approve.ts`, `src/front-components/approve.tsx`, `src/command-menu-items/approve.ts`, `docs/roles.md`.

**Oggetto `approval`:** `name`, `subjectType`, `subjectId`, `fingerprint`, `amount`, `recipient`, `status` (`REQUESTED`, `VALID`, `USED`, `SUPERSEDED`, `REJECTED`), `expiresAt`, `approvedByMemberId`, `approvedAt`, `usedAt`.

**Usa:** `runCommand`, `requireMember`, `fingerprint`.

**Produce:**

```ts
requestApproval(input: { subject: ApprovalSubject; expiresAt: string; actor: Actor }): Promise<{ approvalId: string }>
approve(input: { approvalId: string; actor: Actor }): Promise<void>
consumeApproval(input: { approvalId: string; subject: ApprovalSubject; actor: Actor; now: Date }): Promise<void>
```

`consumeApproval` ricalcola l'impronta dal contenuto attuale e usa la chiave `approval:<id>:use`. Così due richieste contemporanee non la usano due volte.

- [ ] Test: importo cambiato di un centesimo dopo il sì → rifiuto `APPROVAL_CONTENT_CHANGED` e stato `SUPERSEDED`.
- [ ] Test: scaduta → `APPROVAL_EXPIRED`; già usata → `APPROVAL_ALREADY_USED`; solo richiesta → `APPROVAL_NOT_VALID`.
- [ ] Test: `approve` con `Actor` di tipo `SYSTEM` → rifiuto. Test di integrazione: chiave API → rifiuto.
- [ ] Test statico: nessun file che importa `approve` dichiara `toolTriggerSettings` o `workflowActionTriggerSettings`.
- [ ] In `docs/roles.md` descrivere i ruoli da creare nel workspace: chi approva, chi vede i margini, nessuna scrittura diretta su `approval`, `actionLog`, `sentOffer`.
- [ ] Commit: `feat: bind approvals to exact content`

**Da controllare:** approvare dall'interfaccia con un clic, cambiare il contenuto e vedere il rifiuto.

### Compito 10: privacy e cancellazione

**File:** `docs/privacy.md`, `src/domain/erasure.ts`, `src/commands/erase-person.ts`, `src/logic-functions/erase-person.ts`, `apps/twenty/scripts/reapply-erasures.ts`.

**Produce:** `erasePerson(input: { personId: string; actor: Actor }): Promise<{ erasedAt: string; remaining: string[] }>`; `remaining` elenca le copie che il codice non può cancellare, per esempio la casella email.

- [ ] In `docs/privacy.md` preparare le tabelle: dati, scopo, base giuridica **da confermare**, conservazione, fornitori, copie. L'agente non inventa basi giuridiche.
- [ ] Concedere all'app la cancellazione definitiva solo su `person`.
- [ ] Test: persona, relazioni e cestino vuoti dopo il comando; la trattativa resta senza riferimento.
- [ ] Il registro delle cancellazioni è un file fuori da Twenty, una riga JSON con `personId` e data. Test: backup, cancellazione, ripristino, `reapply-erasures` → la persona non c'è.
- [ ] Commit: `feat: erase people across known copies`

**Da controllare, G2:** Nicholas rilegge i compiti 7-10 insieme. `docs/privacy.md` va a un consulente prima dei dati reali.

---

# Blocco 4: evento

### Compito 11: sedi e spazi

**File:** oggetti `venue`, `venue-space`, `space-capacity` con viste, menu e pagine; `src/domain/capacity.ts`.

**Campi:** `venue`: `name`, `address`, `constraints`, `sourceUrl`, `verifiedAt`, `managerCompany`. `venueSpace`: `name`, `venue`. `spaceCapacity`: `space`, `layout` (`THEATRE`, `BANQUET`, `COCKTAIL`, `DANCE`, `CLASSROOM`), `maxPeople`, `sourceUrl`, `verifiedAt`.

**Produce:** `checkCapacity(input: { people: number; layout: Layout; capacities: Capacity[] }): 'FITS' | 'TOO_MANY' | 'UNKNOWN'`

- [ ] Test: 80 su 100 a banchetto → `FITS`; 101 → `TOO_MANY`; capienza presente solo a platea → `UNKNOWN`, mai `FITS`.
- [ ] Indice unico su spazio e allestimento.
- [ ] Una capienza senza fonte si salva, ma `checkCapacity` la tratta come `UNKNOWN`.
- [ ] Commit: `feat: add venues, spaces and capacities`

### Compito 12: eventi, sessioni e ruoli

**File:** oggetti `event-project`, `event-session`, `event-role`; relazione con `opportunity` sui due lati; `src/domain/session.ts`; pagina dell'evento.

**Campi:** `eventProject`: `name`, `status` (`DRAFT`, `CONFIRMED`, `COMPLETED`, `CANCELLED`), `eventDate`, `expectedGuests`, `eventType`, `sourceKey` (testo, unico). `eventSession`: `name`, `eventProject`, `startsAt`, `endsAt`, `venue`, `space`, `layout`, `expectedPeople`. `eventRole`: `eventProject`, `person`, `company`, `role` (`CLIENT`, `COUPLE`, `PLANNER`, `EXHIBITOR`, `SPONSOR`, `ARTIST`).

**Produce:** `validateSession(session: SessionInput): SessionProblem[]`

- [ ] Test: fine prima dell'inizio, spazio di un'altra sede, due sessioni sovrapposte nello stesso spazio → un problema ciascuno.
- [ ] Test: tre sessioni contemporanee in tre spazi della stessa sede → nessun problema.
- [ ] Test di integrazione: evento senza committente salvato; due trattative collegate allo stesso evento.
- [ ] I problemi compaiono nella pagina dell'evento: senza il piano Organization, Twenty non può bloccare il salvataggio manuale.
- [ ] Commit: `feat: add events, sessions and roles`

**Da controllare:** creare a mano una convention con tre sale.

### Compito 13: modelli e attività

**File:** oggetti `event-template`, `template-item`; campi su `task` (`eventProject`, `dependsOn`, `templateItemKey`, `dueOffsetDays`); `src/domain/template.ts`, `src/commands/apply-template.ts`, `src/commands/reschedule-tasks.ts`.

**`templateItem`:** `template`, `key`, `kind` (`TASK`, `BUDGET_LINE`), `title`, `dueOffsetDays`, `dependsOnKey`, `position`.

**Produce:**

```ts
planTemplate(input: { eventProjectId: string; eventDate: string; items: TemplateItem[] }): PlannedItem[]
applyTemplate(input: { eventProjectId: string; templateId: string; actor: Actor }): Promise<{ created: number; existing: number }>
proposeNewDueDates(input: { oldDate: string; newDate: string; tasks: DatedTask[] }): DueDateProposal[]
```

- [ ] Test: evento il 2027-03-29 e scarto −1 → scadenza 2027-03-28.
- [ ] Test: ciclo tra voci o `dependsOnKey` inesistente → errore che nomina le voci, nessuna creazione.
- [ ] Ogni attività creata ha una chiave unica `eventProjectId:key`. Test: errore simulato dopo la terza di otto, poi ripetizione → otto attività, nessun doppione.
- [ ] Test: spostando la data, un'attività modificata a mano viene segnalata e non cambiata; nulla cambia senza conferma.
- [ ] Creare due modelli finti, matrimonio ed evento aziendale, come record e non come codice.
- [ ] Commit: `feat: create event tasks from templates`

**Da controllare:** creare dall'interfaccia un terzo tipo di evento, senza toccare il codice.

### Compito 14: budget

**File:** oggetto `budget-line`; `src/domain/budget.ts`; `applyTemplate` esteso a `BUDGET_LINE`; riquadro nella pagina dell'evento.

**`budgetLine`:** `eventProject`, `name`, `direction` (`COST`, `REVENUE`), `basis` (`FIXED`, `PER_GUEST`), `plannedAmount`, `chosenAmount`, `source`, `sourceKey` (unico).

**Produce:** `calculateBudget(lines: BudgetLine[], guests: number): BudgetTotals`; `breakEvenGuests(input: { fixedCosts: Money; pricePerGuest: Money; variableCostPerGuest: Money }): number | null`

- [ ] Test: 4.000, 90 e 40 → 80; 4.001, 90 e 40 → 81; prezzo 40 e costo 40 → `null`; prezzo inferiore al costo → `null`.
- [ ] Test: `chosenAmount` prevale su `plannedAmount`; una voce «per ospite» con 0 ospiti vale 0.
- [ ] Il riquadro mostra «mai» per `null` e separa costi e ricavi.
- [ ] Commit: `feat: calculate event budgets`

---

# Blocco 5: vendita

### Compito 15: richieste e trattative

**File:** campi su `opportunity` (`eventType`, `eventDate`, `expectedGuests`, `clientBudget`, `leadSource`, `leadCampaign`, `heardAboutUs`); `src/domain/lead.ts`; `src/logic-functions/create-opportunity-from-email.ts` e il relativo comando.

**Produce:** `missingLeadFields(lead: Lead): LeadField[]`; `createOpportunityFromMessage(input: { messageId: string; actor: Actor }): Promise<{ opportunityId: string }>`

- [ ] Test: mancano data e ospiti → esattamente `['eventDate', 'expectedGuests']`; budget 0 è un dato presente, vuoto è mancante.
- [ ] La conversione è un pulsante sull'email, con chiave `message:<id>:opportunity`. Test: doppio clic → una sola trattativa.
- [ ] Persona riconosciuta dall'indirizzo email, senza differenza tra maiuscole e minuscole. Nessuna estrazione automatica dal testo: arriva con R1b.
- [ ] Commit: `feat: turn requests into opportunities`

### Compito 16: offerta e margine

**File:** oggetti `offer`, `offer-line`, `offer-margin`; `src/domain/offer.ts`; pagina dell'offerta.

**Campi:** `offer`: `name`, `opportunity`, `version`, `status` (`DRAFT`, `SENT`, `ACCEPTED`, `SUPERSEDED`), `validUntil`, `terms`. `offerLine`: `offer`, `description`, `quantity`, `unitPrice`, `vatRate` (`0`, `4`, `5`, `10`, `22`), `position`. `offerMargin`: `offer`, `estimatedCost`.

**Produce:** `calculateOffer(lines: OfferLine[]): { net: Money; vatByRate: Record<string, Money>; vat: Money; gross: Money }`

- [ ] Test: 95 × 82,50 al 10% più 1 × 1.200 al 22% → netto 9.037,50, IVA 1.047,75, lordo 10.085,25.
- [ ] L'IVA si arrotonda per aliquota, non per riga. Test con tre righe da 0,05 al 10%: IVA 0,02.
- [ ] Test: nessuna riga, quantità zero o negativa → l'offerta non si può inviare. Gli sconti sono righe con prezzo negativo; il totale non può esserlo.
- [ ] Il margine vive solo in `offerMargin`: nessuna vista dell'offerta e nessuna funzione di stampa lo legge.
- [ ] Commit: `feat: price offers with separate margins`

**Da controllare:** le aliquote sono scelte da una persona; il codice non decide il trattamento fiscale.

### Compito 17: invio dell'offerta

**Decisione di Nicholas prima di iniziare (G3):** il PDF richiede una libreria. Proposta: `pdf-lib`, perché non ha bisogno di un browser nella funzione. Alternativa senza dipendenze: pagina stampabile e «Salva come PDF» dal browser.

**File:** oggetto `sent-offer`; `src/domain/offer-document.ts`, `src/commands/freeze-offer.ts`, `src/commands/create-offer-version.ts`, pulsanti.

**`sentOffer`:** `offer`, `version`, `snapshot` (JSON), `fingerprint`, `document` (file), `validUntil`, `recipient`, `sentAt`, `sentByMemberId`; unico su offerta e versione.

**Produce:** `freezeOffer(input: { offerId: string; approvalId: string; recipient: string; actor: Actor }): Promise<{ sentOfferId: string }>`; `buildOfferSnapshot(offer: Offer, lines: OfferLine[]): OfferSnapshot`

- [ ] `freezeOffer` consuma l'approvazione, salva copia e documento, poi mette `SENT`. L'email la spedisce una persona dalla propria casella.
- [ ] Test: contenuto cambiato dopo l'approvazione → nessuna copia salvata.
- [ ] Test: il documento e `snapshot` non contengono `estimatedCost` né la parola «margine».
- [ ] Test: modificare un'offerta inviata crea la versione successiva in `DRAFT`; la copia inviata resta identica.
- [ ] Test con descrizione di 500 caratteri, lettere accentate e 60 righe: testo completo su più pagine.
- [ ] Commit: `feat: freeze approved offers before sending`

**Da controllare:** aprire il PDF, confrontarlo con l'offerta e approvarne l'aspetto.

### Compito 18: accettazione ed evento

**File:** campi su `sentOffer` (`acceptedAt`, `acceptedByName`, `acceptanceEvidence`, `recordedByMemberId`); `src/domain/acceptance.ts`, `src/commands/accept-offer.ts`, `src/commands/create-event-from-offer.ts`, pulsanti.

**Produce:**

```ts
acceptOffer(input: { sentOfferId: string; acceptedByName: string; evidence: string; actor: Actor; now: Date }): Promise<void>
createEventFromOffer(input: { sentOfferId: string; target: { kind: 'NEW'; templateId: string } | { kind: 'EXISTING'; eventProjectId: string }; actor: Actor }): Promise<{ eventProjectId: string }>
```

- [ ] Test, ognuno rifiutato con codice proprio: offerta scaduta, versione superata, prova mancante, contenuto diverso dall'impronta.
- [ ] Test: offerta non accettata → `createEventFromOffer` rifiuta.
- [ ] Test: due chiamate in parallelo → un evento. La chiave è `sent-offer:<id>:event`, salvata anche in `eventProject.sourceKey`.
- [ ] L'evento eredita ospiti, data, tipo e cliente; ogni riga dell'offerta diventa una voce `REVENUE` al netto dell'IVA. Test: somma ricavi 9.037,50.
- [ ] Test: una seconda trattativa si collega allo stesso evento e aggiunge solo le proprie voci.
- [ ] Commit: `feat: create events from accepted offers`

### Compito 19: email dall'evento

**File:** secondo l'esito del compito 6: configurazione della pagina, oppure `src/front-components/event-emails.tsx` con query limitata alle persone e trattative dell'evento.

- [ ] Test: evento con due trattative → conversazioni di entrambe, senza doppioni, ordinate dalla più recente.
- [ ] Test: un utente senza accesso al contenuto non lo vede. Il componente legge come persona, mai come app.
- [ ] Verificare stati vuoto, caricamento ed errore, tema chiaro e scuro.
- [ ] Commit: `feat: show related emails on events`

---

# Blocco 6: prova finale

### Compito 20: percorso completo

**File:** `src/__tests__/r1a-journey.integration-test.ts`, `apps/twenty/scripts/seed-demo.ts`, `docs/manual.md`; aggiornare `docs/spec.md` se le prove hanno cambiato decisioni.

- [ ] Test: matrimonio da 95 ospiti, da richiesta a offerta approvata, congelata, accettata, evento, attività e budget con ricavi 9.037,50.
- [ ] Test: evento aziendale con tre sessioni contemporanee e una seconda trattativa di uno sponsor.
- [ ] Contare i dati reinseriti a mano dopo la richiesta: devono essere zero.
- [ ] `seed-demo` crea solo dati finti e si rifiuta di partire se l'indirizzo del server non è `localhost`.
- [ ] `docs/manual.md`: una pagina, percorso completo con schermate.
- [ ] Eseguire tutti i controlli da una copia pulita della repo.
- [ ] Commit: `test: cover the pilot journey end to end`

**Da controllare, G4:** Nicholas ripete da solo entrambi i percorsi seguendo il manuale. Poi decide hosting, backup e primo evento reale. Nessun dato reale prima di: backup ripristinato con successo, ruoli configurati, privacy verificata.

## Dopo R1a

| Piano successivo | Parte quando | Contiene |
| --- | --- | --- |
| Deploy | G4 superato e hosting scelto | Ambiente, segreti, backup esterni, staging, rilascio con approvazione |
| R1b | R1a usata su un evento vero | Contenimento degli agenti, Ricerca, Posta, preventivi |
| R1c | R1b superata | Impegni, scadenzario, controlli, eventi senza committente |
| R2 | R1 completa | Marchi, calendario, approvazioni, Postiz |

Si scrivono uno alla volta, perché ogni prova può cambiare il successivo.
