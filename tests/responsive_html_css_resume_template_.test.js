/**
 * Automated Test Suite for Day 23: Responsive HTML/CSS Resume Template Engine
 */
const assert = require('assert');
const { ResponsiveHtmlCssResumeTemplate_ } = require('../src/features/responsive_html_css_resume_template_');
const { ResponsiveHtmlCssResumeTemplate_Controller } = require('../src/controllers/responsive_html_css_resume_template_Controller');

async function runTest() {
  console.log('🧪 Testing ResponsiveHtmlCssResumeTemplate_...');
  const instance = new ResponsiveHtmlCssResumeTemplate_();
  const output = await instance.process({ projects: [{ id: 1 }] }, { title: 'Engineer' });
  assert.strictEqual(output.success, true);
  assert.strictEqual(output.day, 23);

  const controller = new ResponsiveHtmlCssResumeTemplate_Controller();
  const res = await controller.handleOptimization({ pool: {}, jd: {} });
  assert.strictEqual(res.statusCode, 200);
  console.log('✅ ResponsiveHtmlCssResumeTemplate_ passed all checks!');
}

if (require.main === module) {
  runTest().catch(err => { console.error(err); process.exit(1); });
}

module.exports = { runTest };
