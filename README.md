# YTV Downloader

An advanced YouTube downloader Chrome extension with a Node.js backend for smart format detection and background downloading.

## Features

- **Smart Format Detection**: Automatically fetches all available video and audio formats from any YouTube video.
- **Background Downloading**: Downloads are processed on the server, ensuring the browser remains responsive.
- **Clear UI**: Categorized formats (Video+Audio, Video-only, Audio-only) for easy selection.
- **Secure**: Implements shell injection protection and robust error handling.

## Project Structure

- `/extension`: The Chrome extension files (Manifest V3).
- `/backend`: Node.js server using Express and `yt-dlp`.

## Prerequisites

1.  **Node.js**: Installed on your machine.
2.  **yt-dlp**: Must be installed and accessible in your system's PATH.
    ```bash
    # Example installation via pip
    pip install yt-dlp
    ```
3.  **FFmpeg** (Optional but Recommended): For merging high-quality video and audio formats.

## Getting Started

### 1. Setup the Backend

1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    pnpm install
    ```
3.  Start the server:
    ```bash
    node server.js
    ```
    The server will run on `http://localhost:3000`.

### 2. Install the Extension

1.  Open Chrome and navigate to `chrome://extensions/`.
2.  Enable **Developer mode** (toggle in the top right).
3.  Click **Load unpacked**.
4.  Select the `extension` folder from this project.

## How to Use

1.  Ensure the backend server is running.
2.  Open any YouTube video in your browser.
3.  Click the **YTV Downloader** extension icon.
4.  Click **Load Formats** to see available options.
5.  Select your preferred format and click **Download**.
6.  Check the `backend` folder for your downloaded file.

## Troubleshooting

- **"Nothing happening"**: Ensure the backend server is running and accessible at `http://localhost:3000`. You can check this by visiting `http://localhost:3000/` in your browser.
- **Empty Formats**: Ensure `yt-dlp` is updated to the latest version (`yt-dlp -U`).
- **Connection Error**: Check that the extension has permission to access `http://localhost:3000` in the `manifest.json`.
