const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("AI Google Meet Bot Backend is Running 🚀");
});

app.get("/api/meeting", (req, res) => {
  res.json({
    meetingId: "GMEET-2026-001",
    host: "Asifa",
    participants: 4,
    status: "Connected",
    recording: "Recording",
    transcript: "Meeting transcript generated successfully.",
    summary: "Meeting completed successfully."
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});