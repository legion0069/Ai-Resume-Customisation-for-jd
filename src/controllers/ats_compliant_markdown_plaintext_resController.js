/**
 * AI Resume Optimization Agent - Controller Handler for Day 22
 * Capability: ATS-Compliant Markdown & Plaintext Resume Renderer
 */
const { AtsCompliantMarkdownPlaintextRes } = require('../features/ats_compliant_markdown_plaintext_res');

class AtsCompliantMarkdownPlaintextResController {
  constructor(config = {}) {
    this.feature = new AtsCompliantMarkdownPlaintextRes(config);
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

module.exports = { AtsCompliantMarkdownPlaintextResController };
