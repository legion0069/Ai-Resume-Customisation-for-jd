/**
 * Automated Test Suite for Day 21: Interview Prep & Resume Talking-Points Synthesizer
 */
const assert = require('assert');
const { InterviewPrepResumeTalkingPoints } = require('../src/features/interview_prep_resume_talking_points');
const { InterviewPrepResumeTalkingPointsController } = require('../src/controllers/interview_prep_resume_talking_pointsController');

async function runTest() {
  console.log('🧪 Testing InterviewPrepResumeTalkingPoints...');
  const instance = new InterviewPrepResumeTalkingPoints();
  const output = await instance.process({ projects: [{ id: 1 }] }, { title: 'Engineer' });
  assert.strictEqual(output.success, true);
  assert.strictEqual(output.day, 21);

  const controller = new InterviewPrepResumeTalkingPointsController();
  const res = await controller.handleOptimization({ pool: {}, jd: {} });
  assert.strictEqual(res.statusCode, 200);
  console.log('✅ InterviewPrepResumeTalkingPoints passed all checks!');
}

if (require.main === module) {
  runTest().catch(err => { console.error(err); process.exit(1); });
}

module.exports = { runTest };
