import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Serve the APK as a file download with the right Android type.
  async headers() {
    return [
      {
        source: "/downloads/:path*",
        headers: [
          { key: "Content-Disposition", value: 'attachment; filename="ZAPPIT.apk"' },
          { key: "Content-Type", value: "application/vnd.android.package-archive" },
        ],
      },
    ];
  },
};

export default nextConfig;
