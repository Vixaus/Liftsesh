const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL;
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;

// ป้องกันกรณี env ว่าง หรือใส่ http(s) ซ้ำซ้อน
const SITE_ORIGIN = (() => { try { return SITE_URL ? new URL(SITE_URL).origin : ""; } catch { return ""; }})();
const SUPABASE_ORIGIN = (() => { try { return SUPABASE_URL ? new URL(SUPABASE_URL).origin : ""; } catch { return ""; }})();

const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",

  // โหลดรูป/วิดีโอจากตัวเอง + data/blob + https ภายนอก
  "img-src 'self' data: blob: https:",

  // Google Fonts
  "font-src 'self' https://fonts.gstatic.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",

  // สำคัญ: ให้ Next ทำงานได้
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob:",

  // การเรียก API/Realtime
  `connect-src 'self' ${SITE_ORIGIN} ${SUPABASE_ORIGIN} https://*.supabase.co wss://*.supabase.co https://raw.githubusercontent.com`,

  // ส่งฟอร์ม
  `form-action 'self' ${SUPABASE_ORIGIN}`,

  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-site" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig = {
  images: {
    remotePatterns: [
      // อนุญาต host รูปจาก Supabase Storage
      ...(SUPABASE_ORIGIN ? [{ protocol: "https", hostname: new URL(SUPABASE_ORIGIN).hostname }] : []),
      { protocol: "https", hostname: "static.vecteezy.com" },
    ],
    formats: ["image/webp", "image/avif"],
    dangerouslyAllowSVG: true,
    // ใช้เฉพาะเส้นทาง /_next/image
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ["@mui/material", "@mui/icons-material"],
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

module.exports = nextConfig;
