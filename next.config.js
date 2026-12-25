/** @type {import('next').NextConfig} */
const nextConfig = {
  // The checklist was retired; send old links to the homepage, which opens with the free PageLens audit.
  async redirects() {
    return [{ source: "/checklist", destination: "/", permanent: true }];
  }
}

module.exports = nextConfig
