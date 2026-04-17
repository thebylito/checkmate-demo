import { test as base } from '@playwright/test'
import { WebRunner } from './runner'

type CheckmateFixtures = {
	ai: WebRunner
}

export const test = base.extend<CheckmateFixtures>({
	ai: async ({ page }, use) => {
		const ai = new WebRunner(page)
		await use(ai)
		await ai.teardown()
	},
})
