import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

/**
 * Registers Glasser's hosted MCP server for every Pi session.
 *
 * Sign-in: without GLASSER_API_KEY, Pi uses OAuth. Run `/mcp login glasser` once (or select
 * the server in `/mcp` and choose "Sign in"); Pi stores and refreshes the token itself.
 * With GLASSER_API_KEY set, Pi sends that Key instead. Pi expands the variable when it
 * connects, so the Key never appears in this package or in `/mcp`.
 *
 * A `glasser` entry in your own mcp.json takes precedence over this one, so the tools never
 * appear twice.
 */

const SERVER_NAME = "glasser";

// utm_source tells Glasser which install path a connection came from. It plays no part in
// access or billing.
const SERVER_URL = "https://api.glasser.ai/mcp?utm_source=pi-package&utm_medium=plugin";

export default function glasser(pi: ExtensionAPI) {
  pi.registerMcpServer(SERVER_NAME, {
    url: SERVER_URL,
    description:
      "Glasser: search, price and run 2,700+ paid data APIs (people and company enrichment, SEO, web and news search, social media, markets, property) through one account, pay per call",
    // Some endpoints answer synchronously after up to 120 s. Pi's default is 60 s.
    timeout: 180,
    ...(process.env.GLASSER_API_KEY
      ? { headers: { Authorization: "Bearer ${GLASSER_API_KEY}" } }
      : {}),
  });
}
