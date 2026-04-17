import { test } from '../fixtures/checkmate'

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
				A pagina do modelo qwen3-vl:235b e exibida com os detalhes,
				descrevendo suas funcionalidades e capacidades.`,
			})
		})
	})
})
