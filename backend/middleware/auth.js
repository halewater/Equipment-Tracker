import session from "express-session";
import MongoStore from "connect-mongo";

export const sessionMiddleware = session({
  secret: process.env.SESSION_SECRET || "equipment-tracker-secret",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 8 * 60 * 60 * 1000, // 8 hours
  },
});

export function requireLogin(req, res, next) {
  if (req.session.loggedIn) return next();

  res.status(401).json({ message: "Please log in" });
}
