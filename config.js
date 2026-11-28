/**
 * Weavelo Early Access Waitlist Configuration
 *
 * Optional: set `endpoint` to any JSON POST webhook (e.g., Formspree,
 * Cloudflare Workers, Feishu/Lark bot relay, or Tally) to collect
 * registrations silently without leaving the page.
 *
 * When `endpoint` is empty, the page generates a local Early Access Pass
 * and provides a privacy-safe prefilled GitHub Issue submission link.
 */
window.WEAVELO_WAITLIST_CONFIG = {
  endpoint: "",
  githubIssueRepo: "KingBright/weavelo-site",
  issueLabels: ["early-access"],
};
