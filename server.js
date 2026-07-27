require("dotenv").config();

const env = require("./src/config/env");
const app = require("./src/app");

app.listen(env.port, () => {
  console.log(`SmartMart API running in ${env.nodeEnv} mode on port ${env.port}`);
});
