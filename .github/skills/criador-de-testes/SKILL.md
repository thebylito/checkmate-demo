---
name: 'criador-de-testes'
description: 'Criar, ajustar e executar testes E2E do Checkmate com instrucoes em portugues'
argument-hint: 'Descreva o fluxo, a URL, os dados de entrada e o resultado esperado'
---

## Purpose

Use esta skill quando a tarefa envolver criar, ajustar, estabilizar ou executar testes E2E com Playwright + Checkmate.

O objetivo nao e apenas escrever um spec.
O trabalho so termina quando o teste criado faz sentido no padrao do repositorio e foi executado no menor escopo util.

## Default Test Style

- Por padrao, os testes devem ser 100% em linguagem natural usando `ai.run()`
- Nao use fluxo hibrido com comandos diretos de Playwright, exceto se o usuario pedir explicitamente
- Use `test.describe`, `test.step` e passos curtos com uma intencao clara por etapa
- Escreva os textos de `action` e `expect` em portugues do Brasil
- Quando citar labels, placeholders, botoes e headings, use o texto real visivel na interface

## Check First

- `test/examples/web/website-testing.spec.ts` — padrao web multiplos formatos
- `test/examples/salesforce/trial-dev-org.spec.ts` — padrao multi-step com Salesforce
- `test/examples/ollama.spec.ts` — padrao do repositorio em portugues
- `test/fixtures/checkmate.ts`
- `playwright.config.ts`
- `package.json`

## How To Write The Test

1. Estruture o teste no padrao do repositorio

- importe o fixture `test` de `test/fixtures/checkmate.ts`
- agrupe com `test.describe(...)`
- separe o fluxo em `test.step(...)`
- em cada etapa, chame `await ai.run({ action, expect })`

2. Escreva instrucoes boas para o agente

- prefira frases imperativas diretas
- diga exatamente qual fluxo seguir
- em telas ambiguas, diga explicitamente o que nao deve ser clicado
- se a pagina for ruidosa, use `search` e `topPercent`

3. Escreva expectativas verificaveis

- a expectativa deve descrever o estado final observavel da etapa
- prefira headings, secoes, labels, placeholders, URLs ou conteudo visivel especifico
- nao use expectativa vaga como "a tela carregou corretamente"

## Examples

### Teste de etapa unica (padrao basico)

```ts
import { test } from '../fixtures/checkmate'

test.describe('single-step : exemplos rapidos', async () => {
	test('busca no huggingface', async ({ ai }) => {
		await test.step('Acessa a pagina e busca o modelo', async () => {
			await ai.run({
				action: `
				Acesse https://huggingface.co.
				Digite 'Qwen3-VL-4B' na barra de busca.
				Clique no link 'Qwen/Qwen3-VL-4B-Instruct' nos resultados.`,
				expect: `
				A pagina do modelo Qwen3-VL-4B-Instruct e exibida com os detalhes do modelo.`,
			})
		})
	})
})
```

### Teste de etapa unica com search e topPercent

Use `search` para filtrar o snapshot por termos relevantes e `topPercent` para limitar a area lida quando a pagina for muito grande.

```ts
test('busca na biblioteca publica - filtro ativado', async ({ ai }) => {
	await test.step('disponibilidade do livro', async () => {
		await ai.run({
			action: `
			Acesse https://www.nypl.org.
			Busque por 'The Catcher in the Rye'.`,
			expect: `
			As informacoes de disponibilidade nas filiais fisicas sao exibidas.`,

			search: ['search', 'the catcher in the rye', 'shelf'],
			topPercent: 10,
		})
	})
})
```

### Teste multi-step com beforeEach

Use `test.beforeEach` quando todos os casos de um `describe` partem do mesmo estado inicial.

