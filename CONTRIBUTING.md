# Como contribuir

Obrigado pelo interesse! Este é um protótipo acadêmico, e sugestões de acessibilidade são bem-vindas.

## Relatar um problema

Abra uma *issue* informando: página, o que você esperava, o que aconteceu, navegador e, se
usar tecnologia assistiva, qual (por exemplo, NVDA, VoiceOver, ampliador). Se possível,
indique o critério da WCAG 2.2 envolvido.

## Enviar uma alteração

1. Crie uma branch a partir de `main` (`git checkout -b melhoria-descricao-curta`).
2. Mantenha HTML semântico: use `button` para ações, `a` para navegação, `label` em todo campo.
3. Não use cor como única forma de informação e mantenha contraste mínimo de 4,5:1 (texto) e 3:1 (bordas e ícones).
4. Percorra a página só com o teclado antes de enviar.
5. Preencha o [checklist de acessibilidade](docs/CHECKLIST-ACESSIBILIDADE.md) na descrição do *pull request*.
6. Mensagens de commit curtas, no imperativo (ex.: "Corrige rótulo do campo de telefone").

## Escopo

Mantenha o site estático e sem dependências externas. Dados de cursos são de demonstração;
não inclua dados pessoais reais em exemplos ou testes.
