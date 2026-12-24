import "dotenv/config";
import http from "http";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import { Server } from "socket.io";
import equipmentRoutes from "./routes/EquipmentRoute.js";
import authRoutes from "./routes/AuthRoute.js";
import { sessionMiddleware, requireLogin } from "./middleware/auth.js";

const app = express();
const corsOptions = {
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(sessionMiddleware);

// share the express session with socket.io so we know who's connecting
const server = http.createServer(app);
const io = new Server(server, { cors: corsOptions });
io.engine.use(sessionMiddleware);

io.use((socket, next) => {
  if (socket.request.session.loggedIn) return next();
  next(new Error("Please log in"));
});

io.on("connection", (socket) => {
  const sessionId = socket.request.sessionID;
  socket.join(sessionId);

  // don't let a socket outlive its session
  const timer = setTimeout(
    () => socket.disconnect(),
    socket.request.session.cookie.maxAge,
  );

  socket.on("disconnect", () => clearTimeout(timer));
});

app.set("io", io);

app.use("/api", authRoutes);
app.use("/api/equipment", requireLogin, equipmentRoutes);

app.use((error, req, res, next) => {
  console.error(error);

  const badRequest =
    error.name === "ValidationError" || error.name === "CastError";
  res.status(badRequest ? 400 : error.status || 500).json({
    message: error.message || "Internal Server Error",
  });
});

mongoose
  .connect(process.env.MONGO_URL || "mongodb://127.0.0.1:27017/eyeRov")
  .then(() => console.log("MongoDB connected"))
  .catch((error) => console.log("MongoDB connection failed:", error.message));

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
