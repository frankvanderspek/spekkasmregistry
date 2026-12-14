/** @type {import('next').NextConfig} */

const nextConfig = {
  output: 'export',
  distDir: '../public',
  env: {
    name: 'Spek KASM registry',
    description: 'My store for Kasm supported workspaces.',
    icon: '/icon.png',
    listUrl: 'https://github.com/frankvanderspek/spekkasmregistry/',
    contactUrl: 'https://kasmweb.com/support',
  },
  reactStrictMode: true,
  basePath: '/',
  trailingSlash: true,
  images: {
    unoptimized: true,
  }
}

module.exports = nextConfig
