const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  app.use(
    '/json',
    createProxyMiddleware({
      target: 'https://dogsapi.origamid.dev',
      changeOrigin: true,
    })
  );
};