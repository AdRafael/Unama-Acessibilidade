# Checklist de acessibilidade para alterações

Marque antes de abrir um *pull request*. Critérios entre parênteses: WCAG 2.2.

## Estrutura e conteúdo
- [ ] Um único `h1` por página e níveis de título sem saltos (1.3.1, 2.4.6)
- [ ] `lang="pt-BR"` e `title` único e descritivo (3.1.1, 2.4.2)
- [ ] Pontos de referência: `header`, `nav`, `main`, `footer`; link "Pular para o conteúdo" (2.4.1)
- [ ] Imagens informativas com `alt` descritivo; decorativas com `alt=""` (1.1.1)
- [ ] Links com finalidade clara fora de contexto; sem "clique aqui" ou "leia mais" soltos (2.4.4)

## Formulários
- [ ] Todo campo com `label` associado (`for`/`id`); placeholder só como exemplo (1.3.1, 3.3.2)
- [ ] Grupos de opções em `fieldset` com `legend` (1.3.1)
- [ ] `autocomplete` nos campos de dados pessoais (1.3.5)
- [ ] Erros descritos em texto, junto do campo e em resumo, com `aria-invalid` (3.3.1, 3.3.3)
- [ ] Mudanças de status anunciadas (`role="status"`) (4.1.3)

## Teclado, foco e alvos
- [ ] Tudo operável só com teclado, sem armadilha de foco (2.1.1, 2.1.2)
- [ ] Ordem de foco lógica e foco sempre visível (2.4.3, 2.4.7, 2.4.11)
- [ ] Componentes com nome, função e estado (`aria-expanded`, `aria-pressed` etc.) (4.1.2)
- [ ] Alvos de pelo menos 24 × 24 px (o protótipo usa 44 px) (2.5.8)

## Visual
- [ ] Contraste de texto ≥ 4,5:1 e de bordas/ícones ≥ 3:1, nos temas claro, escuro e alto contraste (1.4.3, 1.4.11)
- [ ] Zoom de 200% e largura de 320 px sem rolagem horizontal nem perda de conteúdo (1.4.4, 1.4.10)
- [ ] Informação não depende só de cor (1.4.1)
- [ ] Movimento respeita `prefers-reduced-motion` (2.3.3)

## Robustez
- [ ] HTML válido (validador W3C) e sem IDs duplicados (4.1.1 histórico, boa prática)
- [ ] Conteúdo essencial testado com JavaScript desativado, ou limitação registrada no README
