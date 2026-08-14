import React, { useState } from 'react';
import { Eye, ZoomIn, ZoomOut, ChevronLeft, ChevronRight, FileText, Target } from 'lucide-react';

export default function DocumentViewer({ 
  file, 
  previewURL, 
  fileName, 
  fileType, 
  pageImages = [], 
  highlightBox = null 
}) {
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(1.0);

  const activePageImage = pageImages[currentPageIndex] || null;
  const isPDF = fileType?.toLowerCase().includes('pdf') || fileName?.toLowerCase().endsWith('.pdf');

  const handleZoomIn = () => setZoomLevel(prev => Math.min(prev + 0.2, 2.5));
  const handleZoomOut = () => setZoomLevel(prev => Math.max(prev - 0.2, 0.6));
  const handleResetZoom = () => setZoomLevel(1.0);

  // Check if highlight box belongs to the current visible page
  const hasPageHighlight = highlightBox && 
    (highlightBox.page === (currentPageIndex + 1) || pageImages.length === 0);

  return (
    <div className="document-viewer-root">
      
      {/* Header Toolbar */}
      <div className="doc-viewer-header">
        <div className="doc-viewer-title-box">
          <Eye size={16} className="doc-viewer-icon" />
          <span className="doc-viewer-filename" title={fileName}>{fileName}</span>
        </div>

        {/* Zoom & Page Controls */}
        <div className="doc-viewer-tools-group">
          {pageImages.length > 1 && (
            <div className="doc-page-navigator">
              <button 
                type="button"
                className="btn-doc-tool" 
                disabled={currentPageIndex === 0}
                onClick={() => setCurrentPageIndex(p => p - 1)}
                title="Previous Page"
              >
                <ChevronLeft size={14} />
              </button>
              <span className="doc-page-indicator">
                {currentPageIndex + 1} / {pageImages.length}
              </span>
              <button 
                type="button"
                className="btn-doc-tool" 
                disabled={currentPageIndex === pageImages.length - 1}
                onClick={() => setCurrentPageIndex(p => p + 1)}
                title="Next Page"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          )}

          <div className="doc-zoom-controls">
            <button type="button" className="btn-doc-tool" onClick={handleZoomOut} title="Zoom Out">
              <ZoomOut size={14} />
            </button>
            <span className="doc-zoom-label" onClick={handleResetZoom} title="Reset Zoom">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button type="button" className="btn-doc-tool" onClick={handleZoomIn} title="Zoom In">
              <ZoomIn size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Document Canvas with Coordinate Highlighting */}
      <div className="doc-viewer-canvas-scroll">
        {activePageImage?.dataUrl ? (
          <div 
            className="doc-canvas-interactive-wrapper"
            style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'top center' }}
          >
            <img 
              src={activePageImage.dataUrl} 
              alt={`Page ${currentPageIndex + 1}`} 
              className="doc-rendered-page-img"
            />

            {/* Adobe-Style Interactive Highlight Bounding Box */}
            {hasPageHighlight && (
              <div
                className="doc-spatial-highlight-box"
                style={{
                  left: `${(highlightBox.x / (highlightBox.pageWidth || activePageImage.width || 595)) * 100}%`,
                  top: `${(highlightBox.y / (highlightBox.pageHeight || activePageImage.height || 842)) * 100}%`,
                  width: `${(highlightBox.width / (highlightBox.pageWidth || activePageImage.width || 595)) * 100}%`,
                  height: `${(highlightBox.height / (highlightBox.pageHeight || activePageImage.height || 842)) * 100}%`
                }}
              >
                <div className="highlight-pulse-marker">
                  <Target size={12} />
                  <span>Observed Result</span>
                </div>
              </div>
            )}
          </div>
        ) : previewURL ? (
          isPDF ? (
            <iframe 
              src={`${previewURL}#toolbar=0&navpanes=0`} 
              className="pdf-embedded-frame"
              title={`Viewer for ${fileName}`}
            />
          ) : (
            <div className="image-viewer-container" style={{ transform: `scale(${zoomLevel})` }}>
              <img src={previewURL} alt={fileName} className="original-doc-image" />
            </div>
          )
        ) : (
          <div className="doc-viewer-empty">
            <FileText size={48} className="doc-empty-icon" />
            <span>Document Preview Unavailable</span>
          </div>
        )}
      </div>

      {/* Coordinate Inspector Footer */}
      {highlightBox && (
        <div className="doc-viewer-coord-footer">
          <Target size={13} className="coord-target-icon" />
          <span>
            Traceable Coordinate: Page {highlightBox.page || 1} • X: {Math.round(highlightBox.x)}pt, Y: {Math.round(highlightBox.y)}pt
          </span>
        </div>
      )}

    </div>
  );
}
