const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'mcresoxmqsbkfzytxjtg.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/the-system-storage/profile/**',
      },
      {
        protocol: 'https',
        hostname: 'static.vecteezy.com',
        port: '',
        pathname: '/system/resources/thumbnails/**',
      },
    ],
  },
};

module.exports = nextConfig;
