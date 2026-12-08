/**
 * AI Resume Optimization Agent - Controller Handler for Day 29
 * Capability: End-to-End System Integration & Multi-JD Benchmark Test Suite
 */
const { EndToEndSystemIntegrationMulti_ } = require('../features/end_to_end_system_integration_multi_');

class EndToEndSystemIntegrationMulti_Controller {
  constructor(config = {}) {
    this.feature = new EndToEndSystemIntegrationMulti_(config);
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

module.exports = { EndToEndSystemIntegrationMulti_Controller };
