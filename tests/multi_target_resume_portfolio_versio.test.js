/**
 * Automated Test Suite for Day 26: Multi-Target Resume Portfolio & Version Snapshot Manager
 */
const assert = require('assert');
const { MultiTargetResumePortfolioVersio } = require('../src/features/multi_target_resume_portfolio_versio');
const { MultiTargetResumePortfolioVersioController } = require('../src/controllers/multi_target_resume_portfolio_versioController');

async function runTest() {
  console.log('🧪 Testing MultiTargetResumePortfolioVersio...');
  const instance = new MultiTargetResumePortfolioVersio();
  const output = await instance.process({ projects: [{ id: 1 }] }, { title: 'Engineer' });
  assert.strictEqual(output.success, true);
  assert.strictEqual(output.day, 26);

  const controller = new MultiTargetResumePortfolioVersioController();
  const res = await controller.handleOptimization({ pool: {}, jd: {} });
  assert.strictEqual(res.statusCode, 200);
  console.log('✅ MultiTargetResumePortfolioVersio passed all checks!');
}

if (require.main === module) {
  runTest().catch(err => { console.error(err); process.exit(1); });
}

module.exports = { runTest };