```ts
test.describe('multi-step : Polymer Shop : modo completo', async () => {
	test.beforeEach(async ({ ai }) => {
		await ai.run({
			action: `Acesse https://shop.polymer-project.org/`,
			expect: `A pagina inicial do Polymer Shop esta carregada`,
		})
	})

	test('fluxo completo de compra', async ({ ai }) => {
		await test.step('Seleciona produto', async () => {
			await ai.run({
				action: `
				Clique em "Shop Now" na categoria "Men's Outerwear".
				Clique no primeiro produto: "Men's Tech Shell Full-Zip".`,
				expect: `A pagina de detalhes do produto e exibida com titulo, preco e seletores.`,
			})
		})

		await test.step('Adiciona ao carrinho e vai para o checkout', async () => {
			await ai.run({
				action: `
				Clique em "Add to Cart".
				Clique em "Checkout" no dialogo "Added to cart".`,
				expect: `A pagina de checkout carrega com o "Order Summary" correto.`,
			})
		})
	})
})
```

### Teste multi-step de aplicacao SaaS (exemplo Salesforce)

Mostra como separar claramente cada etapa de um fluxo real de negocio.

```ts
test.describe('org de desenvolvimento : salesforce', async () => {
	test('criar novo registro de conta no app Sales', async ({ ai }) => {
		await test.step('Faz login na org', async () => {
			await ai.run({
				action: `Faca login na org do Salesforce`,
				expect: `A org carrega com sucesso e o usuario esta autenticado.`,
			})
		})

		await test.step('Abre o app Sales pelo App Launcher', async () => {
			await ai.run({
				action: `
				Clique no icone do App Launcher (grade de nove pontos) no canto superior esquerdo.
				Digite 'Sales' na barra de busca do App Launcher.
				Clique no app chamado exatamente 'Sales' nos resultados.`,
				expect: `O app Sales abre no contexto Lightning.`,
			})
		})

		await test.step('Navega para a aba Accounts', async () => {
			await ai.run({
				action: `Clique na aba 'Accounts' dentro do app Sales.`,
				expect: `A aba Accounts esta ativa e uma lista de contas e exibida.`,
			})
		})

		await test.step('Cria um novo registro de Account', async () => {
			await ai.run({
				action: `
				Clique no botao 'New' para criar um novo registro de Account.
				Preencha o campo 'Account Name' com 'Agentic Test Account' seguido de uma string alfanumerica aleatoria.
				Nao salve nem preencha nenhum outro campo.`,
				expect: `O formulario 'New Account' e exibido com os dados preenchidos.`,
			})
		})

		await test.step('Salva o registro', async () => {
			await ai.run({
				action: `Clique no botao 'Save' no formulario 'New Account'.`,
				expect: `O registro foi salvo com sucesso e a tela de detalhes e exibida.`,
			})
		})
	})
})
```

### Teste do repositorio em portugues

Referencia de como usar instrucoes em portugues com texto da interface em ingles entre aspas.

```ts
test.describe('ollama : busca de modelos', async () => {
	test('navega ate a pagina do modelo qwen3-vl:235b', async ({ ai }) => {
		await test.step('Acessa ollama.com e busca o modelo', async () => {
			await ai.run({
				action: `
				Acesse https://ollama.com.
				Digite 'qwen3' na barra de busca 'Search models'.
				Clique no link 'qwen3-vl' nos resultados.
				Clique no link 'qwen3-vl:235b' na lista de modelos.`,
				expect: `
				A pagina do modelo qwen3-vl:235b e exibida com os detalhes.`,
			})
		})
	})
})
```

## Language Rules

- As instrucoes do teste devem ficar em portugues para o QA conseguir ler e manter
- Os nomes de `test.describe`, `test(...)` e `test.step(...)` tambem devem ficar em portugues sempre que fizer sentido
- Se a interface estiver em ingles, mantenha o texto visivel original apenas dentro da instrucao, entre aspas

```ts
await ai.run({
	action: `
	Acesse https://exemplo.com.
	Preencha o campo "Email" com 'qa@empresa.com'.
	Clique no botao "Entrar".
	Nao use o fluxo de SSO.`,
	expect: `
	O dashboard autenticado e exibido com a secao "Projetos" visivel.`,
})
```

## Where To Place The Test

- `test/examples/` para exemplos de uso do pacote
- se surgir uma nova familia de testes, crie a pasta apropriada e atualize `playwright.config.ts`

## Execution Rules

- Execute sempre o menor comando util primeiro
- Prefira `npm run test:examples -- test/examples/arquivo.spec.ts`
- Se criar um novo grupo de testes, adicione um projeto em `playwright.config.ts` e um script correspondente em `package.json`

## Stability Rules

- Se houver mais de um fluxo possivel na pagina, proiba explicitamente o fluxo errado
- Se o agente estiver desviando, torne a instrucao mais concreta antes de tentar mudar o runtime
- Use `search` para concentrar o snapshot em termos importantes da etapa
- Use `topPercent` quando a pagina tiver muito conteudo irrelevante

## After Running

- Se falhar, inspecione screenshot, trace ou `error-context.md`
- ajuste primeiro o prompt natural do teste antes de partir para solucao estrutural
- repita a execucao no menor escopo possivel

## Done Criteria

- o spec foi criado ou ajustado no padrao do repositorio
- as instrucoes do teste estao em portugues
- o comando mais especifico foi executado
- o resultado final foi verificado
- se houve nova suite, `playwright.config.ts` e `package.json` ficaram alinhados
