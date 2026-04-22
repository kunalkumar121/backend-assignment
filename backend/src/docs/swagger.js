const swaggerJSDoc = require('swagger-jsdoc')

function buildSwaggerSpec({ baseUrl }) {
  const options = {
    definition: {
      openapi: '3.0.0',
      info: {
        title: 'Tasks Assignment API',
        version: '1.0.0',
      },
      servers: [{ url: baseUrl }],
      components: {
        securitySchemes: {
          bearerAuth: {
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'JWT',
          },
        },
      },
      security: [{ bearerAuth: [] }],
    },
    apis: [
      './src/routes/*.js',
      './src/models/*.js',
    ],
  }

  return swaggerJSDoc(options)
}

module.exports = { buildSwaggerSpec }
