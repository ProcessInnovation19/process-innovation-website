/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  outputFileTracingIncludes: {
    "/preventivatore-hwp": ["src/server/preventivatore-hwp.bin"],
  },
  images: {
    /*
     * I PNG sorgente restano lossless, mentre Next/Image consegna varianti
     * WebP ridimensionate. Una TTL esplicita evita di riconvalidare a ogni
     * visita immagini che non cambiano durante il deploy.
     */
    formats: ["image/webp"],
    deviceSizes: [384, 480, 640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    minimumCacheTTL: 604800,
  },
  async redirects() {
    return [
      {
        source: "/cosa-gestiamo",
        destination: "/assistenza-e-prevenzione",
        permanent: true,
      },
      {
        source: "/contatti",
        destination: "/analisi-e-contatti",
        permanent: true,
      },
      {
        source: "/ticket-e-contatti",
        destination: "/analisi-e-contatti",
        permanent: true,
      },
      {
        source: "/process-innovation",
        destination: "/identita-e-mission",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
