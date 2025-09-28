import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";

// Fix __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors()); // Allow frontend requests
app.use(express.json());

const PORT = process.env.PORT || 3001;

// === API: Get KYC Data ===
app.get("/kyc", (req, res) => {
  const filePath = path.join(__dirname, "data", "kyc.json");

  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      console.error("Error reading kyc.json:", err);
      return res.status(500).json({ error: "Failed to read KYC file" });
    }
    try {
      const jsonData = JSON.parse(data);
      res.json(jsonData);
    } catch (parseErr) {
      console.error("Error parsing JSON:", parseErr);
      res.status(500).json({ error: "Invalid JSON format" });
    }
  });
});

// Test route
app.get("/", (req, res) => {
  res.send("Backend running! KYC API available at /kyc");
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
