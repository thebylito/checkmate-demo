# checkmate-test-ex

Projeto de exemplo que consome o pacote [`@thebylito/checkmate`](https://www.npmjs.com/package/@thebylito/checkmate) como dependência npm.

## Pré-requisitos

- Node.js 20+
- Uma chave de API compatível com OpenAI (ex: [Google Gemini](https://aistudio.google.com/app/apikey), grátis)

## Configuração

```bash
# 1. Configure as variáveis de ambiente
cp .env.example .env
# Edite .env com sua OPENAI_API_KEY e demais valores

# 2. Instale as dependências
npm install

# 3. Instale os browsers do Playwright
npx playwright install chromium
```

## Executar os testes

```bash
# Todos os testes
npm test

# Apenas os exemplos
npm run test:examples

# Ver relatório HTML após execução
npm run show:report
```

## Estrutura

```
checkmate-test-ex/
├── playwright.config.ts        # Configuração do Playwright
├── .env.example                # Template de variáveis de ambiente
├── test/
│   ├── fixtures/
│   │   ├── checkmate.ts        # Fixture que injeta o WebRunner
│   │   └── runner.ts           # Runner customizado sem ferramentas opcionais
│   └── examples/
│       └── ollama.spec.ts      # Teste de exemplo: busca de modelos no Ollama
```

## Como escrever testes

Importe o `test` do fixture e use `ai.run()` com `action` e `expect` em linguagem natural:

```ts
import { test } from '../fixtures/checkmate'

test.describe('meu fluxo', () => {
  test('cenário de exemplo', async ({ ai }) => {
    await test.step('descrição da etapa', async () => {
      await ai.run({
        action: `
        Acesse https://exemplo.com.
        Clique no botão "Entrar".`,
        expect: `
        O dashboard é exibido com o menu principal visível.`,
      })
    })
  })
})
```

## Runner Customizado

Este projeto usa um `WebRunner` próprio, composto diretamente dos blocos exportados pelo pacote, sem ferramentas que não são necessárias:

```ts
import { AiClient, BrowserToolRuntime, RuntimeConfig, StepExecution, ToolRegistry,
         createBrowserTools, createStepResultTools } from '@thebylito/checkmate'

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

  async run(step: Step): Promise<void> {
    await new StepExecution(this.aiClient).run(step)
  }

  async teardown(): Promise<void> {}
}
```

