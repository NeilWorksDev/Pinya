/** @type {import('next').NextConfig} */
const nextConfig = {
    webpack: (config, { isServer }) => {
      if (!isServer) {
        // Provide fallbacks for node modules that may be required by dependencies
        config.resolve.fallback = {
          fs: false,
          path: false,
          // Add any other Node modules here if necessary
        };
      }
  
      return config;
    },
  };
  
  // Export using ES Module syntax
  export default nextConfig;