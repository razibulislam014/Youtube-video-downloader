const statusDiv = document.getElementById("status");

async function getCurrentTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

document.getElementById("loadFormats").addEventListener("click", async () => {
  try {
    const tab = await getCurrentTab();
    const url = tab.url;

    if (!url || !url.includes("youtube.com/watch")) {
      statusDiv.innerText = "Please open a YouTube video";
      return;
    }

    statusDiv.innerText = "Fetching formats...";

    const res = await fetch("http://localhost:3000/formats", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });

    const data = await res.json();

    console.log("Backend response:", data); // 🔥 DEBUG

    if (!res.ok || !data.formats) {
      statusDiv.innerText = data.error || "Failed to load formats";
      return;
    }

    const select = document.getElementById("formats");
    select.innerHTML = "";

    data.formats.forEach((f) => {
      const opt = document.createElement("option");
      opt.value = f.format_id;
      
      let type = "";
      if (f.vcodec !== "none" && f.acodec !== "none") type = "[V+A]";
      else if (f.vcodec !== "none") type = "[Video]";
      else if (f.acodec !== "none") type = "[Audio]";

      opt.textContent = `${type} ${f.ext} - ${f.format_note || ""} ${f.height ? f.height + "p" : ""}`;
      select.appendChild(opt);
    });

    statusDiv.innerText = "Formats loaded";
  } catch (err) {
    console.error(err);
    statusDiv.innerText = "Error connecting to server";
  }
});

document.getElementById("downloadBtn").addEventListener("click", async () => {
  const tab = await getCurrentTab();
  const url = tab.url;
  const format = document.getElementById("formats").value;

  if (!url || !url.includes("youtube.com/watch")) {
    statusDiv.innerText = "Please open a YouTube video";
    return;
  }

  if (!format) {
    statusDiv.innerText = "Please select a format";
    return;
  }

  statusDiv.innerText = "Starting download...";

  await fetch("http://localhost:3000/download", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url, format }),
  });

  statusDiv.innerText = "Download started (check server)";
});
