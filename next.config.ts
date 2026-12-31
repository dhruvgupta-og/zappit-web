import type { NextConfig } from "next";
import { APP_FILE, APP_URL } from "./lib/site";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Links shared before the file name carried a version.
  async redirects() {
    return [{ source: "/downloads/ZAPPIT.apk", destination: APP_URL, permanent: false }];
  },
  // Serve the APK as a file download with the right Android type.
  async headers() {
    return [
      {
        source: "/downloads/:path*",
        headers: [
          { key: "Content-Disposition", value: `attachment; filename="${APP_FILE}"` },
          { key: "Content-Type", value: "application/vnd.android.package-archive" },
        ],
      },
    ];
  },
};

export default nextConfig;
