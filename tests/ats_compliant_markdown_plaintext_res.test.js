/**
 * Automated Test Suite for Day 22: ATS-Compliant Markdown & Plaintext Resume Renderer
 */
const assert = require('assert');
const { AtsCompliantMarkdownPlaintextRes } = require('../src/features/ats_compliant_markdown_plaintext_res');
const { AtsCompliantMarkdownPlaintextResController } = require('../src/controllers/ats_compliant_markdown_plaintext_resController');

async function runTest() {
  console.log('🧪 Testing AtsCompliantMarkdownPlaintextRes...');
  const instance = new AtsCompliantMarkdownPlaintextRes();
  const output = await instance.process({ projects: [{ id: 1 }] }, { title: 'Engineer' });
  assert.strictEqual(output.success, true);
  assert.strictEqual(output.day, 22);

  const controller = new AtsCompliantMarkdownPlaintextResController();
  const res = await controller.handleOptimization({ pool: {}, jd: {} });
  assert.strictEqual(res.statusCode, 200);
  console.log('✅ AtsCompliantMarkdownPlaintextRes passed all checks!');
}

if (require.main === module) {
  runTest().catch(err => { console.error(err); process.exit(1); });
}

module.exports = { runTest };
