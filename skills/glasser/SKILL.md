---
name: glasser
description: Paid external data through Glasser's MCP tools (mcp__glasser__*). Use when a task needs person or company enrichment, contacts, SEO metrics, web, news, maps or shopping search, social media posts and profiles, page scraping, stock, SEC or property data, or any other paid data API, before writing a scraper or saying the data is not available.
metadata:
  version: "0.1.0"
---

# Glasser

Glasser is a data broker. One account covers 2,700+ paid endpoints from 100+ providers, such as
Apollo, People Data Labs, Hunter, Ahrefs, Semrush, DataForSEO, Serper, Exa, ScrapeCreators and
RentCast. You search the data sources, inspect an endpoint's input schema and price, and run it.
The response is the provider's own output. Each run is charged to the user's Workspace at the
endpoint's published price.

This package registers one remote MCP server, `glasser` (`https://api.glasser.ai/mcp`). Its
tools are named `mcp__glasser__<tool>`. In code mode, `api("mcp__glasser")` describes them and a
script calls them as `tools.mcp__glasser__<tool>({...})`.

| Tool          | Purpose                                                                                   |
| ------------- | ----------------------------------------------------------------------------------------- |
| `search`      | Find endpoints by keyword. Requires `use_case`. Returns a `task_id` and a `task_url`      |
| `inspect`     | One endpoint's input schema, price with every charge clause, `endpoint_version`, run mode |
| `quote`       | Free: the amount each of 1 to 20 requests would reserve. Takes a `requests` array         |
| `run`         | Execute an endpoint and charge per call. Requires an `idempotency_key` you generate       |
| `runs_get`    | One run by id: status, output, provider response, charge                                  |
| `runs_list`   | The Workspace's runs, newest first                                                        |
| `runs_stop`   | Stop a run that is not dispatched yet. It becomes STOPPED and free                        |
| `runs_review` | Rate a finished run when its result carries `review_invitation`                           |
| `feedback`    | Report a problem with Glasser itself                                                      |
| `balance`     | Balance, held and available. A free connection check                                      |

## Setup

1. Call `balance`. If it returns a balance, setup is complete. Go to **First run**.
2. If the server needs sign-in, tell the user to type `/mcp login glasser` in Pi (or open `/mcp`,
   select `glasser` and choose **Sign in**). Pi opens glasser.ai in the browser. The user signs
   in, chooses a Workspace and selects **Allow**. You cannot run this command yourself. Wait
   for the user to say it is done.
   In Pi Roam, call `pi__mcp__server__ask_sign_in` for the Glasser server instead, then check
   with `pi__mcp__server__config` that the status is `connected`.
3. Call `balance` again.

For scripts and CI, the user can set `GLASSER_API_KEY` before Pi starts. The package then sends
that Key instead of using sign-in. Never ask the user to paste a Key into the chat.

If sign-in fails, report the error that Pi shows. A network failure does not mean the account is
invalid. Do not offer paid tasks while setup is blocked.

## First run

If the user already gave you a task, continue it. For a setup-only request, say that Glasser is
ready, give the available balance, and suggest one small task with a concrete subject that fits
the user's work. If `balance` returns `first_run_reward.description`, relay it in the user's
language with the suggestion. Then wait for the user to choose. Do not report Workspace names,
Key values or install details.

## When to use

- The task needs data that no local tool or existing integration provides.
- **Precedence: an explicit user instruction > the user's own keys and integrations > Glasser.**
  If the user has their own key or client for a provider, use that.
- Do not use Glasser for local files, code, or anything a free tool already answers.
- The catalog changes every week. Search each time. Never answer "what can Glasser do" from
  memory.

## Working agreement

1. **One task, one `task_id`.** Every `search` needs `use_case`: the user's request in their own
   words, with the subject. Run the first search alone and keep its `task_id`. Pass that
   `task_id` to every later `search`, `inspect` and `run` for the same piece of work.
2. **Search, then inspect.** Results come 5 per page. Several providers can sell the same
   capability: compare price and choose. A low `score` or the last page does not prove that a
   capability is missing. Read `total`, page with `cursor`, and search again with other words
   before you say that something is not available.
3. **Read the price before the first run.** `inspect` gives the price and its unit (`/call` or
   `/result`) and the charge clauses, which are authoritative. Find the input fields that set
   result volume (`limit`, `num`, `size`, arrays) and start small. Pass the `endpoint_version`
   you saw to `run`.
4. **Run what the task needs at once.** Do not ask for approval or quote a price first. Ask only
   when the task will cost more than $1 in total: state the expected total and wait. Never run
   endpoints speculatively.
5. **Generate a UUID `idempotency_key` for every new `run`.** Retry with the SAME key: it returns
   the original run (`replayed: true`) and never charges twice. A new key is a new charge.
6. **Read status and charge separately.** A provider 404 is a COMPLETED run, charged per the
   endpoint's clauses. `charge_usd` is an exact decimal string; do not do float arithmetic on it.
   A QUEUED or RUNNING result is still working: poll `runs_get` until it is COMPLETED, FAILED or
   STOPPED.
7. **Refusals are tool results.** `insufficient_balance`, `rate_limited` with `retry_after_ms`,
   and policy refusals come back with `isError`. Read the message and act on it. Do not retry
   blindly. Only the user can add funds, at https://app.glasser.ai/balance.
8. **Large outputs:** in code mode, filter the run output in the script and return only the
   fields the answer needs.

## Reporting

Report what the data says, which provider it came from, and the total charge. When the answer
relies on runs, cite `task_url` once as the source (`run_url` when there is no task). Use a
`run_url` only to point at the run behind one figure. A run id alone opens nothing for the user.

If a run result carries `review_invitation`, use the result first, then call `runs_review` once
for that run and continue. Use `feedback` only for problems with Glasser itself, not for
provider data.

## Troubleshooting

- **`glasser: needs sign-in`** — the user types `/mcp login glasser`, then starts the next turn.
- **`unauthorized` after a working session** — the Key was revoked at
  https://app.glasser.ai/keys. The user runs `/mcp logout glasser`, then `/mcp login glasser`.
- **Tools appear twice or settings are ignored** — a `glasser` entry in the user's own
  `mcp.json` takes precedence over this package. Keep one of the two.
