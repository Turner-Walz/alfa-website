/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
  // apex → www is handled by a Cloudflare redirect rule on the zone.
  async redirects() {
    return [{ source: "/about", destination: "/#pilot", permanent: true }];
  },
};

export default nextConfig;
