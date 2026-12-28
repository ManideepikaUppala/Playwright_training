// @ts-check
import { defineConfig, devices } from '@playwright/test';


export default defineConfig({
  testDir: './tests',
  
 fullyParallel: false,
  
  reporter: [['html'],['allure-playwright']],
  
  use: {
   
    baseURL: 'https://freelance-learn-automation.vercel.app',

    trace: 'on-first-retry',

    screenshot: "only-on-failure",

    video:"retain-on-failure"
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },


  ],

});
