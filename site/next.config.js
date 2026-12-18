/** @type {import('next').NextConfig} */

const nextConfig = {
  output: 'export',
  distDir: '../public',
  env: {
    name: 'Spek KASM registry',
    description: 'My store for Kasm supported workspaces.',
    icon: 'https://frankvanderspek.github.io/spekkasmregistry/1.1/icon.png',
    listUrl: 'https://frankvanderspek.github.io/spekkasmregistry/1.1/',
    contactUrl: 'https://github.com/frankvanderspek',
  },
  reactStrictMode: true,
  basePath: 'https://frankvanderspek.github.io/spekkasmregistry/1.1/',
  trailingSlash: true,
  images: {
    unoptimized: true,
  }
}

module.exports = nextConfig
