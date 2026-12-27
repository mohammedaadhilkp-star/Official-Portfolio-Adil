/** @type {import('next').NextConfig} */
const nextConfig = {
  agentRules: false,
  devIndicators: false,
  experimental: { agentUpgrade: false },
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/services.html", destination: "/services/", permanent: true },
      { source: "/projects.html", destination: "/#work", permanent: true },
      { source: "/about.html", destination: "/#about", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      { source: "/:section(services|work|about|blog|contact)/index.html", destination: "/:section", permanent: true },
      { source: "/404.html", destination: "/404", permanent: true },
    ];
  },
  async rewrites() {
    return [
      { source: "/about", destination: "/" },
      { source: "/site-admin", destination: "/admin" },
    ];
  },
};

export default nextConfig;
