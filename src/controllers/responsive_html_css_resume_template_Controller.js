/**
 * AI Resume Optimization Agent - Controller Handler for Day 23
 * Capability: Responsive HTML/CSS Resume Template Engine
 */
const { ResponsiveHtmlCssResumeTemplate_ } = require('../features/responsive_html_css_resume_template_');

class ResponsiveHtmlCssResumeTemplate_Controller {
  constructor(config = {}) {
    this.feature = new ResponsiveHtmlCssResumeTemplate_(config);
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

module.exports = { ResponsiveHtmlCssResumeTemplate_Controller };
