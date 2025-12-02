const routes = require("express").Router();
const jwt = require("jsonwebtoken");

const JWT_SECRET = "your-jwt-secret-key";

const users = [
  { id: 1, username: "david", password: "hello123", role: "user" },
  { id: 2, username: "john", password: "johnF145", role: "admin" },
];

const authenticateJWT = (req, res, next) => {
  const authHeader = req.headers.authorization;
  console.log("authHeader : ", authHeader);

  if (!authHeader) {
    return res.status(401).json({ message: "Authorization header missing" });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Token missing" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    console.log("decode : ", decoded);

    req.user = decoded;

    next();
  } catch (error) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};

routes.get("/", (req, res) => {
  res.json({ message: "this is jwt page" });
});

routes.post("/login", (req, res) => {
  const user = users.find((user) => user.username === req.body.username);

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  let payload = {
    id: user.id,
    username: user.username,
    role: user.role,
  };

  // Sign token
  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "1h" });

  res.json({ message: "Login successful", token });
});

routes.get("/profile", authenticateJWT, (req, res) => {
  res.json({ message: "Profile accessed", user: req.user });
});

module.exports = routes;
