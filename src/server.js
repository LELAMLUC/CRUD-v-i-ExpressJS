import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";

import configViewEngine from "./config/viewEngine.js";
import initWebRoutes from "./route/web.js";
import connectDB from "./config/configdb.js";

dotenv.config();

const app = express();

// parse body
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// view engine + routes
configViewEngine(app);
initWebRoutes(app);

// test kết nối DB (log thành công/thất bại)
connectDB();

const port = process.env.PORT || 6969;
app.listen(port, () => {
  console.log("Backend Nodejs is running on the port : " + port);
});
