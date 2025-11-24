import React, { useState} from "react";
import bgImg from "./assets/USCpic.png"; 
import "./styles.css"; 

function newMetric(id) {
  return { id, name: `Metric ${id}`, counts: { A: 0, B: 0, C: 0, D: 0, F: 0 } };
}

export default function AccreditationAssessmentForm() {
  const [courseNumber, setCourseNumber] = useState("");
  const [studentsCS, setStudentsCS] = useState(0);
  const [studentsCE, setStudentsCE] = useState(0);
  const [files, setFiles] = useState([]);
  const [metrics, setMetrics] = useState([newMetric(1)]);
  const [nextId, setNextId] = useState(2);
 

  

  function handleFileChange(e) {
    setFiles(Array.from(e.target.files));
  }

  function addMetric() {
    setMetrics((m) => [...m, newMetric(nextId)]);
    setNextId((n) => n + 1);
  }

  function removeMetric(id) {
    setMetrics((m) => m.filter((x) => x.id !== id));
  }

  function updateMetricName(id, val) {
    setMetrics((m) => m.map((x) => (x.id === id ? { ...x, name: val } : x)));
  }

  function updateMetricCount(id, grade, val) {
    const n = Math.max(0, Number(val || 0));
    setMetrics((m) => m.map((x) => (x.id === id ? { ...x, counts: { ...x.counts, [grade]: n } } : x)));
  }

  function saveDraft() {
    alert("Draft saved");
  }

  function totalForMetric(metric) {
    return Object.values(metric.counts).reduce((s, v) => s + Number(v || 0), 0);
  }

  const aggregated = { A: 0, B: 0, C: 0, D: 0, F: 0 };
  metrics.forEach((m) => {
    Object.keys(aggregated).forEach((k) => (aggregated[k] += Number(m.counts[k] || 0)));
  });
  const totalReported = Object.values(aggregated).reduce((s, v) => s + v, 0);

  function handleSubmit(e) {
    e.preventDefault(); 
    alert("Form submitted!");
    console.log({
      courseNumber,
      studentsCS,
      studentsCE,
      metrics,
      files
    });
  }
  

  
  const pageStyle = {
    backgroundImage: `url(${bgImg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    minHeight: "100vh",
  };

  return (
    <div className="page-container" style={pageStyle}>
      <header className="topbar">
        <div className="brand">
          
          <img src="/images/USClogo.png" alt="USCH Logo" className="logo-img" />
          
        </div>
        
        <img src="/images/profile-icon.jpeg" alt="User Icon" className="avatar-img" />
      </header>

      <main className="form-wrap">
        <h1>Accreditation Assessment Tracker</h1>
        <form onSubmit={handleSubmit} className="card">
          <div className="card-header">
            <h2>Accreditation Assessment Form</h2>
            <p>Submit course metrics for ABET reporting</p>
          </div>

          <div className="card-body">
            <label className="label">Course Number</label>
            <input
              className="input"
              placeholder="e.g., CSC 424"
              value={courseNumber}
              onChange={(e) => setCourseNumber(e.target.value)}
            />

            <div className="row two-cols">
              <div>
                <label className="label">Students - Computer Science</label>
                <input
                  type="number"
                  min="0"
                  className="input"
                  value={studentsCS}
                  onChange={(e) => setStudentsCS(Math.max(0, Number(e.target.value)))}
                />
              </div>
              <div>
                <label className="label">Students - Computer Engineering</label>
                <input
                  type="number"
                  min="0"
                  className="input"
                  value={studentsCE}
                  onChange={(e) => setStudentsCE(Math.max(0, Number(e.target.value)))}
                />
              </div>
            </div>

            <label className="label">Upload Documents</label>
            <div className="file-row">
              <input type="file" multiple onChange={handleFileChange} />
              <div className="file-list">{files.length ? files.map((f) => f.name).join(", ") : "No files selected"}</div>
            </div>

            <div className="metrics-header">
              <h3>Student Metrics</h3>
              <button type="button" onClick={addMetric} className="btn small">+ Add Metric</button>
            </div>

            <div className="metrics-list">
              {metrics.map((metric) => (
                <div key={metric.id} className="metric-card">
                  <div className="metric-top">
                    <input
                      value={metric.name}
                      onChange={(e) => updateMetricName(metric.id, e.target.value)}
                      className="metric-name"
                    />
                    <button type="button" className="btn link" onClick={() => removeMetric(metric.id)}>Remove</button>
                  </div>

                  <div className="grades-grid">
                    {["A","B","C","D","F"].map((g) => (
                      <div key={g} className="grade-col">
                        <label className="label small">{g}</label>
                        <input
                          type="number"
                          min="0"
                          value={metric.counts[g]}
                          onChange={(e) => updateMetricCount(metric.id, g, e.target.value)}
                          className="input small"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="metric-total">Total: {totalForMetric(metric)}</div>
                </div>
              ))}
            </div>

            <div className="summary">
              <div>
                <strong>Aggregated distribution:</strong>
                <div className="dist">
                  {["A","B","C","D","F"].map((g) => (
                    <div key={g} className="dist-item">
                      <div className="dist-count">{aggregated[g]}</div>
                      <div className="dist-label">{g}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="summary-row">Total reported across metrics: <strong>{totalReported}</strong></div>
                <div className="summary-row">Students per major total: <strong>{Number(studentsCS)+Number(studentsCE)}</strong></div>
              </div>
            </div>

            <div className="form-actions">
              <button type="button" onClick={saveDraft} className="btn">Save as Draft</button>
              <button type="submit"  className="btn primary">Submit Assessment</button>
            </div>
          </div>
        </form>

        <footer className="footer">USCH — Accreditation Office</footer>
      </main>
    </div>
  );
}
