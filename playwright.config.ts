import { defineConfig } from '@playwright/test'
import { config as envConfig } from 'dotenv'

envConfig({ quiet: true })

export default defineConfig({
	projects: [
		{
			name: 'examples',
			testDir: './test/examples',
		},
	],
	outputDir: './test-reports/results',
	reporter: [
		['junit', { outputFile: './test-reports/junit/results.xml' }],
		['html', { outputFolder: './test-reports/html' }],
		['list'],
	],
	timeout: 10 * 60000,
	repeatEach: 1,
	retries: 1,
	workers: 1,
	expect: {
		timeout: 10000,
	},
	use: {
		viewport: { width: 1360, height: 768 },
		browserName: 'chromium',
		actionTimeout: 5000,
		navigationTimeout: 30000,
		screenshot: 'only-on-failure',
		trace: 'retain-on-failure',
		video: 'on',
	},
})
