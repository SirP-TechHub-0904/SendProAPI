const swaggerJsdoc = require("swagger-jsdoc");
const env = require("../infrastructure/config/env");

const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "SendPro API",
      version: "1.0.0",
      description: "SendPro Rider Recruitment API",
    },
    servers: [
      {
        url: env.appUrl,
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
  },
  apis: ["./src/presentation/routes/**/*.js"],
});

module.exports = swaggerSpec;