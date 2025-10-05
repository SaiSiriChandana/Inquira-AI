const API_URL = "http://127.0.0.1:8000";

export async function uploadPDF(file) {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${API_URL}/upload`, {
    method: "POST",
    body: formData,
  });
  return res.json();
}

export async function askQuestion(query) {
  const formData = new FormData();
  formData.append("query", query);

  const res = await fetch(`${API_URL}/ask`, {
    method: "POST",
    body: formData,
  });
  return res.json();
}

export async function generateReport() {
  const res = await fetch(`${API_URL}/report`, { method: "POST" });
  return res.json();
}
