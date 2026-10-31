import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  
  trailingSlash: true,
  async redirects() { return [
    { source: "/privacy-policy", destination: "https://corbettthegrand.com/privacy-policy", permanent: true },
    { source: "/terms-and-conditions", destination: "https://corbettthegrand.com/terms-and-conditions", permanent: true },
  ]; },
};

export default nextConfig;

