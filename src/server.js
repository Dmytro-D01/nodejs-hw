const express = require("express");
const cors = require("cors");
const pinoHttp = require("pino-http");

require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(pinoHttp());

// ===== Маршрути =====

// GET /notes — повернути всі нотатки
app.get("/notes", (req, res) => {
  res.status(200).json({ message: "Retrieved all notes" });
});

// GET /notes/:noteId — повернути нотатку за ID
app.get("/notes/:noteId", (req, res) => {
  const { noteId } = req.params;
  res.status(200).json({ message: `Retrieved note with ID: ${noteId}` });
});

// GET /test-error — симуляція помилки сервера
app.get("/test-error", () => {
  throw new Error("Simulated server error");
});

// ===== Middleware для обробки 404 =====
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// ===== Middleware для обробки 500 =====
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: err.message });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
