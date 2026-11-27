import type { NextConfig } from "next";
import { legacyRedirects } from "./src/lib/routes";

const nextConfig: NextConfig = {
  trailingSlash: false,
  images: {
    formats: ["image/webp", "image/avif"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ninoplayer.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/iptv",
        permanent: true,
      },
      ...legacyRedirects.map((r) => ({
        source: r.source,
        destination: r.destination,
        permanent: true,
      })),
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.boxtv.ma" }],
        destination: "https://boxtv.ma/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
