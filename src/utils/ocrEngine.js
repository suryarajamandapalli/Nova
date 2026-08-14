import { createWorker } from 'tesseract.js';

/**
 * Optical Character Recognition Engine for scanned lab reports and images
 */
export async function runOpticalCharacterRecognition(imageSource, onProgress) {
  let worker = null;
  try {
    worker = await createWorker('eng', 1, {
      logger: (m) => {
        if (onProgress && m.status === 'recognizing text') {
          onProgress({
            stage: 'Running Optical Character Recognition...',
            progress: Math.round((m.progress || 0) * 100)
          });
        }
      }
    });

    const result = await worker.recognize(imageSource);
    await worker.terminate();

    return {
      text: result.data?.text || '',
      confidence: result.data?.confidence || 0
    };
  } catch (error) {
    if (worker) {
      try { await worker.terminate(); } catch (e) {}
    }
    console.warn("OCR processing encountered an error:", error);
    throw error;
  }
}
