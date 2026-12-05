/**
 * AI Resume Optimization Agent - Controller Handler for Day 26
 * Capability: Multi-Target Resume Portfolio & Version Snapshot Manager
 */
const { MultiTargetResumePortfolioVersio } = require('../features/multi_target_resume_portfolio_versio');

class MultiTargetResumePortfolioVersioController {
  constructor(config = {}) {
    this.feature = new MultiTargetResumePortfolioVersio(config);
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

module.exports = { MultiTargetResumePortfolioVersioController };
