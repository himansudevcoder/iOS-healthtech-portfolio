/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Lets article images come from Substack, Loom, Imgur, etc. Tighten if you prefer.
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
};
export default nextConfig;
