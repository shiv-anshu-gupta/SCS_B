const express = require("express");
const app = express();
const userRoute = require("./routes/user");
const inquiryRoute = require("./routes/inquiry");
const dotenv = require("dotenv");
const cors = require("cors");
dotenv.config();
const connectDB = require("./connect");
connectDB();
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["POST"],
  })
);
app.use("/user", userRoute);
app.use("/inquiry", inquiryRoute);
app.listen(5000, () => {
  console.log(`the backend is running on port 5000`);
});
