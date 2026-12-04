/**
 * Automated Test Suite for Day 25: JSON Resume Standard Exporter & Schema Validator
 */
const assert = require('assert');
const { JsonResumeStandardExporterSchema } = require('../src/features/json_resume_standard_exporter_schema');
const { JsonResumeStandardExporterSchemaController } = require('../src/controllers/json_resume_standard_exporter_schemaController');

async function runTest() {
  console.log('🧪 Testing JsonResumeStandardExporterSchema...');
  const instance = new JsonResumeStandardExporterSchema();
  const output = await instance.process({ projects: [{ id: 1 }] }, { title: 'Engineer' });
  assert.strictEqual(output.success, true);
  assert.strictEqual(output.day, 25);

  const controller = new JsonResumeStandardExporterSchemaController();
  const res = await controller.handleOptimization({ pool: {}, jd: {} });
  assert.strictEqual(res.statusCode, 200);
  console.log('✅ JsonResumeStandardExporterSchema passed all checks!');
}

if (require.main === module) {
  runTest().catch(err => { console.error(err); process.exit(1); });
}

module.exports = { runTest };
