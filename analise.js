'use strict';

function exigir(condicao, mensagem) {
  if (!condicao) throw Error(mensagem);
}

function lista(valor, nome, limite = 1000) {
  exigir(Array.isArray(valor) && valor.length > 0 && valor.length <= limite,
    nome + ' deve ter de 1 a ' + limite + ' itens.');
  return valor;
}

function arredondar(valor) {
  return Number(valor.toFixed(5));
}

function analisar({metrica, consulta, vetores}) {
  const cosseno = metrica === 'cosseno';
  exigir(cosseno || metrica === 'distancia', 'Escolha cosseno ou distancia.');
  lista(consulta,'Consulta',10000);
  function norma(v) {
    exigir(Array.isArray(v) && v.length === consulta.length && v.every(x => Number.isFinite(x) && Math.abs(x) <= 1e30),
      'Use números finitos de mesma dimensão, com magnitude de até 10³⁰.');
    const valor = Math.hypot(...v);
    exigir(valor > 0, 'O cosseno exige vetores não nulos.');
    return valor;
  }
  const base = norma(consulta);
  exigir(vetores && typeof vetores === 'object' && !Array.isArray(vetores), 'Informe os vetores por nome.');
  const itens = lista(Object.entries(vetores),'Vetores').map(([id,v]) => {
    const tamanho = norma(v);
    const cos = v.reduce((s, x, i) => s + x / tamanho * (consulta[i] / base), 0);
    const distancia = Math.hypot(...v.map((x,i) => x - consulta[i]));
    const score = cosseno ? (1 + Math.max(-1, Math.min(1,cos))) / 2 : 1 / (1 + distancia);
    return {id,cos,distancia,score};
  }).sort((a,b) => b.score - a.score);
  return {
    indicadores:[['Mais próximo',itens[0].id],['Dimensões',consulta.length],['Vetores',itens.length]],
    barras:itens.slice(0,6).map(x => [x.id,x.score,arredondar(x.score)]),
    colunas:['Vetor','Cosseno','Distância'],linhas:itens.map(x => [x.id,arredondar(x.cos),arredondar(x.distancia)])
  };
}

if (typeof module !== 'undefined') module.exports = analisar;
