import express from "express";

const router = express.Router();
const USERNAME = process.env.APP_USERNAME || "admin";
const PASSWORD = process.env.APP_PASSWORD || "password";

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username !== USERNAME || password !== PASSWORD) {
    return res.status(401).json({ message: "Wrong username or password" });
  }

  req.session.loggedIn = true;
  res.json({ loggedIn: true });
});

router.get("/me", (req, res) => {
  res.json({ loggedIn: Boolean(req.session.loggedIn) });
});

router.post("/logout", (req, res, next) => {
  const sessionId = req.sessionID;

  req.session.destroy((error) => {
    if (error) return next(error);

    // Disconnect sockets that were using this session.
    req.app.get("io").in(sessionId).disconnectSockets();
    res.clearCookie("connect.sid");
    res.json({ loggedIn: false });
  });
});

export default router;
