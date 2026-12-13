import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // productizeyourself.ai now points at AIP100. Scoped by host so any other
  // domain on this project keeps working. Temporary (307) so it is easy to undo.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?:www\\.)?productizeyourself\\.ai" }],
        destination: "https://aip100.com",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
