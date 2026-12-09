/**
 * AI Resume Optimization Agent - Controller Handler for Day 30
 * Capability: Production Packaging, Comprehensive User Guide & v1.0.0 Release
 */
const { ProductionPackagingComprehensiveU } = require('../features/production_packaging_comprehensive_u');

class ProductionPackagingComprehensiveUController {
  constructor(config = {}) {
    this.feature = new ProductionPackagingComprehensiveU(config);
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

module.exports = { ProductionPackagingComprehensiveUController };
