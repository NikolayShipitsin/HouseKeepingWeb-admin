import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  workers: 2,
  use: {
    ...devices['Desktop Chrome'],
    viewport: { width: 1440, height: 900 },
    channel: 'chrome', // установленный Chrome, отдельно скачивать браузер не нужно
    baseURL: 'http://localhost:4174',
    locale: 'ru-RU',
    timezoneId: 'Asia/Tbilisi',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'npx vite build && npx vite preview --port 4174 --strictPort',
    url: 'http://localhost:4174',
  },
})
