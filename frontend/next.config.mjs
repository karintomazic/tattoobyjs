const isDev = process.env.NODE_ENV === "development";

// The PocketBase address, worked out the same way as getPocketBaseUrl()
// in src/lib/pocketbase.ts. The browser loads content and images from it.
const pocketBaseUrl =
  process.env.NEXT_PUBLIC_ENVIRONMENT === "dev"
    ? `${process.env.NEXT_PUBLIC_POCKETBASE_URL}:${process.env.NEXT_PUBLIC_PB_LOCAL_PORT}`
    : process.env.NEXT_PUBLIC_POCKETBASE_URL ?? "";
// The same address split into its parts (protocol, hostname, port)
const pocketBase = pocketBaseUrl ? new URL(pocketBaseUrl) : null;

// Content-Security-Policy: tells the browser where the page may load things
// from. Anything not on the list is blocked, e.g. a script from another site.
const contentSecurityPolicy = [
  "default-src 'self'",
  // 'unsafe-inline': Next.js puts small scripts directly in the HTML.
  // 'unsafe-eval' is only needed by the dev server, never in production.
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  // 'unsafe-inline': React style={...} and the slider set inline styles
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${pocketBaseUrl}`,
  "font-src 'self' data:",
  // ws: lets the dev server reload the page when you save a file
  `connect-src 'self' ${pocketBaseUrl}${isDev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  // Other sites may not show this site in a frame (stops clickjacking)
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  // Older browsers' version of frame-ancestors 'none'
  { key: "X-Frame-Options", value: "DENY" },
  // Browsers must use the file type the server says, not guess it
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Other sites see only "tattoostudiobyjs.si", not the full page address
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // The site never needs the camera, microphone or location
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  // Always use https for this site for the next year
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Don't send "x-powered-by: Next.js": no need to tell anyone what we use
  poweredByHeader: false,

  images: {
    // The image optimizer only fetches images from addresses on this list.
    // No "search" here, so URLs with ?thumb=... are allowed too.
    remotePatterns: pocketBase
      ? [
          {
            protocol: pocketBase.protocol.replace(":", ""),
            hostname: pocketBase.hostname,
            port: pocketBase.port,
            pathname: "/api/files/**",
          },
        ]
      : [],
    // Keep optimized copies for 31 days. PocketBase gives every upload a
    // new file name, so a file at one address never changes.
    minimumCacheTTL: 2678400,
  },

  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
