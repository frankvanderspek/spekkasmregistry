/** @type {import('next').NextConfig} */

const nextConfig = {
  output: 'export',
  distDir: '../public',
  env: {
    name: 'Spek KASM registry',
    description: 'My store for Kasm supported workspaces.',
    icon: '/img/logo.svg',
    listUrl: 'https://github.com/frankvanderspek/spekkasmregistry',
    contactUrl: 'https://kasmweb.com/support',
  },
  reactStrictMode: true,
  basePath: '/spekkasmregistry',
  trailingSlash: true,
  images: {
    unoptimized: true,
  }
}

module.exports = nextConfig
