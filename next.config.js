module.exports = {
  reactStrictMode: true,
  webpack: (config) => {
    // Custom webpack configuration can be added here
    return config;
  },
  env: {
    // Define environment variables here
    API_URL: process.env.API_URL || 'http://localhost:3000/api',
  },
};