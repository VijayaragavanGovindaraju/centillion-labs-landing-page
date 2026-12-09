const hiddenPageUrl = (process.env.HIDDEN_PAGE_URL?.trim() || "").replace(
  /\/+$/,
  "",
);

/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      { source: "/index.md", destination: "/api/markdown" },
      { source: "/home.md", destination: "/api/markdown" },
      { source: "/company.md", destination: "/api/markdown" },
      { source: "/\\.md", destination: "/api/markdown" },
      ...(hiddenPageUrl && hiddenPageUrl !== "/workbench"
        ? [
            { source: "/workbench", destination: `${hiddenPageUrl}/` },
            {
              source: "/workbench/:path*",
              destination: `${hiddenPageUrl}/:path*`,
            },
          ]
        : []),
    ];
  },
};

export default nextConfig;
