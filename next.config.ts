import type {NextConfig} from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
import createMDX from '@next/mdx';

const nextConfig: NextConfig = {
  // Static export for AWS S3 + CloudFront hosting.
  output: 'export',

  // Emit /about/ instead of /about.html — friendlier for S3 + CloudFront
  // since the default behavior maps a directory request to index.html.
  trailingSlash: true,

  // Allow .md and .mdx files to be treated as routable pages.
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],

  // next/image's default loader requires a server. Disable optimization
  // for static export; we'll serve pre-optimized images from /public.
  images: {
    unoptimized: true,
  },
};

const withMDX = createMDX({
  extension: /\.(md|mdx)$/,
});

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

export default withNextIntl(withMDX(nextConfig));
