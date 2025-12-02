const express = require("express");
const session = require("express-session");
const bodyParser = require("body-parser");
const sessionRoutes = require("./routes/session");
const jwtRoutes = require("./routes/jwt");
const app = express();
const PORT = 8000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(
  session({
    secret: "your-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60 * 1000,
    }, // 24 hours
  })
);
app.use("/sess", sessionRoutes);
app.use("/jwt", jwtRoutes);

app.listen(PORT, (req, res) => {
  console.log(`app is listening on port ${PORT}`);
});
