const app = require("./app");
const env = require("./infrastructure/config/env");

app.listen(env.port, () => {
  console.log(`SendPro API running on port ${env.port}`);
});