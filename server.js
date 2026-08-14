const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/api/status", (req, res) => {
  res.json({
    success: true,
    message: "GPS Freelancing JOBS server is running!"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`GPS Freelancing JOBS running on port ${PORT}`);
});
