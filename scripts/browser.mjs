import { chromium } from 'playwright';
import { existsSync } from 'node:fs';

export function launch() {
  const options = process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH }
    : existsSync(chromium.executablePath())
      ? {}
      : { channel: 'chrome' };
  return chromium.launch({ ...options, headless: true });
}
