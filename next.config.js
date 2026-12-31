/** @type {import('next').NextConfig} */

const nextConfig = {
  // i18n: {
  //   locales: ['en', 'ja'],
  //   defaultLocale: 'ja',
  // },
  experimental: {
    scrollRestoration: true,
  },
  reactStrictMode: false,
  output: 'export',
  // サイトの公開を終了したため、*.closed.tsx のページだけをビルドする
  pageExtensions: ['closed.tsx'],
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
