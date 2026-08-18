const express = require("express");
require("dotenv").config();
const connectDB = require("./app/config/db");
const path = require("path")


connectDB();
const app = express();

app.use(express.json());


app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const routes = require("./app/routes");
app.use("/api",routes);

const port = 8000;
app.listen(port, () => {
  console.log(`server running on :  http://localhost:${port}`);
});
