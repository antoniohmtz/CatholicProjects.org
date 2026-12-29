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
    ],
  },
  experimental: {
    outputFileTracingIncludes: {
      "/api/portal/resources/[slug]/download": ["./content/printables/prayers/**"],
      "/catholic-saint-stories/saints/opengraph-image": [
        "./app/catholic-saint-stories/_lib/fonts/**",
        "./public/images/saint-stories/og-art/**",
      ],
      "/catholic-saint-stories/santos/opengraph-image": [
        "./app/catholic-saint-stories/_lib/fonts/**",
        "./public/images/saint-stories/og-art/**",
      ],
      "/catholic-saint-stories/saints/[slug]/opengraph-image": [
        "./app/catholic-saint-stories/_lib/fonts/**",
        "./public/images/saint-stories/og-art/**",
      ],
      "/catholic-saint-stories/santos/[slug]/opengraph-image": [
        "./app/catholic-saint-stories/_lib/fonts/**",
        "./public/images/saint-stories/og-art/**",
      ],
    },
  },
  webpack: (config) => {
    config.resolve.alias.canvas = false;
    config.resolve.alias.encoding = false;
    return config;
  },
  async redirects() {
    return [
      { source: "/resources", destination: "/printables", permanent: true },
      {
        source: "/resources/st-augustine-mini-stand-up-saint",
        destination: "/printables/saints/st-augustine-coloring-wks",
        permanent: true,
      },
      { source: "/resources/st-joseph-worksheet", destination: "/printables/saints", permanent: true },
      { source: "/resources/mary-mother-of-god-worksheet", destination: "/printables/saints", permanent: true },
      { source: "/resources/our-lady-of-guadalupe-worksheet", destination: "/printables/saints", permanent: true },
      { source: "/catholic-saint-stories", destination: "/catholic-saint-stories/saints", permanent: true },
      { source: "/about-us", destination: "/#mission", permanent: true },
      {
        source: "/",
        has: [{ type: "host", value: "app.catholicprojects.org" }],
        destination: "https://www.catholicprojects.org/",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "app.catholicprojects.org" }],
        destination: "https://www.catholicprojects.org/:path*",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
