/** @type {import('next').NextConfig} */
const nextConfig = {
  // Serve the compressed assets directly, independent of hosted image transformation quotas.
  images: { unoptimized: true },
};

export default nextConfig;
