import React, { useState, useEffect } from 'react';
import { mockStorage } from '../utils/storage';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

function Reports() {
  const user = JSON.parse(sessionStorage.getItem('currentUser') || 'null');
  const [reports, setReports] = useState([]);
  const [showGenerateForm, setShowGenerateForm] = useState(false);
  const [formData, setFormData] = useState({
    reportType: 'weekly',
    startDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = () => {
    const storedReports = JSON.parse(localStorage.getItem('reports') || '[]');
    const userReports = storedReports.filter(r => r.userId === user.id);
    setReports(userReports);
  };

  const handleGenerateReport = async (e) => {
    e.preventDefault();
    
    const stats = mockStorage.getStats(user.id);
    const allData = mockStorage.getUserHealthData(user.id);
    const alerts = mockStorage.getAlerts(user.id);

    const report = {
      id: 'report-' + Date.now(),
      userId: user.id,
      type: formData.reportType,
      startDate: formData.startDate,
      endDate: formData.endDate,
      generatedAt: new Date().toISOString(),
      stats: stats,
      totalRecords: allData.length,
      alertsCount: alerts.length,
      summary: generateSummary(stats, allData, alerts)
    };

    const storedReports = JSON.parse(localStorage.getItem('reports') || '[]');
    storedReports.push(report);
    localStorage.setItem('reports', JSON.stringify(storedReports));

    setReports([report, ...reports]);
    setShowGenerateForm(false);
    alert('Report generated successfully!');
  };

  const generateSummary = (stats, data, alerts) => {
    let summary = '';
    if (stats.avgHeartRate < 60 || stats.avgHeartRate > 100) {
      summary += 'Abnormal heart rate detected. ';
    }
    if (stats.avgTemperature > 37.5) {
      summary += 'Higher than normal temperature. ';
    }
    if (stats.avgAqi > 100) {
      summary += 'Air quality is poor. ';
    }
    if (alerts.length > 5) {
      summary += 'Multiple health alerts recorded. ';
    }
    if (summary === '') {
      summary = 'Health metrics are within normal range.';
    }
    return summary;
  };

  const handleDownloadPDF = async (report) => {
    const element = document.getElementById(`report-${report.id}`);
    const canvas = await html2canvas(element);
    const image = canvas.toDataURL('image/png');
    const pdf = new jsPDF();
    pdf.addImage(image, 'PNG', 10, 10, 190, 277);
    pdf.save(`Health-Report-${report.id}.pdf`);
  };

  const handleDeleteReport = (reportId) => {
    const storedReports = JSON.parse(localStorage.getItem('reports') || '[]');
    const updated = storedReports.filter(r => r.id !== reportId);
    localStorage.setItem('reports', JSON.stringify(updated));
    setReports(reports.filter(r => r.id !== reportId));
  };

  return (
    <div className="min-vh-100 bg-dark p-4" style={{backgroundImage: 'linear-gradient(135deg, #0a1929 0%, #1a2332 100%)'}}>
      <div className="container-fluid">
        <h1 className="display-4 fw-bold mb-4 text-light">Health Reports</h1>

        {/* Generate Report Button */}
        <div className="mb-4">
          {!showGenerateForm ? (
            <button
              onClick={() => setShowGenerateForm(true)}
              className="btn btn-primary"
            >
              Generate New Report
            </button>
          ) : (
            <div className="card bg-secondary border-info">
              <div className="card-body">
                <h2 className="card-title h4 text-light mb-4">Generate Health Report</h2>
                <form onSubmit={handleGenerateReport}>
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label text-light">Report Type</label>
                      <select
                        value={formData.reportType}
                        onChange={(e) => setFormData({...formData, reportType: e.target.value})}
                        className="form-select bg-dark text-light border-info"
                      >
                        <option value="weekly">Weekly</option>
                        <option value="monthly">Monthly</option>
                        <option value="custom">Custom</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label text-light">Duration</label>
                      <select
                        value="7"
                        onChange={(e) => {
                          const days = parseInt(e.target.value);
                          setFormData({
                            ...formData,
                            startDate: new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                            endDate: new Date().toISOString().split('T')[0]
                          });
                        }}
                        className="form-select bg-dark text-light border-info"
                      >
                        <option value="7">Last 7 days</option>
                        <option value="30">Last 30 days</option>
                        <option value="90">Last 90 days</option>
                      </select>
                    </div>
                  </div>
                  <div className="d-flex gap-2">
                    <button
                      type="submit"
                      className="flex-grow-1 btn btn-success"
                    >
                      Generate
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowGenerateForm(false)}
                      className="flex-grow-1 btn btn-secondary"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>

        {/* Reports List */}
        {reports.length > 0 ? (
          <div className="d-flex flex-column gap-4">
            {reports.map(report => (
              <div key={report.id} className="card bg-secondary border-info overflow-hidden">
                <div
                  id={`report-${report.id}`}
                  className="card-body bg-dark"
                >
                  <div className="pb-3 mb-3 border-bottom border-info">
                    <h3 className="h5 text-light mb-2">
                      {report.type.toUpperCase()} Health Report
                    </h3>
                    <p className="text-muted small">
                      {new Date(report.generatedAt).toLocaleDateString()} | 
                      {report.startDate} to {report.endDate}
                    </p>
                  </div>

                  <div className="row g-3 mb-4">
                    <div className="col-md-6 col-lg-3">
                      <div className="card bg-dark border-info">
                        <div className="card-body text-center">
                          <p className="text-muted small mb-2">Avg Heart Rate</p>
                          <p className="h5 fw-bold text-info">{report.stats.avgHeartRate || 0} bpm</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 col-lg-3">
                      <div className="card bg-dark border-info">
                        <div className="card-body text-center">
                          <p className="text-muted small mb-2">Avg Temperature</p>
                          <p className="h5 fw-bold text-info">{report.stats.avgTemperature || 0}°C</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 col-lg-3">
                      <div className="card bg-dark border-info">
                        <div className="card-body text-center">
                          <p className="text-muted small mb-2">Records</p>
                          <p className="h5 fw-bold text-info">{report.totalRecords || 0}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="alert alert-info mb-3" role="alert">
                    <p className="fw-bold mb-1">Summary</p>
                    <p className="small mb-0">{report.summary}</p>
                  </div>

                  <div className="alert alert-secondary mb-0" role="alert">
                    <p className="small mb-0">Generated: {new Date(report.generatedAt).toLocaleString()}</p>
                  </div>
                </div>

                <div className="card-footer bg-dark d-flex gap-2">
                  <button
                    onClick={() => handleDownloadPDF(report)}
                    className="flex-grow-1 btn btn-success"
                  >
                    Download PDF
                  </button>
                  <button
                    onClick={() => handleDeleteReport(report.id)}
                    className="flex-grow-1 btn btn-danger"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card bg-secondary border-info text-center py-5">
            <div className="card-body">
              <p className="text-light mb-2">No reports generated yet</p>
              <p className="text-muted small">Click "Generate New Report" to create your first health report</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Reports;
