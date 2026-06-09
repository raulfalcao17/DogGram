const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function (app) {
  app.use(
    '/api', // Intercepta tudo que começa com /api
    createProxyMiddleware({
      target: 'https://origamid.dev',
      changeOrigin: true,
    })
  );
};