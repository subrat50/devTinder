const express = require("express");
const router = require("./route/route");
const authRouter = require("./route/authRouter");
const requestRouter = require("./route/requestRoute");
const profileRouter = require("./route/Profile");
// const { default: mongoose } = require("mongoose");
const connectdb = require("./config/database");
const cookieParser = require('cookie-parser');
const userRoute = require("./route/user");
const app = express();
app.use(express.json())
app.use(cookieParser());   
connectdb()
  .then(() => {
    console.log("mongodb is connected");
    app.listen(3000, () => {
      console.log("server running in the port 3000");
    });
  })
  .catch((err) => console.log(err));
app.use("/", router);
app.use("/",authRouter)
app.use("/",requestRouter)
app.use("/",profileRouter)
app.use("/",userRoute)

