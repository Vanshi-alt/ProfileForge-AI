const app = require("./src/app");
const dotenv = require("dotenv");
dotenv.config();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`
  -----------------------------------------
  🚀 Server Running: http://localhost:${PORT}
  🛠  Mode: MVC Architecture
  👤 Dev: Vanshika Sharma
  -----------------------------------------
  `);
});