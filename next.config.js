/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: { domains: [] },
  eslint: { dirs: ['app', 'src', 'components'] },
};
module.exports = nextConfig;
