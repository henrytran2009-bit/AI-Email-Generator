import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

// Fix __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve ads.txt
app.get("/ads.txt", (req, res) => {
  res.type("text/plain");
  res.send("google.com, pub-9284100006131640, DIRECT, f08c47fec0942fa0");
});

// Serve robots.txt
app.get("/robots.txt", (req, res) => {
  res.type("text/plain");
  res.send(`User-agent: *
Disallow:

Sitemap: https://aiemailgenerator.net/sitemap.xml`);
});

// Serve sitemap.xml
app.get("/sitemap.xml", (req, res) => {
  res.type("application/xml");
  res.sendFile(path.join(__dirname, "public", "sitemap.xml"));
});

// Serve other static assets (React/Next.js build, etc.)
app.use(express.static("public"));

// Fallback route for SPA (single page app)
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});