/** @type {import('next').NextConfig} */

const nextConfig = {
  output: 'export',
  distDir: '../public',
  env: {
    name: 'Spek KASM registry',
    description: 'My store for Kasm supported workspaces.',
    icon: 'https://github.com/frankvanderspek/spekkasmregistry/tree/1.1/site/public/icon.png',
    listUrl: 'https://github.com/frankvanderspek/spekkasmregistry/',
    contactUrl: 'https://github.com/frankvanderspek',
  },
  reactStrictMode: true,
  basePath: '/',
  trailingSlash: true,
  images: {
    unoptimized: true,
  }
}

module.exports = nextConfig
