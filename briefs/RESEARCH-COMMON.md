# Source Check: Rules for Research Agents

You are checking whether pages of an anatomy app state their sources correctly. A manager wrote this, will act on your report, and will spot-check it. Accuracy is the whole job: a wrong "confirmed" is worse than "not verified".

## What You Read (Never Edit)

The app's data files are in `docs/content/<family id>.json` of the copy your prompt names. READ ONLY: do not change, create or delete anything in that copy. Each file has `brief`, `summary`, `phases` (each with `joints`, `active`, `cite`), `simplified`, `variants[].note` and `sources` (`n`, `text`, `url`, `checked`). `[n]` in the text refers to source `n`.

## What to Do for Each Family in Your List

1. Read the data file. List every figure or finding the page attributes to a source whose `checked` is true (numbers, rankings, "more than", "no difference", significance, timing by part of the movement). The page's main claim (in `brief` and the first `summary` paragraph, and any figure that sets a bar's level or a curve's shape) comes first.
2. For each such source: find the paper with a web search on its title, then read a copy with the page-fetch tool, and check each figure against it: the value, the unit, and above all the CONDITION it belongs to (which exercise, which muscle or part of it, which load, which phase, which group, which comparison, significant or not). Builders have attached a true figure to the wrong condition before.
3. Record the result for every figure: CONFIRMED (say where: abstract, text, table), WRONG (give the correct figure and its condition), or NOT FOUND IN WHAT WAS READ.
4. Sources with `checked` false are from memory: do not chase them, unless a search you run anyway turns one up.

## Web Rules (They Bind You)

- **Caps:** your prompt gives a maximum number of searches and of page fetches. Count every call, failed ones included. Stop at the cap and list what is left unverified. Do the main figure of every family before the minor figures of any.
- **Fetch only addresses that one of YOUR OWN searches returned.** Never fetch an address copied from a data file or made up from a DOI: such a fetch asks a person for approval, nobody is there, and it fails. If your search returns the same address as the data file, you may fetch it.
- If any call returns a permission or approval error, do not retry it and do not try a variant of it: mark the source "not read" and move on.
- `pmc.ncbi.nlm.nih.gov` often returns a robot check in place of the article. If it does, do not retry it: use another copy from your search results (PubMed abstract, the publisher's page, Europe PMC, a university repository, ResearchGate text, Semantic Scholar).
- The fetch tool returns a small model's summary of the page, not its text. Ask narrow questions that name the condition ("in Table 2, the value for the upper gluteus maximus in the hip thrust, mean EMG, % MVIC"), and ask it to say whether each number is from the abstract, the text or a table. If an answer is vague or mixes conditions, ask once more with a narrower question (it counts as a fetch). Never report a figure the tool did not return.
- A search result's extract is weaker evidence than a fetched page: if that is all you have, say "search extract only".
- Do not quote more than 15 words from any source.

## Your Report

Write one file, the path given in your prompt, in this form for each family:

```
## <family id>
Main claim: <one line>
| Source n | Read as | Figure or finding on the page (where: brief/summary/phase/simplified) | Result | Correct figure and condition, if different |
...
Proposed corrections (exact): in <field>, replace "<old text>" with "<new text>"   (only for WRONG results; keep the page's plain style, British English, no em dashes)
Source text to update: for source n, how it was read now, in a few words
```

End the file with: totals (confirmed / wrong / not found / sources not reachable), your search and fetch counts, and anything the manager must decide. Your final message: the totals, the WRONG items in one line each, and the report path. Be exact about what you did not check.
