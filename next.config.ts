import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function nextConfig(phase: string): NextConfig {
  const isDevelopment = phase === PHASE_DEVELOPMENT_SERVER;
  const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5001";
  let apiOrigin = "http://localhost:5001";

  try {
    apiOrigin = new URL(apiUrl).origin;
  } catch {
    // Keep the local fallback when the configured API URL is invalid.
  }

  const contentSecurityPolicy = [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ""} https://www.google.com https://www.gstatic.com https://www.recaptcha.net`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https://s3.pranapictures.com https://www.google.com https://www.gstatic.com",
    "font-src 'self' data:",
    `connect-src 'self' ${apiOrigin} https://www.google.com https://www.recaptcha.net`,
    "media-src 'self' https://s3.pranapictures.com",
    "frame-src https://www.google.com https://www.recaptcha.net https://www.youtube-nocookie.com https://player.vimeo.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(!isDevelopment ? ["upgrade-insecure-requests"] : []),
  ].join("; ");

  return {
    poweredByHeader: false,
    async headers() {
      return [
        {
          source: "/:path*",
          headers: [
            { key: "Content-Security-Policy", value: contentSecurityPolicy },
            { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
            { key: "X-Content-Type-Options", value: "nosniff" },
            { key: "X-Frame-Options", value: "DENY" },
            {
              key: "Permissions-Policy",
              value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
            },
            ...(!isDevelopment
              ? [
                  {
                    key: "Strict-Transport-Security",
                    value: "max-age=63072000; includeSubDomains; preload",
                  },
                ]
              : []),
          ],
        },
      ];
    },
    turbopack: {
      root: process.cwd(),
    },
    images: {
      // Local development only. On IPv6-only (NAT64) networks,
      // s3.pranapictures.com resolves to a 64:ff9b:: address, which Next.js 16
      // treats as private and refuses to load. remotePatterns below still limits
      // images to our bucket, and production builds keep the protection on.
      dangerouslyAllowLocalIP: isDevelopment,
      remotePatterns: [
        {
          protocol: "https",
          hostname: "s3.pranapictures.com",
          port: "",
          pathname: "/pp-admin/**",
        },
      ],
    },
  };
}
