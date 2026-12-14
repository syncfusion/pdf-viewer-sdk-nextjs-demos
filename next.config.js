/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',
    basePath: '/nextjs',
    devIndicators: false,
    async redirects() {
        return [
            {
                source: '/',
                destination: '/tailwind3/pdfviewer/default',
                permanent: true,
            },
        ]
    },
    typescript: {
        ignoreBuildErrors: true,
    },
    webpack(config, { isServer, dev }) {
    if (!dev && !isServer) {
      // Disable JavaScript minification in production builds
      const TerserPlugin = require('terser-webpack-plugin');
      config.optimization.minimize = false;
      config.optimization.minimizer = [
        new TerserPlugin({
          terserOptions: {
            compress: false,
            mangle: false,
            format: {
              beautify: true,
            },
          },
        }),
      ];
    }
    return config;
  },
}

module.exports = nextConfig
