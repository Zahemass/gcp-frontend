import React, {
  useMemo,
  useRef,
  useState,
  useCallback,
  useEffect,
} from 'react';
import { useParams } from 'react-router-dom';
import DocumentUpload from '../components/Documents/DocumentUpload';
import DocumentList from '../components/Documents/DocumentList';
import DocumentViewer from '../components/Documents/DocumentViewer';
import Card from '../components/shared/Card';
import Loader from '../components/shared/Loader';
import ErrorAlert from '../components/shared/ErrorAlert';
import EmptyState from '../components/shared/EmptyState';
import { useCaseContext } from '../context/CaseContext';
import { useDocuments } from '../hooks/useDocuments';

// ✅ Libraries for export
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import htmlDocx from 'html-docx-js/dist/html-docx';

const DocumentsPage: React.FC = () => {
  // ✅ Get case ID from the route
  const { caseId } = useParams<{ caseId?: string }>();

  // ✅ Access global case context
  const { selectedCase, cases } = useCaseContext();

  // ✅ Determine active case: from route > context > first
  const activeCaseId = caseId || selectedCase?.id || cases[0]?.id;

  // ✅ Fetch documents for that case
  const { docs, loading, error, refresh } = useDocuments(activeCaseId);
  const [openId, setOpenId] = useState<string | null>(null);

  // Export UI state
  const [exporting, setExporting] = useState<null | 'pdf' | 'word'>(null);
  const [exportError, setExportError] = useState<string | null>(null);
  const exportRef = useRef<HTMLDivElement | null>(null);

  // Upload modal state
  const [showCaseModal, setShowCaseModal] = useState(false);
  const [selectedCaseIdForUpload, setSelectedCaseIdForUpload] = useState<string | null>(null);

  const canExport = !loading && !error && (docs?.length ?? 0) > 0 && !exporting;
  const downloadName = 'CaseFlow_Documents';

  // ---------------------- EXPORT PDF ------------------------
  const handleExportPDF = useCallback(async () => {
    if (!exportRef.current) return;
    setExportError(null);
    setExporting('pdf');

    try {
      const node = exportRef.current;
      const scale = Math.min(window.devicePixelRatio || 1.5, 2);

      const canvas = await html2canvas(node, {
        scale,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
        windowWidth: document.documentElement.scrollWidth,
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({ orientation: 'p', unit: 'pt', format: 'a4' });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      if (imgHeight <= pageHeight) {
        pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight, undefined, 'FAST');
      } else {
        let position = 0;
        let remaining = imgHeight;

        const pageCanvas = document.createElement('canvas');
        const pageCtx = pageCanvas.getContext('2d')!;
        const sliceHeightPx = Math.floor((canvas.width * pageHeight) / pageWidth);

        while (remaining > 0) {
          pageCanvas.width = canvas.width;
          pageCanvas.height = sliceHeightPx;

          pageCtx.clearRect(0, 0, pageCanvas.width, pageCanvas.height);
          pageCtx.drawImage(
            canvas,
            0,
            position,
            canvas.width,
            sliceHeightPx,
            0,
            0,
            pageCanvas.width,
            pageCanvas.height
          );

          const sliceData = pageCanvas.toDataURL('image/png');
          if (position !== 0) pdf.addPage();
          pdf.addImage(sliceData, 'PNG', 0, 0, imgWidth, pageHeight, undefined, 'FAST');

          position += sliceHeightPx;
          remaining -= pageHeight;
        }
      }

      pdf.save(`${downloadName}.pdf`);
    } catch (err: any) {
      console.error(err);
      setExportError('Failed to export as PDF. Please try again.');
    } finally {
      setExporting(null);
    }
  }, []);

  // ---------------------- EXPORT WORD ------------------------
  const inlineStylesForWord = `
    <style>
      body { font-family: Arial, Helvetica, sans-serif; }
      h1,h2,h3,h4,h5 { margin: 0 0 8px; }
      .doc-card { border: 1px solid #ddd; padding: 10px; border-radius: 8px; margin-bottom: 8px; }
      .muted { color: #666; font-size: 12px; }
      table { border-collapse: collapse; width: 100%; }
      th, td { border: 1px solid #ddd; padding: 6px; text-align: left; }
    </style>
  `;

  const handleExportWord = useCallback(() => {
    if (!exportRef.current) return;
    setExportError(null);
    setExporting('word');

    try {
      const node = exportRef.current.cloneNode(true) as HTMLElement;
      const html =
        `<!DOCTYPE html><html><head><meta charset="UTF-8">${inlineStylesForWord}</head><body>` +
        node.outerHTML +
        `</body></html>`;

      const blob = htmlDocx.asBlob(html);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${downloadName}.docx`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err: any) {
      console.error(err);
      setExportError('Failed to export as Word. Please try again.');
    } finally {
      setExporting(null);
    }
  }, []);

  // ---------------------- Header Actions ------------------------
  const headerActions = useMemo(
    () => (
      <div className="d-flex flex-wrap gap-2">
        <button
          className="btn btn-outline-secondary btn-sm d-flex align-items-center"
          onClick={handleExportWord}
          disabled={!canExport}
        >
          {exporting === 'word' ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" role="status" />
              Exporting…
            </>
          ) : (
            <>
              <i className="bi bi-file-earmark-word me-2" /> Export as Word
            </>
          )}
        </button>
        <button
          className="btn btn-primary btn-sm d-flex align-items-center"
          onClick={handleExportPDF}
          disabled={!canExport}
        >
          {exporting === 'pdf' ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" role="status" />
              Exporting…
            </>
          ) : (
            <>
              <i className="bi bi-file-earmark-pdf me-2" /> Export as PDF
            </>
          )}
        </button>
      </div>
    ),
    [canExport, exporting, handleExportPDF, handleExportWord]
  );

  return (
    <div className="container-fluid py-4">
      {activeCaseId && (
        <div className="alert alert-info mb-3">
          Viewing documents for <strong>Case ID: {activeCaseId}</strong>
        </div>
      )}

      <div className="row g-4">
        {/* ------------------- Upload Section ------------------- */}
        <div className="col-12">
          <Card title="Upload Documents">
            <button
              className="btn btn-primary"
              onClick={() => setShowCaseModal(true)}
              disabled={cases.length === 0}
            >
              Upload Document
            </button>

            {cases.length === 0 && (
              <div className="text-muted mt-2">Please create a case first.</div>
            )}
          </Card>
        </div>

        {/* ------------------- Case Picker Modal ------------------- */}
        {showCaseModal && (
          <div className="modal fade show d-block" tabIndex={-1}>
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Select Case to Upload</h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setShowCaseModal(false)}
                  ></button>
                </div>
                <div className="modal-body">
                  {cases.map((c) => (
                    <button
                      key={c.id}
                      className={`btn w-100 mb-2 ${
                        selectedCaseIdForUpload === c.id
                          ? 'btn-primary'
                          : 'btn-outline-primary'
                      }`}
                      onClick={() => setSelectedCaseIdForUpload(c.id ?? null)}
                    >
                      {c.title || `Case #${c.case_number}`}
                    </button>
                  ))}
                </div>
                <div className="modal-footer">
                  <button
                    className="btn btn-secondary"
                    onClick={() => setShowCaseModal(false)}
                  >
                    Cancel
                  </button>
                  <button
                    className="btn btn-primary"
                    disabled={!selectedCaseIdForUpload}
                    onClick={() => {
                      setShowCaseModal(false);
                      if (selectedCaseIdForUpload) {
                        const section = document.getElementById('upload-section');
                        section?.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                  >
                    Continue
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ------------------- Document List Section ------------------- */}
        <div className="col-12">
          <Card title="All Documents" actions={headerActions}>
            {loading && <Loader text="Fetching documents…" />}
            {error && <ErrorAlert message={error} onRetry={refresh} />}
            {!loading && !error && docs.length === 0 && (
              <EmptyState
                title="No documents uploaded yet"
                subtitle="Start by uploading your first document."
              />
            )}
            {!loading && !error && docs.length > 0 && (
              <div ref={exportRef}>
                <DocumentList docs={docs} onOpen={(id) => setOpenId(id)} />
              </div>
            )}
            {exportError && (
              <div className="mt-3">
                <ErrorAlert message={exportError} onRetry={() => setExportError(null)} />
              </div>
            )}
          </Card>
        </div>
      </div>

      {/* ✅ Actual Upload section */}
      {selectedCaseIdForUpload && (
        <div id="upload-section" className="mt-4">
          <DocumentUpload caseId={selectedCaseIdForUpload} onUploaded={refresh} />
        </div>
      )}

      <DocumentViewer docId={openId} onClose={() => setOpenId(null)} />
    </div>
  );
};

export default DocumentsPage;
