/**
 * Weavelo Early Access Waitlist Configuration
 *
 * Points to the live Weavelo Waitlist API so early-access registrations
 * (including private email addresses) are persisted server-side with CORS,
 * rate limiting, honeypot protection, and email deduplication.
 */
window.WEAVELO_WAITLIST_CONFIG = {
  endpoint: "https://weavelo.hackerlife.fun:8443/v1/waitlist",
  githubIssueRepo: "KingBright/weavelo-site",
  issueLabels: ["early-access"],
};
