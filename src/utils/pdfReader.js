import * as pdfjsLib from 'pdfjs-dist';
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

// Configure pdfjs with local offline worker bundled by Vite
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

/**
 * Extract direct selectable text from PDF.
 * If text length is very low (e.g. scanned PDF), returns hasSelectableText: false along with canvas pages.
 */
export async function extractTextFromPDF(file, onProgress) {
  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ 
    data: new Uint8Array(arrayBuffer),
    useSystemFonts: true
  });
  
  const pdfDoc = await loadingTask.promise;
  const numPages = pdfDoc.numPages;

  let fullText = '';
  const canvasPages = [];

  for (let pageNum = 1; pageNum <= numPages; pageNum++) {
    if (onProgress) {
      onProgress({
        stage: `Reading PDF page ${pageNum} of ${numPages}...`,
        page: pageNum,
        totalPages: numPages
      });
    }

    const page = await pdfDoc.getPage(pageNum);
    const textContent = await page.getTextContent();
    const pageText = textContent.items
      .map(item => ('str' in item ? item.str : ''))
      .join(' ');

    fullText += `\n--- Page ${pageNum} ---\n` + pageText;

    // Render page to canvas in case OCR fallback is required
    try {
      const viewport = page.getViewport({ scale: 1.5 });
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      canvas.height = viewport.height;
      canvas.width = viewport.width;

      await page.render({ canvasContext: ctx, viewport }).promise;
      canvasPages.push(canvas);
    } catch (renderErr) {
      console.warn(`Could not render page ${pageNum} to canvas:`, renderErr);
    }
  }

  // Check if PDF has real selectable text (> 60 alphanumeric characters)
  const alphaNumericChars = fullText.replace(/[^a-zA-Z0-9]/g, '');
  const hasSelectableText = alphaNumericChars.length >= 60;

  return {
    fullText: fullText.trim(),
    hasSelectableText,
    numPages,
    canvasPages
  };
}
