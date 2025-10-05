// src/Reports.jsx
import React, { useState } from "react";
import { useReports } from "./ReportsContext";
import { FiEye, FiDownload, FiX } from "react-icons/fi";

export default function Reports() {
  const { reports } = useReports();
  const [selectedReport, setSelectedReport] = useState(null);

  const handleDownloadReport = (report) => {
    const blob = new Blob([report.content], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${report.title}.txt`;
    link.click();
  };

  return (
    <div className="page-container">
      <h2>📊 Reports</h2>
      {reports.length === 0 ? (
        <div className="card text-center">
          <p>No reports generated yet.</p>
          <p className="highlight">Start by creating your first report in the Workspace!</p>
        </div>
      ) : (
        <div className="reports-list">
          {reports.map((item) => (
            <div key={item.id} className="report-item">
              <div>
                <p className="report-title">{item.title}</p>
                <p className="report-time">{item.time}</p>
              </div>
              <div className="report-actions">
                <span title="View Report" onClick={() => setSelectedReport(item)}>
                  <FiEye style={{ cursor: "pointer" }} />
                </span>
                <span title="Download Report" onClick={() => handleDownloadReport(item)}>
                  <FiDownload style={{ cursor: "pointer" }} />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Report Modal */}
      {selectedReport && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="modal-close" onClick={() => setSelectedReport(null)}>
              <FiX size={20} />
            </button>
            <h2>{selectedReport.title}</h2>
            <div className="modal-body">
              <pre style={{ whiteSpace: "pre-wrap" }}>{selectedReport.content}</pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

