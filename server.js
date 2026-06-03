const express = require("express");
const app = express();
const db = require("./db");
require("dotenv").config();
const passport = require("./auth");

const bodyParser = require("body-parser");
app.use(bodyParser.json());

// Middleware function
const logRequest = (req, res, next) => {
  console.log(
    `[${new Date().toLocaleString()}] Request made to: ${req.originalUrl}`,
  );
  next(); //move to the next phase
};

app.use(logRequest);

app.use(passport.initialize());
const localAuthMiddleware = passport.authenticate("local", { session: false });

app.get("/", function (req, res) {
  res.send("Welcome to our Hotel");
});

//import the routes files
const personRoutes = require("./routes/personRoutes");
const menuItemRoutes = require("./routes/menuRoutes");

//use the routers
app.use("/person", localAuthMiddleware, personRoutes);
app.use("/menu", menuItemRoutes);

const PORT = process.env.PORT || 3000;
app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
