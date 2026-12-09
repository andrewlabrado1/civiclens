// Docker entry point: connect and create missing Sequelize tables before serving.
// Does not drop or forcibly alter existing tables.
const sequelize = require("./src/config/database");
require("./src/models/associations");

async function start() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    console.log("CivicLens database ready; tables synchronized");
    require("./server");
  } catch (error) {
    console.error("CivicLens startup failed:", error);
    process.exit(1);
  }
}

start();
