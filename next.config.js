/** @type {import('next').NextConfig} */
const nextConfig = {
  // GitHub Pages only serves plain files, so build the site into the `out` folder.
  output: 'export',
  images: {
    // Next's image resizer needs a server, which GitHub Pages does not have.
    unoptimized: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
}

module.exports = nextConfig
