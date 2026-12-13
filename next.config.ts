import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Compress responses and omit unnecessary X-Powered-By header
  compress: true,
  poweredByHeader: false,

  // Local assets in public/images are pre-optimized WebP/JPEG; bypass Vercel
  // /_next/image transformations to avoid monthly quota exhaustion and serve directly from Edge CDN.
  images: {
    unoptimized: true,
  },

  // Performance optimizations
  experimental: {
    inlineCss: true,
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
  
  // Cache static assets aggressively in browser/CDN
  async headers() {
    return [
      {
        source: "/:all*(svg|jpg|jpeg|png|webp|avif|gif|ico|woff|woff2|ttf)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/chyweb-digital-portfolio.pdf",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/:path(sitemap\\.xml|robots\\.txt)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },

  async redirects() {
    return [
      {
        source: "/blog/seo-for-real-estate-developers-in-nigeria",
        destination: "/seo-for-real-estate-developers-in-nigeria",
        permanent: true,
      },
      {
        source: "/blog/healthcare-web-designer-in-nigeria-hospitals-clinics",
        destination: "/healthcare-web-designer-nigeria",
        permanent: true,
      },
      {
        source: "/blog/healthcare-web-designer-in-nigeria",
        destination: "/healthcare-web-designer-nigeria",
        permanent: true,
      },
      {
        source: "/blog/seo-for-healthcare-in-nigeria",
        destination: "/seo-for-healthcare-nigeria",
        permanent: true,
      },
      {
        source: "/web-design-agency-nigeria",
        destination: "/web-design-agency-lagos-nigeria",
        permanent: true,
      },
      {
        source: "/web-design",
        destination: "/web-design-training-lagos-nigeria",
        permanent: true,
      },
      {
        source: "/seo-training",
        destination: "/seo-training-lagos-nigeria",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
