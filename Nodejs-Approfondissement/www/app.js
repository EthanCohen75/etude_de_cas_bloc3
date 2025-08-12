const { server, app } = require("../server");
const config = require("../config");
const mongoose = require("mongoose");

mongoose.connect(config.mongoUri);

const db = mongoose.connection;

db.on("error", (err) => {
  console.log(err);
});

db.on("open", () => {
  console.log("Database connected");
});

const articlesRouter = require("../api/articles/articles.router");
app.use("/api/articles", articlesRouter);

server.listen(config.port, () => {
  console.log("app running");
});

