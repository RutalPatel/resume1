/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
      { protocol: 'https', hostname: 'avatars.githubusercontent.com' },
    ],
  },
  // Fix for html2canvas/jsPDF SSR issues
  webpack: (config) => {
    config.resolve.fallback = { fs: false, path: false };
    return config;
  },
};
export default nextConfig;
