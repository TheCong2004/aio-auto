// open-next.config.mjs
export default {
  buildCommand: "npm run build",
  output: "cloudflare",
  minify: true,
  experimental: {
    disableDynamoDB: true,
    disableIncrementalCache: true,
    disableTagCache: true,
  },
};
