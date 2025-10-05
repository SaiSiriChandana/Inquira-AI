// src/Workspace.jsx
import "./App.css";
import { useState, useCallback } from "react";
import { FiEye, FiDownload, FiUpload, FiX } from "react-icons/fi";
import { useReports } from "./ReportsContext"; // <- Import the context

const BACKEND_URL = "http://localhost:8000"; // FastAPI backend

// --- Top Stats ---
function TopStats({ value, label, highlight }) {
  return (
    <div className="top-stat-card">
      <p className="top-stat-label">{label}</p>
      <h2 className={highlight ? "top-stat-value highlight" : "top-stat-value"}>
        {value}
      </h2>
    </div>
  );
}

// --- Modal ---
function Modal({ report, onClose }) {
  if (!report) return null;
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}><FiX size={20} /></button>
        <h2>{report.title}</h2>
        <div className="modal-body">
          <pre style={{ whiteSpace: "pre-wrap" }}>{report.content}</pre>
        </div>
      </div>
    </div>
  );
}

// --- Workspace (Main Dashboard) ---
export default function Workspace() {
  const [query, setQuery] = useState("");
  const [uploadedFile, setUploadedFile] = useState(null);
  const [reportsGenerated, setReportsGenerated] = useState(0);
  const [documentsUploaded, setDocumentsUploaded] = useState(0);
  const [credits, setCredits] = useState(100);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("Ready to process query.");
  const [selectedReport, setSelectedReport] = useState(null);

  const { reports, setReports } = useReports(); // <- Use global reports context

  // --- File upload ---
  const handleFileUpload = useCallback(async (file) => {
    if (!file) return;
    setLoading(true);
    setStatusMessage(`Uploading ${file.name}...`);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(`${BACKEND_URL}/upload`, { method: "POST", body: formData });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "Upload failed");

      setUploadedFile(file);
      setDocumentsUploaded((prev) => prev + 1);
      setStatusMessage(data.message);
    } catch (error) {
      console.error("Upload Error:", error);
      setStatusMessage(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }, []);

  // --- Generate report ---
  const handleGenerateReport = useCallback(async () => {
    if (credits < 1) {
      alert("You need more credits!");
      return;
    }
    if (!uploadedFile) {
      alert("Please upload a document first.");
      return;
    }
    if (query.trim() === "") {
      alert("Please enter a query.");
      return;
    }

    setLoading(true);
    setStatusMessage("Generating report...");
    setCredits((prev) => prev - 1);

    try {
      const formData = new URLSearchParams();
      formData.append("query", query);

      const response = await fetch(`${BACKEND_URL}/ask`, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formData.toString(),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "Failed to generate report");

      const newReport = {
        id: Date.now(),
        title: query,
        time: "Just now",
        content: data.answer,
      };

      setReports((prev) => [newReport, ...prev]); // <- Update global context
      setReportsGenerated((prev) => prev + 1);
      setQuery("");
      setStatusMessage("Report generated successfully!");
    } catch (error) {
      setCredits((prev) => prev + 1);
      setStatusMessage(`Error: ${error.message}. Credit refunded.`);
    } finally {
      setLoading(false);
    }
  }, [credits, query, uploadedFile, setReports]);

  // --- Handlers ---
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const files = e.dataTransfer.files;
    if (files.length) handleFileUpload(files[0]);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    handleFileUpload(file);
  };

  const handleDownloadReport = (report) => {
    const blob = new Blob([report.content], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${report.title}.txt`;
    link.click();
  };

  return (
    <div>
      <h2>Workspace</h2>

      {/* Top Stats */}
      <div className="top-stats-container">
        <TopStats label="Credits Left" value={credits} highlight />
        <TopStats label="Reports Generated" value={reportsGenerated} />
        <TopStats label="Documents Uploaded" value={documentsUploaded} />
      </div>
      <p className="status-bar">{statusMessage}</p>

      {/* Layout */}
      <div className="main-layout">
        {/* Left */}
        <div className="report-composer">
          <div className="card full-height-card">
            <h3>Smart Research Query</h3>
            <textarea
              placeholder="Ask your research question here..."
              className="query-textarea"
              rows="4"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              disabled={loading}
            />

            {/* Upload Box */}
            <div
              className="upload-box"
              onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); }}
              onDrop={handleDrop}
              onClick={() => document.getElementById("file-input").click()}
            >
              <FiUpload size={22} style={{ marginBottom: "0.5rem", opacity: 0.8 }} />
              <p>{uploadedFile ? `File: ${uploadedFile.name} (Ready)` : "Drop or click to upload"}</p>

              {uploadedFile && (
                <FiX
                  size={18}
                  style={{ cursor: "pointer", color: "red" }}
                  title="Remove file"
                  onClick={(e) => {
                    e.stopPropagation();
                    setUploadedFile(null);
                    setStatusMessage("File removed. Upload new doc.");
                  }}
                />
              )}

              <input
                type="file"
                id="file-input"
                onChange={handleFileChange}
                accept=".pdf"
                style={{ display: "none" }}
                disabled={loading}
              />
            </div>

            <button
              className="primary-btn"
              onClick={handleGenerateReport}
              disabled={loading || credits < 1 || !uploadedFile}
            >
              {loading ? "Processing..." : "Generate Structured Report (1 Credit)"}
            </button>
          </div>
        </div>

        {/* Right */}
        <div className="insights-history">
          <div className="card">
            <h3>Reports History</h3>
            {reports.length === 0 ? (
              <p>No reports generated yet.</p>
            ) : (
              reports.map((item) => (
                <div key={item.id} className="report-item">
                  <div>
                    <p className="report-title">{item.title}</p>
                    <p className="report-time">{item.time}</p>
                  </div>
                  <div className="report-actions">
                    <span title="View Report" onClick={() => setSelectedReport(item)}><FiEye /></span>
                    <span title="Download Report" onClick={() => handleDownloadReport(item)}><FiDownload /></span>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="card text-center">
            <p>Free Tier: <b>{credits}</b> credits | <span className="highlight">Upgrade Plan</span></p>
            <p>Powered by <b>Advanced AI</b></p>
          </div>
        </div>
      </div>

      {/* Modal */}
      <Modal report={selectedReport} onClose={() => setSelectedReport(null)} />
    </div>
  );
}

