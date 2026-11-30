/**
 * AI Resume Optimization Agent - Controller Handler for Day 21
 * Capability: Interview Prep & Resume Talking-Points Synthesizer
 */
const { InterviewPrepResumeTalkingPoints } = require('../features/interview_prep_resume_talking_points');

class InterviewPrepResumeTalkingPointsController {
  constructor(config = {}) {
    this.feature = new InterviewPrepResumeTalkingPoints(config);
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

module.exports = { InterviewPrepResumeTalkingPointsController };
