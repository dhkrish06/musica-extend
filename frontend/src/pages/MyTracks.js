// frontend/src/pages/MyTracks.js
import React, { useEffect, useState } from "react";
import { getMyTracks } from "../api/api";

export default function MyTracks() {
  const [tracks, setTracks] = useState([]);

  const load = async () => {
    const token = localStorage.getItem("token");
    const res = await getMyTracks(token);
    setTracks(res);
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="container">
      <h2 className="title">My Tracks</h2>
      {tracks.length === 0 && <p>No tracks yet.</p>}
      {tracks.map((t) => (
        <div key={t._id} className="trackCard">
          <div className="trackCardHeader">
            <div>{new Date(t.createdAt).toLocaleString()}</div>
            <div className="statusSmall">Status: {t.status}</div>
          </div>

          <div className="trackCardBody">
            <div>
              <strong>Original:</strong>{" "}
              <a href={t.originalURL} target="_blank" rel="noreferrer">{t.originalFile}</a>
            </div>
            <div style={{ marginTop: 6 }}>
              <strong>Generated:</strong>{" "}
              {t.generatedURL ? (
                <a href={t.generatedURL} target="_blank" rel="noreferrer">{t.generatedFile}</a>
              ) : (
                <span style={{ color: "#94a3b8" }}>(not generated)</span>
              )}
            </div>

            {t.generatedURL && (
              <div style={{ marginTop: 10 }}>
                <audio controls src={t.generatedURL} />
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
