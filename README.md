# Glasser for Pi

A [Pi](https://pi.dev) package that connects the Pi coding agent to [Glasser](https://glasser.ai)'s
hosted MCP server, with a skill that teaches the agent sign-in, the ten tools and the rules for
spending.

Glasser is a data broker. One account covers 2,700+ paid endpoints from 100+ providers, such as
Apollo, People Data Labs, Hunter, Ahrefs, Semrush, DataForSEO, Serper, Exa, ScrapeCreators and
RentCast. The agent searches the data sources, inspects an endpoint's schema and price, runs it
and pays per call. You do not sign up with each vendor.

## Install

```bash
pi install git:github.com/glasser-ai/pi-glasser
```

Then sign in once, in a Pi session:

```text
/mcp login glasser
```

Pi opens glasser.ai in your browser. Sign in, choose the Workspace to charge and select
**Allow**. Pi stores the token and refreshes it. `/mcp` then shows `glasser: connected, 10 tools`.

Ask Pi to check your Glasser balance to confirm the connection. This check is free. Then try:

- "Use Glasser to find the CTO and VP Engineering at stripe.com with work emails."
- "With Glasser, compare the organic traffic and top keywords of notion.so and coda.io."
- "Find recent news about Anthropic with Glasser and cite the sources."

To try the package for one session without installing it: `pi -e git:github.com/glasser-ai/pi-glasser`.

## What it adds

- **Extension** (`extensions/glasser.ts`): registers the MCP server `glasser` at
  `https://api.glasser.ai/mcp`. Pi reaches its tools from code mode as `mcp__glasser__<tool>`.
- **Skill** (`skills/glasser/SKILL.md`): loaded when a task needs paid external data.

| Tool          | Purpose                                                                         |
| ------------- | ------------------------------------------------------------------------------- |
| `search`      | Find endpoints by keyword; groups the work of one task under a `task_id`        |
| `inspect`     | One endpoint's input schema, price with every charge clause, version, run mode  |
| `quote`       | Free: the amount each of 1 to 20 requests would reserve                         |
| `run`         | Execute an endpoint and charge per call; an idempotency key prevents double pay |
| `runs_get`    | One run by id: status, output, provider response, charge                        |
| `runs_list`   | The Workspace's runs, newest first                                              |
| `runs_stop`   | Stop a run that is not dispatched yet; it becomes free                          |
| `runs_review` | Rate a finished run when asked to                                               |
| `feedback`    | Report a problem with Glasser itself                                            |
| `balance`     | Balance, held and available; a free connection check                            |

## Charges

Every `run` is charged at the endpoint's published price, which `inspect` shows, and reports an
exact `charge_usd`. The skill tells the agent to run what the task needs, to start with small
result volumes, and to ask you first when a task will cost more than $1 in total. Add funds at
[app.glasser.ai/balance](https://app.glasser.ai/balance).

## Use a Key instead of sign-in

For scripts, CI and headless machines, create a Key at
[app.glasser.ai/keys](https://app.glasser.ai/keys) and set it before Pi starts:

```bash
export GLASSER_API_KEY=...
```

The package then sends the Key and skips OAuth. The Key is not stored in the package or shown
in `/mcp`.

## Pi Roam

Pi Roam reads MCP servers from its own Settings, not from Pi CLI packages. In a place's
**Settings**, select **+ New → MCP server**, choose **Web address**, enter
`https://api.glasser.ai/mcp`, then select **Sign in**. To give Roam's agents the skill too, copy
`skills/glasser` to `~/.config/pi/skills/glasser`.

## Notes

- A `glasser` entry in your own `mcp.json` takes precedence over this package, so the tools never
  appear twice. Keep one of the two.
- If Pi has a shell and you prefer the CLI, the
  [Glasser CLI and skill](https://glasser.ai/docs/setup-skill) also work in Pi. Use one path.
- Revoke access at any time at [app.glasser.ai/keys](https://app.glasser.ai/keys), then run
  `/mcp logout glasser`.

## Manage

```bash
pi list                                        # installed packages
pi update --extensions                         # update
pi remove git:github.com/glasser-ai/pi-glasser # uninstall
```

## Support

support@glasser.ai · [glasser.ai](https://glasser.ai) ·
[Privacy policy](https://glasser.ai/privacy-policy) · [Terms](https://glasser.ai/terms-of-service)
