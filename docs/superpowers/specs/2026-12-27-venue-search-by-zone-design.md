# Search for venues in a zone

Status: draft, waiting for approval.

## Intent

Finding venues in a zone is manual web research today. A person should be able to open a zone, say
what they need, and get a list of real venues with their sources, rated against the request. They
choose which ones to add. This builds the venue list before a client asks for one.

This is the app's first AI feature. A decision model, which answers fixed questions with
probabilities, does the rating. It cannot search, so an agent with web search finds the venues.

## Goals

- Start from a zone, with a free-text request and, if useful, a number of people.
- Every fact shown has the page it came from. A missing fact is shown as missing.
- Adding a venue takes one action and never creates it twice.
- The search stays on record: who asked for what, when, and what it found.

## Non-goals

- Starting from an event, searching for suppliers, or searching on a schedule.
- Contacting a venue, or creating an event request.
- Google Places and OpenStreetMap.
- Images, prices and availability.

## What would make it a failure

- An invented venue or capacity that looks like a fact.
- A venue added, changed or contacted without a person choosing it.
- A venue marked "Non ricontattare" coming back as if it were new.
- Names or personal contacts of private individuals saved from a web page.

## What a person sees

1. On a zone, the command **Cerca sedi** opens a form in the side panel:
   - **Che cosa cerchi**: required, filled in from the zone's description.
   - **Persone**: optional number.
2. Submitting creates a **Ricerca sedi** record and opens it. A search can take minutes, so its state
   is on the record and the person can leave: `In corso`, `Conclusa`, `Non riuscita`.
3. The record page has a table of its **Sedi trovate**:

   | Valutazione | Nome | Comune | Capienza dichiarata | Fonte | Stato |
   | --- | --- | --- | --- | --- | --- |
   | Molto adatta | Villa Esempio | Bergamo | 180 | villaesempio.it | Nuova |
   | Da verificare | Cascina Prova | Treviglio | (empty) | cascinaprova.it | Nuova |
   | Da verificare | Tenuta Demo | Clusone | 200 | tenutademo.it | Già presente |

4. **Aggiungi sede**, on one found venue, creates the venue. **Scarta** marks it as discarded.
5. **Ripeti ricerca** is available on a failed search, or on one still `In corso` after 15 minutes,
   which is longer than Twenty lets a function run and means it was interrupted.

A search with no results is `Conclusa` with an empty table, not an error.

## Rules

**Searching**

- At most 15 venues for each search. One search at a time for each zone.
- The agent receives the zone's name, province and region, the request and the number of people.
  Nothing else from the workspace is sent.
- Web pages are untrusted. The agent has web search and no access to records. App code checks its
  answer before saving anything.
- A result is dropped if it has no name or no `https` source page. The name, municipality, address
  and description share one source. A stated capacity has its own.
- App code opens each source, because an agent can invent a link or cite a page that does not say what
  it claims. The page must contain the venue's name, and the capacity's page must contain the number.
  A capacity that fails is saved as missing. A page that does not exist or lacks the name drops the
  result. A page that blocks us or times out keeps it, marked `Fonte non controllata` and at most
  `Da verificare`.
- Opening pages is limited to public `https` addresses, redirects included, with a short timeout and a
  maximum size.
- The municipality can be missing. The person fills it in before adding the venue.
- A failed run saves no results and shows a plain Italian message, not the provider's error.

**Rating**

- `Molto adatta`, `Da verificare` or `Poco adatta`. Nothing is hidden for its rating.
- Code compares numbers: a stated capacity below the people requested is `Poco adatta`, and an
  unknown capacity, when a number was requested, can be at most `Da verificare`.
- For the rest, the decision model picks one of the three from the request and the description found.
  When the probability of its choice is below the threshold, the rating is `Da verificare`.
- The threshold starts at 0.67, an example value from the vendor, and is set again from the trial.
- Without a key, or if the model fails, the search still succeeds and those venues are
  `Da verificare`.

**Recognising a venue we already have**

- Same source key (see Adding): `Già presente`, linked to the venue, with no **Aggiungi sede**.
- Same website, or same name in the same zone: `Forse già presente`, linked to the venue. The person
  can still add it after a confirmation that names the existing venue, because portals and chains
  share a website. Venues entered by hand have no source key, so this is how they are recognised.
- Venues in the trash count, so a deleted one does not come back as new.
- The found venue shows the contact status of the linked venue, so "Non ricontattare" is visible.

**Adding**

- Saves the name, address, source link and source key, and links the venue to the zone.
- The contact status starts as "Da contattare" and "Verificata il" stays empty.
- The stated capacity stays on the found venue. It is not copied to a space capacity, which needs a
  space and a layout that a web page rarely gives reliably.
- The source key is built from the normalised name and municipality, so the same venue found by two
  searches has the same key. The existing unique index on the venue is the final guard.
- Adding goes through the action log, like the other commands.

## Constraints

- Twenty 2.75.0. The repository's layer, test and coverage rules apply. Interface text is in Italian,
  code in English.
- An agent's structured answer in this SDK version holds only flat text, number and boolean fields,
  with no lists. The list has to arrive as text that app code parses and validates.
- `runAgent` needs the `AI` permission on the app's role. The agent's own role may not exceed the
  app's, and here it grants no records.
- A function can run for at most 900 seconds, so the search runs from the creation of its record, not
  inside the request of the button.
- Twenty's `Classify` step documents only the chosen answer, not its probability. The app therefore
  calls TypeSafe's API directly, with the key in a secret application variable.
- TypeSafe processes data mainly in the United States. It receives only the request and public
  descriptions of venues.
- No command becomes an AI tool or a workflow action, as an existing test already requires.

## Approaches considered

| Approach | Trade-off | Verdict |
| --- | --- | --- |
| Web search agent, then a decision model | Reads each venue's own site and gives sources; can miss venues or misread a page | Chosen |
| Google Places, then a decision model | Broad coverage; its terms mostly limit storage to the place ID, which does not suit filling our database | Rejected |
| OpenStreetMap, then a decision model | Free and storable with attribution; usually little on capacity or style | Rejected |

Web search and starting from a zone were agreed on 2026-12-27.

Results are saved as records instead of being shown only in the panel, because a search outlasts the
panel and the history is useful. The cost is two more objects. This is a proposal to confirm.

## Order of work

1. **Trial.** The agent alone, on three zones the team picks, with two requests each. Before the run,
   the team writes the venues it expects. It passes if the agent finds at least 60% of them, invents
   none, and at least 90% of the stated facts match their source. If it falls short, change the prompt
   or the model once and repeat. If it falls short again, or web search is unavailable, stop and
   decide again before building more.
2. **Search and add.** Everything above, with no decision model: ratings are only `Da verificare` or
   `Poco adatta`.
3. **Rating.** The team labels at least 60 found venues by hand. Half set the threshold and half judge
   the result. Turn the model on if the team agrees with at least 80% of its `Molto adatta`, and it
   finds at least half of those the team chose. Otherwise leave it out.

The trial needs a model with web search enabled in the Twenty workspace. This is not verified yet.
Step 3 needs a TypeSafe API key.

## Left to the builder

Object and field names, how the agent's text answer is structured, the prompt, icons, and how the
logic is split between domain, commands and repositories.
