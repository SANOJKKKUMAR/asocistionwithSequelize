const express = require("express");
const sequelize = require("./config/db");
const route = require("./routes/routescreate");
const route1 = require("./routes/routePost");
const app = express();
app.use(express.json());

app.use("/user",route);
app.use("/post",route1);

sequelize.sync({ force: true})
  .then(() => console.log("Database connected and synced"))
  .catch(err => console.log("DB error:", err));

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
