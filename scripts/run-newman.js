import { mkdirSync } from 'node:fs';
import newman from 'newman';

mkdirSync('reports', { recursive: true });

const envVar = [];
for (const [key, variable] of [
  ['testyard_sandbox_id', 'TESTYARD_SANDBOX_ID'],
  ['toolshop_base_url', 'TOOLSHOP_API_URL'],
  ['toolshop_demo_email', 'TOOLSHOP_DEMO_EMAIL'],
  ['toolshop_demo_password', 'TOOLSHOP_DEMO_PASSWORD']
]) {
  if (process.env[variable]) envVar.push({ key, value: process.env[variable] });
}

newman.run({
  collection: 'postman/collections/api-tests.postman_collection.json',
  environment: 'postman/environments/testing.postman_environment.json',
  envVar,
  reporters: ['cli', 'junit'],
  reporter: { junit: { export: 'reports/newman-results.xml' } }
}, (error, summary) => {
  if (error) {
    console.error(error);
    process.exitCode = 1;
    return;
  }
  if (summary.run.failures.length > 0) {
    console.error(`Newman reported ${summary.run.failures.length} failed request(s).`);
    process.exitCode = 1;
  }
});
