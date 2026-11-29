/**
 * Automated Test Suite for Day 20: Tailored Cover Letter Synthesis Engine
 */
const assert = require('assert');
const { TailoredCoverLetterSynthesisEngi } = require('../src/features/tailored_cover_letter_synthesis_engi');
const { TailoredCoverLetterSynthesisEngiController } = require('../src/controllers/tailored_cover_letter_synthesis_engiController');

async function runTest() {
  console.log('🧪 Testing TailoredCoverLetterSynthesisEngi...');
  const instance = new TailoredCoverLetterSynthesisEngi();
  const output = await instance.process({ projects: [{ id: 1 }] }, { title: 'Engineer' });
  assert.strictEqual(output.success, true);
  assert.strictEqual(output.day, 20);

  const controller = new TailoredCoverLetterSynthesisEngiController();
  const res = await controller.handleOptimization({ pool: {}, jd: {} });
  assert.strictEqual(res.statusCode, 200);
  console.log('✅ TailoredCoverLetterSynthesisEngi passed all checks!');
}

if (require.main === module) {
  runTest().catch(err => { console.error(err); process.exit(1); });
}

module.exports = { runTest };
