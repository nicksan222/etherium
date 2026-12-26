# Risultati delle prove tecniche

Una sezione per prova, con esito «regge», «regge con limite» o «cambia il piano». Il codice di
prova resta nei rami `probe-NN-…`, che non si uniscono.

| Compito | Domanda                                                    | Esito            |
| ------- | ---------------------------------------------------------- | ---------------- |
| 4       | Un comando distingue persona, chiave API ed esecuzione automatica? | Regge con limite |

## Compito 4: chi sta chiamando?

Provato il 26 dicembre 2026 su `twentycrm/twenty-app-dev:v2.75.0`, con SDK, client e CLI 2.75.0.
Codice nel ramo `probe-04-caller-identity`: una rotta `POST /s/who-am-i` con
`isAuthRequired: true`, un cron ogni minuto e un pulsante che chiama la rotta. Ognuno prova a
leggere e a creare un'azienda con i due client.

| Chi chiama                              | Risposta | `workspaceMemberId` | `new CoreApiClient()`      | `runAs: 'application'` |
| --------------------------------------- | -------- | ------------------- | -------------------------- | ---------------------- |
| Pulsante, nel browser                   | 200      | id della persona    | scrive come la persona     | scrive come l'app      |
| Persona, con il suo token               | 200      | id della persona    | scrive come la persona     | scrive come l'app      |
| Persona senza accesso alle aziende | 200 | id della persona | lettura e scrittura negate | legge e scrive come l'app |
| Chiave API                              | 200      | `null`              | **scrive come l'app**      | scrive come l'app      |
| Chiave API senza accesso alle aziende | 200 | `null` | **legge e scrive come l'app** | legge e scrive come l'app |
| Cron                                    | –        | `null`              | scrive come l'app          | scrive come l'app      |
| Nessun token                            | 403      | –                   | la funzione non parte      | la funzione non parte  |
| Token non valido                        | 401      | –                   | la funzione non parte      | la funzione non parte  |

L'accesso negato dà l'errore «Entity performing the request does not have permission».

### I limiti

- **Senza una persona vale il ruolo dell'app.** `new CoreApiClient()` usa allora i permessi
  dell'app, non quelli di chi chiama. Una chiave API legge e scrive anche ciò che il suo ruolo
  vieta, passando da una nostra rotta: `isAuthRequired: true` accetta anche le chiavi API.
- **Chiave API e cron non si distinguono** dal contesto: entrambi hanno `workspaceMemberId: null` e
  scrivono come l'app.
- **Riconoscere una persona non dice che cosa può fare.** Una persona senza accesso supera il
  controllo sull'id e, con `runAs: 'application'`, scavalca il proprio ruolo.

### Conseguenze

- Le approvazioni restano rotte HTTP: il ripiego sul workflow manuale non serve.
- Ogni rotta che legge o cambia dati chiama `requireMember` (compito 8) prima di tutto il resto.
- `Actor` di tipo `SYSTEM` lo crea solo la funzione del cron o dell'evento. Una rotta non lo ricava
  mai da un id `null`, altrimenti una chiave API passerebbe per un'esecuzione automatica.
- L'id della persona si prende da `context.workspaceMemberId`. Un altro id messo nel corpo della
  richiesta non lo cambia: provato.
- Quello che deve rispettare i permessi della persona usa `new CoreApiClient()`. Un comando che usa
  `runAs: 'application'` controlla prima anche il permesso, non solo l'identità.
- **Da risolvere nel compito 9:** `approve` scriverà su un oggetto che nessuno può modificare
  direttamente, quindi come app. Deve prima verificare che la persona abbia il ruolo di chi approva.
  Come leggerlo da una funzione non è ancora stato provato.

### Una sessione di persona nei test

È possibile, quindi il caso positivo si prova con test di integrazione. Il server di prova ha utenti
finti con password `tim@apple.dev`: `tim@apple.dev` è amministratore, `jane.austen@apple.dev` e
`jony.ive@apple.dev` sono membri. Su `/metadata`, senza token:

1. `getLoginTokenFromCredentials(email, password, origin)` restituisce `loginToken.token`;
2. `getAuthTokensFromLoginToken(loginToken, origin)` restituisce
   `tokens.accessOrWorkspaceAgnosticToken.token`.

`origin` è l'indirizzo del server. Il token va in `Authorization: Bearer`. Per provare un permesso
negato, l'amministratore crea un ruolo con `createOneRole`, lo limita con `upsertObjectPermissions`
e lo assegna con `updateWorkspaceMemberRole`.
Un membro non può creare ruoli.
