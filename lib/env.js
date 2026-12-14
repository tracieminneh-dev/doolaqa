// Central place for configuration. Every secret comes from environment
// variables (set in Vercel Project Settings), never from the repository.

const env = (name) => (process.env[name] || "").trim();

export const isVercel = () => Boolean(process.env.VERCEL);

// Local mock mode lets the whole admin flow run without HubSpot, Claude or
// Slack credentials. It can never switch on in a Vercel deployment.
export const isMock = () => env("QA_MOCK") === "1" && !isVercel();

export const config = {
  // Who may sign in: exact emails and/or "@domain" entries, comma separated.
  // Defaults to anyone with a doola.com email address.
  adminEmails: () => {
    const list = env("ADMIN_EMAIL").split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
    return list.length ? list : ["@doola.com"];
  },
  adminPassword: () => env("ADMIN_PASSWORD"),
  // Google sign-in (server-side OAuth). When all three are set, the whole
  // site sits behind "Sign in with Google" and the shared password is off.
  googleClientId: () => env("GOOGLE_CLIENT_ID"),
  googleClientSecret: () => env("GOOGLE_CLIENT_SECRET"),
  googleRedirectUri: () => env("GOOGLE_REDIRECT_URI"),
  googleEnabled: () => Boolean(env("GOOGLE_CLIENT_ID") && env("GOOGLE_CLIENT_SECRET") && env("GOOGLE_REDIRECT_URI")),
  googleDomain: () => env("GOOGLE_WORKSPACE_DOMAIN").toLowerCase() || "doola.com",
  sessionSecret: () => env("SESSION_SECRET"),
  hubspotToken: () => env("HUBSPOT_ACCESS_TOKEN"),
  anthropicKey: () => env("ANTHROPIC_API_KEY"),
  slackToken: () => env("SLACK_BOT_TOKEN"),
  // Where the Team report is posted: #operations-managers unless overridden.
  teamReportChannel: () => env("SLACK_TEAM_REPORT_CHANNEL") || "C08SJU42JNS",
  // Optional JSON map of agent name to Slack member ID, e.g. {"Anna H":"U0123ABC"}
  slackUserMap: () => {
    const raw = env("SLACK_USER_MAP");
    if (!raw) return {};
    try { return JSON.parse(raw); } catch { return {}; }
  },
  redisUrl: () => env("UPSTASH_REDIS_REST_URL") || env("KV_REST_API_URL"),
  redisToken: () => env("UPSTASH_REDIS_REST_TOKEN") || env("KV_REST_API_TOKEN"),
};

// What the admin page shows in its setup checklist.
export function setupStatus() {
  const mock = isMock();
  return {
    mock,
    login: config.googleEnabled()
      ? Boolean(config.sessionSecret() || config.adminPassword())
      : config.adminPassword().length > 0,
    google: config.googleEnabled(),
    storage: Boolean(config.redisUrl() && config.redisToken()) || !isVercel(),
    hubspot: mock || Boolean(config.hubspotToken()),
    claude: mock || Boolean(config.anthropicKey()),
    slack: mock || Boolean(config.slackToken()),
  };
}
