const express = require("express");
const cors = require("cors");
const app = express();
const dotenv = require("dotenv");
dotenv.config();
const connectDB = require("./config/db");
const authRoute = require("./routers/authRoute");
const postRoute = require("./routers/postRoute")
const commentRoute = require("./routers/commentRoute")
connectDB();

app.use(express.json());
const PORT = process.env.PORT || 8080;
app.use(cors());

app.use("/", authRoute);
app.use("/", postRoute);
app.use("/", commentRoute);

app.listen(PORT, "0.0.0.0", () => {
  console.log("Server running");
});

