/**
 * AI Resume Optimization Agent - Controller Handler for Day 27
 * Capability: Interactive Web Dashboard: Component Pool & JD Dropzone
 */
const { InteractiveWebDashboardComponent_ } = require('../features/interactive_web_dashboard_component_');

class InteractiveWebDashboardComponent_Controller {
  constructor(config = {}) {
    this.feature = new InteractiveWebDashboardComponent_(config);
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

module.exports = { InteractiveWebDashboardComponent_Controller };
