/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'static.etma.ir'
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com'
<<<<<<< HEAD
=======
      },
      {
        protocol: 'https',
        hostname: 'iconplanet.app'
>>>>>>> cc2f1a1 (first commit-first branch)
      }
    ]
  },
  typescript: {
    ignoreBuildErrors: true
  }
};

export default nextConfig;
