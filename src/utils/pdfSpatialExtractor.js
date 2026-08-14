import * as pdfjsLib from 'pdfjs-dist';
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

/**
 * 2D Spatial PDF Extractor
 * Extracts each text token with normalized coordinate bounding boxes [x, y, w, h] from Top-Left.
 */
export async function extractSpatialPDFData(file, onProgress) {
  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({
    data: new Uint8Array(arrayBuffer),
    useSystemFonts: true
  });

  const pdfDoc = await loadingTask.promise;
  const numPages = pdfDoc.numPages;

  const pagesData = [];
  let totalSelectableTokens = 0;

  for (let pageNum = 1; pageNum <= numPages; pageNum++) {
    if (onProgress) {
      onProgress({
        stage: `Analyzing 2D Spatial Layout (Page ${pageNum} of ${numPages})...`,
        page: pageNum,
        totalPages: numPages
      });
    }

    const page = await pdfDoc.getPage(pageNum);
    const viewport = page.getViewport({ scale: 1.0 }); // 72 DPI base coordinate space
    const textContent = await page.getTextContent();

    const pageWidth = viewport.width;
    const pageHeight = viewport.height;

    // Convert PDF coordinates (bottom-left) to Top-Left origin coordinates
    const tokens = textContent.items
      .map((item) => {
        if (!('str' in item) || !item.str.trim()) return null;

        const tx = item.transform; // [scaleX, skewY, skewX, scaleY, x, y]
        const x = tx[4];
        const pdfY = tx[5];
        const w = item.width || Math.abs(tx[0]) * item.str.length * 0.5;
        const h = item.height || Math.abs(tx[3]) || 10;

        // Normalized Y from top (0 = top, pageHeight = bottom)
        const yFromTop = pageHeight - pdfY - h;

        return {
          str: item.str,
          x: Math.max(0, x),
          y: Math.max(0, yFromTop),
          width: w,
          height: h,
          page: pageNum,
          pageWidth,
          pageHeight
        };
      })
      .filter(Boolean);

    totalSelectableTokens += tokens.length;

    // Group tokens into true horizontal lines using Y-clustering (tolerance: 3.5pt)
    const lines = clusterTokensIntoLines(tokens);

    // Render high-res image of page for interactive PDF Viewer
    let dataUrl = null;
    try {
      const renderViewport = page.getViewport({ scale: 1.5 });
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      canvas.width = renderViewport.width;
      canvas.height = renderViewport.height;

      await page.render({ canvasContext: ctx, viewport: renderViewport }).promise;
      dataUrl = canvas.toDataURL('image/png');
    } catch (e) {
      console.warn("Canvas render error for page", pageNum, e);
    }

    pagesData.push({
      pageNum,
      pageWidth,
      pageHeight,
      tokens,
      lines,
      renderedImage: dataUrl
    });
  }

  const isScanned = totalSelectableTokens < 25;

  return {
    numPages,
    isScanned,
    pages: pagesData
  };
}

/**
 * Cluster 2D tokens into horizontal rows based on vertical Y proximity
 */
function clusterTokensIntoLines(tokens) {
  if (!tokens || tokens.length === 0) return [];

  // Sort tokens primarily by Y (top to bottom), then by X (left to right)
  const sorted = [...tokens].sort((a, b) => a.y - b.y || a.x - b.x);

  const lines = [];
  let currentCluster = [sorted[0]];
  let currentClusterY = sorted[0].y;
  let currentClusterH = sorted[0].height;

  for (let i = 1; i < sorted.length; i++) {
    const token = sorted[i];
    const yDiff = Math.abs(token.y - currentClusterY);

    // If within 3.5pt vertical distance, belongs to the same horizontal line
    if (yDiff <= 3.8 || yDiff <= currentClusterH * 0.45) {
      currentCluster.push(token);
    } else {
      // Finalize previous cluster line
      lines.push(buildLineFromCluster(currentCluster));
      currentCluster = [token];
      currentClusterY = token.y;
      currentClusterH = token.height;
    }
  }

  if (currentCluster.length > 0) {
    lines.push(buildLineFromCluster(currentCluster));
  }

  return lines;
}

function buildLineFromCluster(cluster) {
  // Sort left to right
  const sortedX = cluster.sort((a, b) => a.x - b.x);

  const text = sortedX.map((t) => t.str).join(' ').replace(/\s+/g, ' ').trim();
  const minX = Math.min(...sortedX.map((t) => t.x));
  const maxX = Math.max(...sortedX.map((t) => t.x + t.width));
  const minY = Math.min(...sortedX.map((t) => t.y));
  const maxY = Math.max(...sortedX.map((t) => t.y + t.height));

  return {
    text,
    tokens: sortedX,
    x: minX,
    y: minY,
    width: maxX - minX,
    height: maxY - minY,
    page: sortedX[0].page,
    pageWidth: sortedX[0].pageWidth,
    pageHeight: sortedX[0].pageHeight
  };
}
