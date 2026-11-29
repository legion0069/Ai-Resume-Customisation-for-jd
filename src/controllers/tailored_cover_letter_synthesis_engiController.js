/**
 * AI Resume Optimization Agent - Controller Handler for Day 20
 * Capability: Tailored Cover Letter Synthesis Engine
 */
const { TailoredCoverLetterSynthesisEngi } = require('../features/tailored_cover_letter_synthesis_engi');

class TailoredCoverLetterSynthesisEngiController {
  constructor(config = {}) {
    this.feature = new TailoredCoverLetterSynthesisEngi(config);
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

module.exports = { TailoredCoverLetterSynthesisEngiController };
