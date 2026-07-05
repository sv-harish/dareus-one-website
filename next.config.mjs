/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  poweredByHeader: false,
  devIndicators: false,
  images: {
    unoptimized: true,
    remotePatterns: []
  }
};

export default nextConfig;
