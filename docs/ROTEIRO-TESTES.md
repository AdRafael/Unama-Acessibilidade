# Roteiro de testes

Compara o site original (**C0**, <https://vest.unama.br/>) com o protótipo (**C1**, este repositório).

## Preparação
- Mesmo navegador e versão, mesma resolução, mesmo leitor de tela e mesmos avaliadores nas duas condições.
- Alterne entre avaliadores quem começa por C0 ou C1 (reduz efeito de aprendizado).
- Registre os dados em planilha, uma aba por experimento, com data, avaliador e versão das ferramentas.

## E1: Verificação automatizada
1. Rode WAVE, AChecker e ASES em C0 e C1 (para o C1, abra o HTML localmente ou use o servidor local).
2. Registre erros e alertas por ferramenta e por princípio (perceptível, operável, compreensível, robusto).
3. Redução = (erros C0 − erros C1) ÷ erros C0 × 100.

## E2: Inspeção manual do código (conforme / não conforme / não aplicável)
`alt` adequado; `label` e `fieldset/legend`; um `h1` e níveis sem saltos; links com finalidade clara;
componentes expansíveis com `aria-expanded`/`aria-controls`; `lang`; pontos de referência.

## E3: Navegação por teclado (somente Tab, Shift+Tab, Enter, Espaço, Esc e setas)
Recarregue a página entre as tarefas. Registre: concluída (sim/não), teclas pressionadas, tempo (s) e armadilha de foco.

| # | Tarefa | Conclusão esperada |
|---|---|---|
| T1 | Localizar a seção "Conheça nossas modalidades de ensino" | Foco no primeiro link da seção |
| T2 | Selecionar um estado e uma cidade (no C1, na página de cursos; use PA e Belém) | Campos mostram o valor escolhido |
| T3 | Buscar o curso "Enfermagem" | Busca executada e lista atualizada |
| T4 | Abrir e fechar uma pergunta do FAQ | Resposta aparece e depois some |
| T5 | Acessar a Área do candidato | Foco no link e Enter abre a página |


## E4: Contraste
Meça com Colour Contrast Analyser ou DevTools: texto do corpo, links, botões, texto sobre cards, placeholder,
bordas dos campos e indicador de foco, nos temas claro, escuro e alto contraste. Exigido: 4,5:1 (texto normal),
3:1 (texto grande, bordas e ícones). Cor institucional verde: `#04753e`.

## E5: Zoom e reflow
Zoom de 125%, 150%, 175% e 200%, em larguras de 320, 768 e 1024 px. Registre sobreposição, corte de conteúdo,
perda de funcionalidade e rolagem horizontal.

## E6: Leitor de tela (NVDA ou VoiceOver)
Navegue por título, por link e por formulário. Verifique se o leitor anuncia: rótulo e tipo dos campos,
grupo "Modalidade" com cada opção, nome e estado dos botões expansíveis, "Mais sobre o curso de [nome]" nos
links e "N cursos encontrados" ao buscar. Indicador: elementos anunciados corretamente ÷ total × 100.

## Observação
Os verificadores automáticos e os testes manuais com leitor de tela rodam com JavaScript ativado e não
mostram a dependência de JavaScript do protótipo. Registre-a como limitação.
