# Vizinho Vetorial

Encontre vetores próximos da consulta e compare similaridade de cosseno com distância euclidiana.

[**Abrir demonstração**](https://danielbosco5.github.io/vizinho-vetorial/) · [Ver dados fictícios](exemplo.json) · [Ver algoritmo](analise.js)

## Experimente

Use vetores com a mesma dimensão. Troque metrica entre cosseno e distancia. Use **Analisar** para recalcular e **Baixar resultado** para salvar o relatório completo em JSON.

### Resultado do exemplo

Indicador | Valor
---|---:
Mais próximo | livro
Dimensões | 3
Vetores | 5

## Como funciona

O cosseno compara a direção e a distância euclidiana leva em conta a escala. Experimente alternar a métrica para ver a troca entre livro e apostila. Os vetores didáticos do exemplo são inventados. Para usar embeddings reais, extraia todos com o mesmo modelo.

As barras mostram (1 + cosseno) / 2 ou 1 / (1 + distância). A tabela exibe as métricas originais.

## Executar localmente

Baixe o repositório e abra `index.html` no navegador. A página lê arquivos JSON de até 2 MB e exibe até 150 linhas na tabela. O cálculo roda no seu dispositivo, sem chaves de API ou dependências externas.

Para rodar os testes e reproduzir o exemplo pelo terminal, use Node.js 20 ou superior.

```sh
node --test teste.cjs
node -e "console.table(require('./analise.js')(require('./exemplo.json')).linhas)"
```

[Outros projetos de IA de Daniel Bosco](https://github.com/Danielbosco5#ferramentas-de-ia)
