/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "portifolio-bay-zeta.vercel.app",
        pathname: "/image/**",
      },
    ],
  },
};

export default nextConfig;
