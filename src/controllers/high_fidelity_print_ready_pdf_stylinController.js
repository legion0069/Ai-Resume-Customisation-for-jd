/**
 * AI Resume Optimization Agent - Controller Handler for Day 24
 * Capability: High-Fidelity Print-Ready PDF Styling & Paged Media Controller
 */
const { HighFidelityPrintReadyPdfStylin } = require('../features/high_fidelity_print_ready_pdf_stylin');

class HighFidelityPrintReadyPdfStylinController {
  constructor(config = {}) {
    this.feature = new HighFidelityPrintReadyPdfStylin(config);
  }

  async handleOptimization(req = {}) {
    try {
      const pool = req.candidatePool || req.pool || {};
      const jd = req.jobDescription || req.jd || {};
      const result = await this.feature.process(pool, jd);
      return { statusCode: 200, body: result };
    } catch (err) {
      return { statusCode: 500, error: err.message || 'Optimization controller error' };
    }
  }
}

module.exports = { HighFidelityPrintReadyPdfStylinController };
