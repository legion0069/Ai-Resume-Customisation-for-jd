/**
 * AI Resume Optimization Agent - Controller Handler for Day 28
 * Capability: Interactive Web Dashboard: Recommendation Deck & One-Click Finalizer
 */
const { InteractiveWebDashboardRecommenda } = require('../features/interactive_web_dashboard_recommenda');

class InteractiveWebDashboardRecommendaController {
  constructor(config = {}) {
    this.feature = new InteractiveWebDashboardRecommenda(config);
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

module.exports = { InteractiveWebDashboardRecommendaController };
