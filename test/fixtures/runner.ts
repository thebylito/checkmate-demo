import { Page } from '@playwright/test'
import {
    AiClient,
    BrowserToolRuntime,
    RuntimeConfig,
    StepExecution,
    ToolRegistry,
    createBrowserTools,
    createStepResultTools,
    Step
} from '@thebylito/checkmate'


/**
 * Runner sem ferramentas opcionais (ex: Salesforce).
 * Registra apenas os blocos essenciais: browser + step result.
 */
export class WebRunner {
    private readonly aiClient: AiClient

    constructor(page: Page) {
        const runtimeConfig = new RuntimeConfig()
        const browserRuntime = new BrowserToolRuntime(page)
        const toolRegistry = new ToolRegistry(runtimeConfig)
        toolRegistry.register(createStepResultTools())
        toolRegistry.register(createBrowserTools(browserRuntime))
        this.aiClient = new AiClient({ runtimeConfig, toolRegistry, page })
    }

    async teardown(): Promise<void> {
        return
    }

    async run(step: Step): Promise<void> {
        await new StepExecution(this.aiClient).run(step)
    }
}
