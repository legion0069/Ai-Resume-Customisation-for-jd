/**
 * AI Resume Optimization Agent - Controller Handler for Day 25
 * Capability: JSON Resume Standard Exporter & Schema Validator
 */
const { JsonResumeStandardExporterSchema } = require('../features/json_resume_standard_exporter_schema');

class JsonResumeStandardExporterSchemaController {
  constructor(config = {}) {
    this.feature = new JsonResumeStandardExporterSchema(config);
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

module.exports = { JsonResumeStandardExporterSchemaController };
