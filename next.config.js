/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["pdfjs-dist"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
        pathname: "/**",
      },
    ],
  },
  experimental: {
    outputFileTracingIncludes: {
      "/api/portal/resources/[slug]/download": ["./content/printables/prayers/**"],
    },
  },
  webpack: (config) => {
    config.resolve.alias.canvas = false;
    config.resolve.alias.encoding = false;
    return config;
  },
  async redirects() {
    return [
      { source: "/saints", destination: "/catholic-saint-stories/saints", permanent: true },
      { source: "/saints/:slug", destination: "/catholic-saint-stories/saints/:slug", permanent: true },
    ];
  },
};

module.exports = nextConfig;
