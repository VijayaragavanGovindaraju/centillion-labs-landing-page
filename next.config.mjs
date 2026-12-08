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
    ];
  },
};

export default nextConfig;
