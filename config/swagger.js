const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");
const path = require("path");

const options = {
  swaggerDefinition: {
    openapi: "3.0.0",
    info: {
      title: "My Express API Docs",
      version: "1.0.0",
      description: "Node.js Express API 명세서 (JWT 인증 지원)",
    },
    servers: [
      {
        url: "http://localhost:8080",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description:
            "로그인 후 받은 JWT 토큰을 입력하세요. (Bearer 제외, 토큰값만 입력)",
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: [
    path.join(process.cwd(), "routes/*.js"),
    path.join(process.cwd(), "routes/**/*.js"),
  ],
};

const specs = swaggerJsdoc(options);

module.exports = { swaggerUi, specs };
