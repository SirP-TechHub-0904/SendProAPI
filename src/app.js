const {
  notFoundHandler,
  errorHandler,
} = require("./presentation/middlewares/errorMiddleware");

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const { apiReference } = require("@scalar/express-api-reference");

const routes = require("./presentation/routes");
const swaggerSpec = require("./config/swagger");

const app = express();

app.use(cors());

app.use(
  helmet({
    contentSecurityPolicy: false,
  }),
);

app.use(morgan("dev"));

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  }),
);
// demo
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>SendPro API Documentation (Version 1.0)</title>
      <style>
        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background: #f5f6fb;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          color: #222;
        }

        .card {
          background: white;
          width: 520px;
          padding: 40px;
          border-radius: 18px;
          box-shadow: 0 15px 40px rgba(0,0,0,0.08);
          text-align: center;
        }

        h1 {
          margin-bottom: 10px;
          color: #4f46e5;
        }

        p {
          color: #555;
          margin-bottom: 30px;
        }

        .btn {
          display: block;
          padding: 15px;
          margin: 14px 0;
          border-radius: 12px;
          text-decoration: none;
          font-weight: bold;
          transition: 0.2s;
        }

        .docs {
          background: #4f46e5;
          color: white;
        }

        .json {
          background: #111827;
          color: white;
        }

        .postman {
          background: #ff6c37;
          color: white;
        }

        .btn:hover {
          transform: translateY(-2px);
          opacity: 0.92;
        }

        small {
          display: block;
          margin-top: 25px;
          color: #888;
        }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>SendPro API</h1>
        <p>Choose how you want to open or import the API documentation.</p>

        <a class="btn docs" href="/docs/">
          Open API Docs in Browser
        </a>

        <a class="btn json" href="/openapi.json" target="_blank">
          View OpenAPI JSON
        </a>

        <a class="btn postman" href="https://www.postman.com/import" target="_blank">
          Import to Postman
        </a>

       <small>
  Postman Import URL:
  <span id="postman-url"></span>
</small>

<script>
  document.getElementById("postman-url").innerText =
    window.location.origin + "/openapi.json";
</script>
      </div>
    </body>
    </html>
  `);
});

app.use("/api", routes);

app.get("/openapi.json", (req, res) => {
  res.json(swaggerSpec);
});

app.use(
  "/docs",
  apiReference({
    theme: "purple",
    metaData: {
      title: "SendPro API Documentation",
    },
    spec: {
      url: "/openapi.json",
    },
  })
);

app.use(notFoundHandler);

app.use(errorHandler);

module.exports = app;
