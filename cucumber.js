module.exports = {
  default: {
    require: [
      "tests/steps/**/*.ts",
      'tests/support/world.ts',
      'tests/support/hooks.ts',
    ],
    requireModule: [
      "ts-node/register"
    ],
    format: [
      "progress",
      "json:reports/cucumber_report.json"
    ],
    publishQuiet: true,
    paths: ['tests/**/*.feature'],
    parallel: 1,
    worldParameters: {
      baseUrl: process.env.BASE_URL || '',
      email: process.env.USER_EMAIL || '',
      password: process.env.USER_PASSWORD || ''
    }
  }
};