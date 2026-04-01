const express = require("express"); 
const cors = require("cors");
const mainRouter = require("./Routes/mainRouter");
const app = express();
app.use(cors())
app.use(mainRouter);






module.exports = app;
