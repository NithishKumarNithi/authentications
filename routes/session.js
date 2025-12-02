const router = require("express").Router();

const users = [
  { id: 1, username: "david", password: "hello123" },
  { id: 2, username: "john", password: "johnF145" },
];

router.get("/", (req, res) => {
  res.json({ message: "this is session page" });
});

router.post("/login", (req, res) => {
  const user = users.find((user) => user.username === req.body.username);

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  req.session.user = {
    id: user.id,
    username: user.username,
  };

  res.json({ message: "Login successful", user: req.session.user });
});

router.get("/profile", (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  res.json({ message: "Profile accessed", user: req.session.user });
});

router.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ message: "Logout failed" });
    }
    res.json({ message: "Logout successful" });
  });
});

module.exports = router;
