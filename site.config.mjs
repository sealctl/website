// Site settings. Everything a page needs to say about releases, repositories and
// placeholders lives here, so a release or a filled-in seller block is one edit.

export default {
  origin: "https://sealctl.com",
  name: "sealctl",

  // While seller details are placeholders, every page carries
  // <meta name="robots" content="noindex"> and an X-Robots-Tag header.
  // Set to false once the placeholders in `seller` are filled in.
  prelaunch: true,

  // App links: https://sealctl.com/p#... opens the app (pairing). Android checks
  // /.well-known/assetlinks.json for these signing certificates. Today only the debug
  // certificate of the development builds; add the Play app signing certificate.
  // iOS needs apple-app-site-association with the Apple team id, which does not exist yet.
  appLinks: {
    androidPackage: "com.sealctl.app",
    androidCertSha256: [
      "AB:00:C5:B7:78:17:6C:14:D4:7F:7E:EC:E6:55:97:3A:EB:1F:90:65:37:03:77:61:26:C8:7C:DE:8C:15:20:08",
    ],
  },

  // The phone app's store pages. Placeholders until the app is published; used for every
  // App Store and Google Play link on the site.
  app: {
    appStore: "#",
    googlePlay: "#",
    // Android APK on GitHub until the Google Play listing is live; links say "Android (APK)".
    androidApk: "https://github.com/sealctl/app/releases/latest",
  },

  // docs/protocol.md revision that /crypto describes.
  protocol: {
    rev: "349619b",
    sha: "349619b8c359768ebb487cab9327204d20ec2fb4",
    base: "https://github.com/sealctl/sealctl/blob/349619b8c359768ebb487cab9327204d20ec2fb4/docs/protocol.md",
  },

  github: {
    org: "https://github.com/sealctl",
    cli: "https://github.com/sealctl/sealctl",
    app: "https://github.com/sealctl/app",
    website: "https://github.com/sealctl/website",
    releases: "https://github.com/sealctl/sealctl/releases/latest",
    advisory: "https://github.com/sealctl/sealctl/security/advisories/new",
    securityPolicy: "https://github.com/sealctl/.github/blob/main/SECURITY.md",
    issues: "https://github.com/sealctl/sealctl/issues",
  },

  relay: "https://relay.sealctl.com",

  email: {
    support: "support@sealctl.com",
    security: "security@sealctl.com",
    privacy: "privacy@sealctl.com",
  },

  // Who provides sealctl. Filled in by the seller only. A natural person running unregistered
  // activity in Poland; the correspondence address is given on request, never published.
  // Paddle sells the licence as merchant of record (see the Terms and Contact pages).
  seller: {
    name: "Oleksii Pylypenko",
    url: "https://oleksiyp.github.io/",
    form: "unregistered activity (działalność nierejestrowana) in Poland",
    address: "on request",
  },

  // Legal and support details, filled in by the seller (with a lawyer where noted).
  // Shown as visible placeholders until then.
  legal: {
    privacyVersion: "[date of this version]",
    termsVersion: "[date of this version]",
    emailRetention: "[retention period, e.g. 2 years]",
    emailProvider: "[email provider, if any]",
    refundDays: "[30]",
    answerTime: "[two working days]",
    termsChangesNote: "[confirm wording]",
    termsLiabilityNote: "[lawyer to word]",
    termsDsaNote: "[lawyer to confirm DSA wording]",
  },

  paddle: {
    // Public client-side tokens, read at build time from GitHub Actions repository variables.
    liveTokenVar: "PADDLE_CLIENT_TOKEN_LIVE",
    sandboxTokenVar: "PADDLE_CLIENT_TOKEN_SANDBOX",
    script: "https://cdn.paddle.com/paddle/v2/paddle.js",
  },

  nav: [
    { href: "/how-it-works", label: "How it works" },
    { href: "/security", label: "Security" },
    { href: "/pricing", label: "Pricing" },
    { href: "/docs", label: "Docs" },
  ],

  footer: [
    { href: "/docs", label: "Docs" },
    { href: "/security", label: "Security" },
    { href: "/crypto", label: "Cryptography" },
    { href: "/status", label: "Status" },
    { href: "/costs", label: "Costs" },
    { href: "https://github.com/sealctl", label: "GitHub" },
    { href: "/terms", label: "Terms" },
    { href: "/privacy", label: "Privacy" },
    { href: "/refunds", label: "Refunds" },
    { href: "/contact", label: "Contact" },
  ],
};
