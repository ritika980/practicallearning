const swaggerJSDoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "NGSkillForge API",
      version: "1.0.0",
      description: "Learning Platform Backend API Documentation",
    },
    servers: [
      {
        url: "http://localhost:5000",
      },
    ],
  },

  apis: [
    "./routes/auth.routes.js",
    "./routes/course.routes.js",
    "./routes/user.routes.js",
    "./routes/assignment.routes.js",
  ],
};

module.exports = swaggerJSDoc(options);