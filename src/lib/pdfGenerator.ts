import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import type { AnalysisResult } from './detectionEngine';

interface ReportData {
  timestamp: string;
  content: AnalysisResult;
  breakdown: {
    aiCount: number;
    plagiarismCount: number;
    originalCount: number;
    totalSentences: number;
  };
}

/**
 * Generates an executive-grade highlighted HTML report for PDF export
 */
function createHighlightedHTML(analysis: AnalysisResult, reportData: ReportData): string {
  const timestamp = new Date().toLocaleString();
  const originalScore = Math.max(0, 100 - analysis.aiPercentage);
  const confidencePct = Math.round(analysis.confidence * 100);

  const highlightedContent = analysis.sentences
    .map((sentence) => {
      if (sentence.type === 'ai-generated') {
        return `<span style="background-color: #FEE2E2; color: #991B1B; border-bottom: 2px solid #DC2626; padding: 2px 5px; border-radius: 3px; font-weight: 500;">${escapeHtml(sentence.text)}</span>`;
      } else if (sentence.type === 'plagiarized') {
        return `<span style="background-color: #DBEAFE; color: #1E40AF; border-bottom: 2px solid #2563EB; padding: 2px 5px; border-radius: 3px; font-weight: 500;">${escapeHtml(sentence.text)}</span>`;
      } else {
        return escapeHtml(sentence.text);
      }
    })
    .join(' ');

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        * {
          box-sizing: border-box;
        }
        body {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
          margin: 0;
          padding: 36px 42px 44px 42px;
          background-color: #ffffff;
          color: #161513;
        }
        .brand-banner {
          background-color: #001845;
          color: #ffffff;
          padding: 28px 34px;
          border-radius: 14px;
          border-bottom: 5px solid #ff4f00;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 28px;
        }
        .brand-eyebrow {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #ff4f00;
          margin: 0 0 6px 0;
        }
        .brand-title {
          font-size: 26px;
          font-weight: 800;
          margin: 0 0 4px 0;
          letter-spacing: -0.02em;
          color: #ffffff;
        }
        .brand-subtitle {
          font-size: 13px;
          color: rgba(255, 255, 255, 0.78);
          margin: 0;
        }
        .meta-badge {
          text-align: right;
          background-color: #001030;
          border: 1px solid rgba(255, 255, 255, 0.14);
          padding: 12px 16px;
          border-radius: 10px;
        }
        .meta-badge-label {
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 1.2px;
          color: rgba(255, 255, 255, 0.65);
          margin-bottom: 4px;
        }
        .meta-badge-value {
          font-size: 12.5px;
          font-weight: 700;
          color: #F4EDE0;
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
          margin-bottom: 26px;
        }
        .stat-card {
          padding: 16px 18px;
          background-color: #F8FAFC;
          border: 1px solid #E2E8F0;
          border-radius: 10px;
          border-top: 4px solid #001845;
        }
        .stat-card.ai {
          border-top-color: #DC2626;
          background-color: #FEF2F2;
        }
        .stat-card.plagiarism {
          border-top-color: #2563EB;
          background-color: #EFF6FF;
        }
        .stat-card.human {
          border-top-color: #10B981;
          background-color: #ECFDF5;
        }
        .stat-label {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          color: #475569;
          margin-bottom: 6px;
        }
        .stat-value {
          font-size: 28px;
          font-weight: 800;
          color: #001845;
          line-height: 1.1;
        }
        .stat-card.ai .stat-value { color: #DC2626; }
        .stat-card.plagiarism .stat-value { color: #2563EB; }
        .stat-card.human .stat-value { color: #059669; }
        .progress-card {
          background-color: #F8FAFC;
          border: 1px solid #E2E8F0;
          border-radius: 12px;
          padding: 20px 24px;
          margin-bottom: 24px;
        }
        .progress-row {
          margin-bottom: 14px;
        }
        .progress-row:last-child {
          margin-bottom: 0;
        }
        .progress-label {
          font-size: 13px;
          font-weight: 700;
          color: #1E293B;
          margin-bottom: 6px;
          display: flex;
          justify-content: space-between;
        }
        .progress-bar {
          width: 100%;
          height: 12px;
          background-color: #E2E8F0;
          border-radius: 999px;
          overflow: hidden;
        }
        .progress-bar-fill {
          height: 100%;
          border-radius: 999px;
        }
        .legend-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 18px;
          background-color: #F4EDE0;
          border: 1px solid rgba(0, 24, 69, 0.14);
          border-radius: 10px;
          margin-bottom: 22px;
          font-size: 12.5px;
          font-weight: 600;
          color: #001845;
        }
        .legend-items {
          display: flex;
          gap: 22px;
        }
        .legend-item {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .legend-dot {
          width: 12px;
          height: 12px;
          border-radius: 3px;
        }
        .content-section {
          margin-bottom: 24px;
          padding: 22px 26px;
          background-color: #ffffff;
          border: 1px solid #CBD5E1;
          border-radius: 12px;
        }
        .content-header {
          font-size: 14px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          color: #001845;
          margin-bottom: 14px;
          padding-bottom: 10px;
          border-bottom: 1px solid #E2E8F0;
        }
        .content-text {
          font-size: 13.5px;
          line-height: 1.85;
          color: #1E293B;
          text-align: justify;
        }
        .breakdown-box {
          padding: 18px 22px;
          border-radius: 12px;
          border: 1px solid #CBD5E1;
          border-left: 5px solid #ff4f00;
          background-color: #F8FAFC;
          margin-bottom: 24px;
        }
        .breakdown-title {
          font-size: 12px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: #001845;
          margin-bottom: 10px;
        }
        .breakdown-grid {
          display: flex;
          gap: 28px;
          font-size: 13.5px;
          color: #334155;
        }
        .footer {
          padding: 18px 20px 26px 20px;
          border-top: 2px solid #E2E8F0;
          text-align: center;
          color: #64748B;
          font-size: 11.5px;
          line-height: 1.65;
        }
        .footer-brand {
          font-weight: 700;
          color: #001845;
          margin-top: 4px;
        }
      </style>
    </head>
    <body>
      <div class="brand-banner">
        <div>
          <p class="brand-eyebrow">BlackZero Technologies &bull; Forensic Verification</p>
          <h1 class="brand-title">AI Content &amp; Plagiarism Detection Report</h1>
          <p class="brand-subtitle">11-Algorithm Stylometric &amp; Pattern Authenticity Audit</p>
        </div>
        <div class="meta-badge">
          <div class="meta-badge-label">Generated On</div>
          <div class="meta-badge-value">${timestamp}</div>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-card ai">
          <div class="stat-label">AI-Generated Signal</div>
          <div class="stat-value">${analysis.aiPercentage}%</div>
        </div>
        <div class="stat-card plagiarism">
          <div class="stat-label">Plagiarism Risk</div>
          <div class="stat-value">${analysis.plagiarismPercentage}%</div>
        </div>
        <div class="stat-card human">
          <div class="stat-label">Original / Human</div>
          <div class="stat-value">${originalScore}%</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Sample Confidence</div>
          <div class="stat-value">${confidencePct}%</div>
        </div>
      </div>

      <div class="progress-card">
        <div class="progress-row">
          <div class="progress-label">
            <span>AI-Generated Pattern Score</span>
            <span style="color: #DC2626;">${analysis.aiPercentage}%</span>
          </div>
          <div class="progress-bar">
            <div class="progress-bar-fill" style="width: ${analysis.aiPercentage}%; background-color: #DC2626;"></div>
          </div>
        </div>

        <div class="progress-row">
          <div class="progress-label">
            <span>Copy-Pasted / Plagiarism Risk Score</span>
            <span style="color: #2563EB;">${analysis.plagiarismPercentage}%</span>
          </div>
          <div class="progress-bar">
            <div class="progress-bar-fill" style="width: ${analysis.plagiarismPercentage}%; background-color: #2563EB;"></div>
          </div>
        </div>
      </div>

      <div class="legend-bar">
        <span>Highlight Key:</span>
        <div class="legend-items">
          <div class="legend-item">
            <div class="legend-dot" style="background-color: #DC2626;"></div>
            <span>AI-Generated Sentence</span>
          </div>
          <div class="legend-item">
            <div class="legend-dot" style="background-color: #2563EB;"></div>
            <span>Copy-Pasted / Plagiarism Signal</span>
          </div>
          <div class="legend-item">
            <div class="legend-dot" style="background-color: #94A3B8;"></div>
            <span>Original Content</span>
          </div>
        </div>
      </div>

      <div class="content-section">
        <div class="content-header">Analyzed Document Text (Sentence-Level Highlights)</div>
        <div class="content-text">
          ${highlightedContent}
        </div>
      </div>

      <div class="breakdown-box">
        <div class="breakdown-title">Sentence Verification Breakdown</div>
        <div class="breakdown-grid">
          <div>Total Sentences: <strong>${reportData.breakdown.totalSentences}</strong></div>
          <div>Original Sentences: <strong style="color: #059669;">${reportData.breakdown.originalCount}</strong></div>
          <div>AI-Generated Sentences: <strong style="color: #DC2626;">${reportData.breakdown.aiCount}</strong></div>
          <div>Copy-Pasted Sentences: <strong style="color: #2563EB;">${reportData.breakdown.plagiarismCount}</strong></div>
        </div>
      </div>

      <div class="footer">
        <div>This report was generated using BlackZero Technologies&apos; 11-algorithm pattern recognition and stylometric content analysis engine.</div>
        <div>Results are indicative and should always be verified through manual editorial review.</div>
        <div class="footer-brand">&copy; ${new Date().getFullYear()} BlackZero Technologies &mdash; AI Content Detector Service</div>
      </div>
    </body>
    </html>
  `;
}

/**
 * Escapes HTML special characters
 */
function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, char => map[char]);
}

/**
 * Generates and downloads PDF report
 */
export async function generatePDF(analysis: AnalysisResult, reportData: ReportData): Promise<void> {
  try {
    const container = document.createElement('div');
    container.innerHTML = createHighlightedHTML(analysis, reportData);
    container.style.position = 'absolute';
    container.style.left = '-9999px';
    container.style.width = '1120px';
    document.body.appendChild(container);

    const canvas = await html2canvas(container, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff'
    });

    document.body.removeChild(container);

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 8;
    const usableWidth = pageWidth - margin * 2;
    const usableHeight = pageHeight - margin * 2;
    const imgHeight = (canvas.height * usableWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = margin;

    const imgData = canvas.toDataURL('image/png');

    pdf.addImage(imgData, 'PNG', margin, position, usableWidth, imgHeight);
    heightLeft -= usableHeight;

    while (heightLeft > 0) {
      position = margin - (imgHeight - heightLeft);
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', margin, position, usableWidth, imgHeight);
      heightLeft -= usableHeight;
    }

    const fileName = `blackzero-technologies-ai-detector-report-${new Date().getTime()}.pdf`;
    pdf.save(fileName);
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw new Error('Failed to generate PDF report');
  }
}