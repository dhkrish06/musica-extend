import React, { useState } from "react";
import { uploadTrack, generateAITrack } from "../api/api";

export default function UploadPage() {
    const [file, setFile] = useState(null);
    const [status, setStatus] = useState("");

    // Upload original MP3
    const handleUpload = async () => {
        if (!file) return alert("Select mp3");
        const fd = new FormData();
        fd.append("mp3", file);

        const token = localStorage.getItem("token");
        const res = await uploadTrack(token, fd);
        alert(res.message || "Uploaded");

        window.location.href = "/mytracks";
    };

    // Generate AI track
    const handleGenerate = async () => {
        if (!file) return alert("Select mp3 first");

        const token = localStorage.getItem("token");
        setStatus("Generating... please wait");

        const fd = new FormData();
        fd.append("mp3", file);

        try {
            const res = await generateAITrack(token, fd);
            alert(res.message || "Generated");

            setStatus("");
        } catch (err) {
            console.error(err);
            setStatus("Failed, try again");
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Upload MP3</h2>

            <input 
                type="file"
                accept="audio/mp3"
                onChange={(e) => setFile(e.target.files[0])}
            />

            <br /><br />

            {/* Upload + Generate buttons */}
            <div style={{ marginTop: "20px" }}>
                <button onClick={handleUpload}>Upload Original MP3</button>

                <button 
                    onClick={handleGenerate}
                    style={{ marginLeft: "10px", background: "green", color: "white" }}
                >
                    {status || "Generate AI Track"}
                </button>
            </div>
        </div>
    );
}
