const express = require("express");
const cors = require("cors");
const { exec } = require("child_process");
const { log } = require("console");
const app = express();

app.use(cors());
app.use(express.json());

// Add a root route for health check
app.get("/", (req, res) => {
  res.send("YTV Downloader Backend is running!");
});

// Get available formats
app.post("/formats", (req, res) => {
  const { url } = req.body;
  console.log("URL received:", url);

  exec(`yt-dlp -J --no-warnings "${url}"`, { maxBuffer: 1024 * 1024 * 10 }, (err, stdout, stderr) => {
    if (err || !stdout) {
      console.error("yt-dlp error:", stderr || err);
      return res.status(500).json({
        error: "yt-dlp failed",
        details: stderr || err?.message,
      });
    }

    if (!stdout) {
      return res.status(500).json({ error: "Empty response from yt-dlp" });
    }

    let data;
    try {
      data = JSON.parse(stdout);
    } catch (parseError) {
      console.error("JSON parse error:", parseError);
      return res.status(500).json({ error: "Invalid JSON from yt-dlp" });
    }

    console.log(data);

    const formats =
      data.formats
        ?.filter((f) => f.ext && (f.vcodec !== "none" || f.acodec !== "none"))
        .map((f) => ({
          format_id: f.format_id,
          ext: f.ext,
          height: f.height,
          format_note: f.format_note,
          vcodec: f.vcodec,
          acodec: f.acodec,
        })) || [];

    console.log(formats);

    res.json({ formats });
  });
});

// Download selected format
app.post("/download", (req, res) => {
  const { url, format } = req.body;

  const command = `yt-dlp -f "${format}" "${url}"`;

  console.log("Starting download with command:", command);

  // Run in background to avoid blocking and timeout
  exec(command, (err, stdout, stderr) => {
    if (err) {
      console.error("Download error:", stderr || err);
    } else {
      console.log("Download finished successfully");
    }
  });

  res.send("Download started in the background");
});

const server = app.listen(3000, "0.0.0.0", () => console.log("Server running on http://localhost:3000"));

server.on('error', (e) => {
  if (e.code === 'EADDRINUSE') {
    console.error('Address in use, retrying...');
    setTimeout(() => {
      server.close();
      server.listen(3000, "0.0.0.0");
    }, 1000);
  } else {
    console.error(e);
  }
});
// =============================
// FUTURE UPGRADES YOU CAN ADD
// =============================
// - Show download progress (WebSocket)
// - Merge video + audio automatically
// - Inject download button directly into YouTube UI
// - Save download history in chrome.storage
// - Add queue system
