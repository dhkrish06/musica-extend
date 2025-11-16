const API = "http://localhost:5000/api";

// Signup
export const signup = (data) =>
  fetch(API + "/auth/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).then((r) => r.json());

// Login
export const login = (data) =>
  fetch(API + "/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).then((r) => r.json());

// Upload original MP3
export const uploadTrack = (token, formData) =>
  fetch(API + "/tracks/upload", {
    method: "POST",
    headers: { Authorization: "Bearer " + token },
    body: formData,
  }).then((r) => r.json());

// Fetch user's tracks
export const getMyTracks = (token) =>
  fetch(API + "/tracks/mytracks", {
    method: "GET",
    headers: { Authorization: "Bearer " + token },
  }).then((r) => r.json());

// Generate AI-extended track
export const generateAITrack = (token, trackId) =>
  fetch(API + "/tracks/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
    body: JSON.stringify({ trackId }),
  }).then((r) => r.json());
