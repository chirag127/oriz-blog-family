import { createMDX } from 'fumadocs-mdx/next';

// One static Worker mounted at oriz.in/blog/family/. wrangler.jsonc assets.base_path must match.
export const BASE_PATH = '/blog/family';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: BASE_PATH,
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: {
    optimizePackageImports: ['radix-ui', 'lucide-react', 'recharts'],
  },
};

const withMDX = createMDX();

export default withMDX(nextConfig);
