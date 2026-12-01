// Configuration des tests du jeu (Playwright Test).
//  - projet « critique » (bloque la mise en production) : chromium + webkit-iphone
//  - projets « étendus » (chaque nuit / à la demande) : firefox, pixel, ipad, desktop-hd, petit-ecran
import { defineConfig, devices } from '@playwright/test';
const CHROME = process.env.CHROME_PATH ? { launchOptions: { executablePath: process.env.CHROME_PATH, args: ['--autoplay-policy=no-user-gesture-required'] } } : { launchOptions: { args: ['--autoplay-policy=no-user-gesture-required'] } };
const FULL = !!process.env.FULL; // FULL=1 : tous les appareils + tests longs
export default defineConfig({
  testDir: 'tests/game',
  timeout: 120_000,
  expect: { timeout: 10_000 },
  fullyParallel: false,
  workers: process.env.CI ? 2 : 1,
  retries: process.env.CI ? 1 : 0,
  outputDir: 'test-results/pw',
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'playwright-report' }], ['json', { outputFile: 'test-results/results.json' }]],
  use: { baseURL: 'http://localhost:4173', trace: 'retain-on-failure', screenshot: 'only-on-failure' },
  webServer: { command: 'node scripts/serve.mjs', env: { DIR: 'dist-test', PORT: '4173' }, url: 'http://localhost:4173', reuseExistingServer: true, timeout: 30_000 },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 720 }, ...CHROME } },
    { name: 'webkit-iphone', use: { ...devices['iPhone 13'] }, grepInvert: /@chromium-only/ },
    ...(FULL ? [
      { name: 'firefox', use: { ...devices['Desktop Firefox'] }, grep: /@compat/ },
      { name: 'pixel-7', use: { ...devices['Pixel 7'], ...CHROME }, grep: /@compat/ },
      { name: 'ipad', use: { ...devices['iPad (gen 7)'] }, grep: /@compat/ },
      { name: 'desktop-hd', use: { ...devices['Desktop Chrome'], viewport: { width: 1920, height: 1080 }, ...CHROME }, grep: /@compat/ },
      { name: 'petit-ecran', use: { ...devices['Galaxy S5'], ...CHROME }, grep: /@compat/ },
    ] : []),
  ],
});
