// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   // output: "export",
// };



const nextConfig = {
  output: 'export',
  images: {
    // static export has no image-optimization server; serve images as-is
    unoptimized: true,
  },
};

module.exports = nextConfig;
