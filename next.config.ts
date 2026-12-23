import type { NextConfig } from "next";

const config: NextConfig = {
  // Read at build time by lib/research.ts and lib/cv.ts
  outputFileTracingIncludes: { "/research/[slug]": ["./content/research/**"] },
};

export default config;
