const express = require("express");
const fs = require("fs");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");
const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

const DATA_FILE = "./data.json";

// --- LOGIN ADMIN ---
const ADMIN = { username: "admin", password: "12345" };

app.post("/api/login", (req, res) => {
  const { username, password } = req.body;
  if (username === ADMIN.username && password === ADMIN.password) {
    res.json({ success: true });
  } else {
    res.status(401).json({ success: false, message: "Login gagal!" });
  }
});

// --- AMBIL DATA ABSENSI ---
app.get("/api/absensi", (req, res) => {
  fs.readFile(DATA_FILE, "utf8", (err, data) => {
    if (err) return res.status(500).send("Gagal membaca data.");
    res.send(JSON.parse(data || "[]"));
  });
});

// --- SIMPAN ABSENSI ---
app.post("/api/absensi", (req, res) => {
  const newRecord = req.body;
  fs.readFile(DATA_FILE, "utf8", (err, data) => {
    let absensi = [];
    if (!err && data) absensi = JSON.parse(data);
    absensi.push(newRecord);
    fs.writeFile(DATA_FILE, JSON.stringify(absensi, null, 2), (err) => {
      if (err) return res.status(500).send("Gagal menyimpan data.");
      res.send({ message: "Absensi disimpan!" });
    });
  });
});

app.listen(PORT, () =>
  console.log(`✅ Server berjalan di http://localhost:${PORT}`)
);
