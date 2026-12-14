/** @type {import('next').NextConfig} */
const nextConfig = {
  // The checklist was retired; send old links to the free PageLens audit section.
  async redirects() {
    return [{ source: "/checklist", destination: "/#audit", permanent: true }];
  }
}

module.exports = nextConfig
