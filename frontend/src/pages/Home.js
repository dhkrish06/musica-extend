// frontend/src/pages/Home.js
import React, { useState, useEffect } from "react";
import { uploadTrack, generateAITrack, getMyTracks } from "../api/api";

export default function Home() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");
  const [originalURL, setOriginalURL] = useState(""); // stays empty on login
  const [generatedURL, setGeneratedURL] = useState(""); // stays empty on login
  const [tracks, setTracks] = useState([]);

  // On mount, require login and fetch only the MyTracks list (no preview autopopulate)
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      // force login
      window.location.href = "/login";
      return;
    }
    (async () => {
      const t = await getMyTracks(token);
      setTracks(Array.isArray(t) ? t : []);
      // DO NOT set originalURL/generatedURL here — keep preview blank on login
    })();
  }, []);

  // Auto-upload after file selection (per your preference)
  const handleFileChange = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setFile(f);

    // immediately upload
    const token = localStorage.getItem("token");
    setStatus("Uploading original...");
    const fd = new FormData();
    fd.append("mp3", f);
    try {
      const res = await uploadTrack(token, fd);
      if (res.audioURL) {
        setOriginalURL(res.audioURL);
        // refresh list (but don't auto-show previous items)
        const t = await getMyTracks(token);
        setTracks(Array.isArray(t) ? t : []);
        setStatus("Uploaded");
      } else {
        setStatus("Upload failed");
      }
    } catch (err) {
      console.error(err);
      setStatus("Upload error");
    }
  };

  // Generate from the most recent uploaded track (same ID logic)
  const handleGenerate = async () => {
    if (!file && !originalURL) return alert("Please choose or upload an mp3 first.");
    const token = localStorage.getItem("token");

    // Choose most recent uploaded track (tracks sorted by server - newest first)
    const t = tracks && tracks.length ? tracks[0] : null;
    if (!t) {
      alert("No uploaded track found. Please upload first.");
      return;
    }

    // CLEAR previous generated preview immediately (per requirement)
    setGeneratedURL("");
    setStatus("Generating...");

    try {
      const res = await generateAITrack(token, t._id);
      if (res.generatedURL) {
        setGeneratedURL(res.generatedURL);
        setStatus("Generated");
        // refresh tracks list
        const newList = await getMyTracks(token);
        setTracks(Array.isArray(newList) ? newList : []);
      } else {
        setStatus("Generation failed");
      }
    } catch (err) {
      console.error(err);
      setStatus("Generation error");
    }
  };

  // Generate next — same behavior: clear previous generated preview immediately
  const handleGenerateNext = async () => {
    setGeneratedURL("");
    await handleGenerate();
  };

  return (
    <div className="container">
      <h1 className="title">Welcome to MusicaExtend</h1>

      <div className="uploader">
        <label className="fileLabel">
          Choose an MP3 file to upload
          <input
            id="fileInput"
            type="file"
            accept="audio/mp3"
            onChange={handleFileChange}
            style={{ display: "block", marginTop: 8 }}
          />
        </label>

        <div className="buttons">
          {/* No Upload button — file is auto-uploaded */}
          <button className="btn primary" onClick={handleGenerate}>
            {status === "Generating..." ? "Generating..." : "Generate AI Track"}
          </button>
        </div>

        <div className="status">{status}</div>

        <div className="previews">
          {originalURL && (
            <div className="previewCard">
              <h3>Original</h3>
              <audio controls src={originalURL} />
            </div>
          )}

          {generatedURL && (
            <div className="previewCard generatedPreview">
              <h3>Generated</h3>
              <audio controls src={generatedURL} />
            </div>
          )}
        </div>

        {/* Generate next button placed outside Generated box as requested */}
        {generatedURL && (
          <div style={{ marginTop: 12 }}>
            <button className="btn secondary" onClick={handleGenerateNext}>
              Generate Next
            </button>
          </div>
        )}
      </div>

      <div className="myTracks">
        <h2>My Tracks</h2>
        {tracks.length === 0 && <p>No tracks yet.</p>}
        {tracks.map((t) => (
          <div key={t._id} className="trackRow">
            <div>{new Date(t.createdAt).toLocaleString()}</div>
            <div>
              <a href={t.originalURL} target="_blank" rel="noreferrer">Original</a>
              {" "}
              {t.generatedURL ? <a href={t.generatedURL} target="_blank" rel="noreferrer">Generated</a> : "(not generated)"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
