import { defineConfig, devices } from "@playwright/test";

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = {
  testDir: "./tests",
  testMatch: "**/*.spec.js",
  retries: 1,
  workers: 3,

  timeout: 40 * 1000,
  expect: {
    timeout: 5000,
  },
  reporter: "html",
  projects: [
    {
      name: "firefox",
      use: {
        browserName: "firefox",
        headless: false,
        screnshot: "of",
        trace: "on",
        // ...devices["iPhone 11"],
      },
    },
    {
      name: "chrome",
      use: {
        browserName: "chromium",
        headless: false,
        screnshot: "on",
        //svideo: "retain-on-failure",
        // ignoreHttpsErrors: true,
        //permissions: ['geolocation'],// if browser will ask for geolocation this will press"allow"
        trace: "on",
        //viewport: { width: 720, height: 720 },
      },
    },
  ],
};
module.exports = config;
