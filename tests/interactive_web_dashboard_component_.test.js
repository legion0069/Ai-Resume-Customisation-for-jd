/**
 * Automated Test Suite for Day 27: Interactive Web Dashboard: Component Pool & JD Dropzone
 */
const assert = require('assert');
const { InteractiveWebDashboardComponent_ } = require('../src/features/interactive_web_dashboard_component_');
const { InteractiveWebDashboardComponent_Controller } = require('../src/controllers/interactive_web_dashboard_component_Controller');

async function runTest() {
  console.log('🧪 Testing InteractiveWebDashboardComponent_...');
  const instance = new InteractiveWebDashboardComponent_();
  const output = await instance.process({ projects: [{ id: 1 }] }, { title: 'Engineer' });
  assert.strictEqual(output.success, true);
  assert.strictEqual(output.day, 27);

  const controller = new InteractiveWebDashboardComponent_Controller();
  const res = await controller.handleOptimization({ pool: {}, jd: {} });
  assert.strictEqual(res.statusCode, 200);
  console.log('✅ InteractiveWebDashboardComponent_ passed all checks!');
}

if (require.main === module) {
  runTest().catch(err => { console.error(err); process.exit(1); });
}

module.exports = { runTest };
