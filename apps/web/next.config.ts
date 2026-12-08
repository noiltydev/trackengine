import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@tracker/ui', '@tracker/shared'],
};

export default nextConfig;
