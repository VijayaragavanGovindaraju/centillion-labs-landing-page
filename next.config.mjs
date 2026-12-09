const hiddenPageUrl = (
  process.env.NEXT_PUBLIC_HIDDEN_PAGE_URL?.trim() || "https://vercel.app"
).replace(/\/+$/, "");

/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      { source: "/index.md", destination: "/api/markdown" },
      { source: "/home.md", destination: "/api/markdown" },
      { source: "/company.md", destination: "/api/markdown" },
      { source: "/\\.md", destination: "/api/markdown" },
      ...(hiddenPageUrl !== "/workbench"
        ? [
            { source: "/workbench", destination: `${hiddenPageUrl}/workbench/` },
            { source: "/workbench/:path*", destination: `${hiddenPageUrl}/workbench/:path*` },
          ]
        : []),
    ];
  },
};

export default nextConfig;
