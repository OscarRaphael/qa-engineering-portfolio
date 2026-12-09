const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: process.env.CYPRESS_BASE_URL || "https://serverest.dev",
    specPattern: "cypress/api/**/*.cy.js",
    supportFile: false,
    fixturesFolder: false,
    screenshotOnRunFailure: false,
  },
});
