const API_BASE = import.meta.env.VITE_API_BASE || "https://contract-backend-production-abf2.up.railway.app";

export async function uploadFile(file) {
  const formData = new FormData();
  formData.append("file", file);
  const res = await fetch(`${API_BASE}/upload`, { method: "POST", body: formData });
  if (!res.ok) throw new Error("Upload failed");
  return await res.json();
}

// Try to parse using POST { file } if provided; otherwise fallback to GET /parse
export async function parseContract(fileRef) {
  if (fileRef) {
    const res = await fetch(`${API_BASE}/parse`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ file: fileRef }),
    });
    if (!res.ok) throw new Error("Parse failed");
    return await res.json();
  } else {
    const res = await fetch(`${API_BASE}/parse`);
    if (!res.ok) throw new Error("Parse failed");
    return await res.json();
  }
}
