/**
 * Automated Test Suite for Day 28: Interactive Web Dashboard: Recommendation Deck & One-Click Finalizer
 */
const assert = require('assert');
const { InteractiveWebDashboardRecommenda } = require('../src/features/interactive_web_dashboard_recommenda');
const { InteractiveWebDashboardRecommendaController } = require('../src/controllers/interactive_web_dashboard_recommendaController');

async function runTest() {
  console.log('🧪 Testing InteractiveWebDashboardRecommenda...');
  const instance = new InteractiveWebDashboardRecommenda();
  const output = await instance.process({ projects: [{ id: 1 }] }, { title: 'Engineer' });
  assert.strictEqual(output.success, true);
  assert.strictEqual(output.day, 28);

  const controller = new InteractiveWebDashboardRecommendaController();
  const res = await controller.handleOptimization({ pool: {}, jd: {} });
  assert.strictEqual(res.statusCode, 200);
  console.log('✅ InteractiveWebDashboardRecommenda passed all checks!');
}

if (require.main === module) {
  runTest().catch(err => { console.error(err); process.exit(1); });
}

module.exports = { runTest };
