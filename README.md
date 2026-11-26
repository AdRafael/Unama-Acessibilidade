# Protótipo acessível do portal de graduação da UNAMA

Protótipo acadêmico de uma versão mais acessível da página de graduação da UNAMA
(<https://vest.unama.br/>), desenvolvido como produto tecnológico de um artigo científico
sobre acessibilidade web (WCAG 2.2 e eMAG).

> **Aviso.** Este projeto é um estudo acadêmico. Não é o site oficial, não tem vínculo
> com a UNAMA e não envia dados a nenhum servidor. Cursos, valores, descrições, o teste
> vocacional e a tela de login são dados de demonstração. O brasão (`assets/images/unama-logo.png`)
> foi fornecido pelos autores; é marca da UNAMA e não é coberto pela licença deste repositório.

## Protótipo 

Páginas (estrutura abaixo): início, busca de cursos, detalhe do curso, inscrição, login,
confirmação de envio e teste vocacional. Recursos de acessibilidade aplicados:

- Link "Pular para o conteúdo principal", pontos de referência (`header`, `nav`, `main`, `footer`) e hierarquia de títulos.
- Formulários com `label` associado, grupos em `fieldset/legend`, dicas de formato e `autocomplete`.
- Validação com resumo de erros (foco no resumo, links para cada campo) e mensagem junto de cada campo.
- Busca de cursos por estado, cidade, área, nome e modalidade, com o resultado anunciado por região `role="status"` (a cidade só é habilitada depois de escolher o estado).
- FAQ expansível com botões nativos, `aria-expanded` e `aria-controls`.
- Navegação completa por teclado, foco visível de 3 px e alvos de toque de pelo menos 44 px.
- Cor institucional verde `#04753e` com contraste calculado em ≥ 4,5:1 sobre branco, tema escuro automático e modo de alto contraste.
- Texto ampliável (A−/A+), unidades relativas, layout fluido (reflow até 320 px) e respeito a `prefers-reduced-motion`.

## Estrutura

```
.
├── index.html
├── pages/
│   ├── cursos.html
│   ├── curso.html
│   ├── login.html
│   ├── inscricao.html
│   ├── sucesso.html
│   └── teste-vocacional.html
├── css/style.css
├── js/script.js
├── assets/images/unama-logo.png
└── docs/
    ├── ROTEIRO-TESTES.md
    └── CHECKLIST-ACESSIBILIDADE.md
```

## Como executar

O site é estático (HTML, CSS e JavaScript), sem dependências nem etapa de build.

**Opção 1: abrir direto.** Baixe ou clone o repositório e abra `index.html` no navegador.

**Opção 2: servidor local** (recomendado para testar como em produção):

```bash
git clone https://github.com/<AdRafael>/<Unama-Acessibilidade>.git
cd <repositorio>
python3 -m http.server 8000
```

Acesse <http://localhost:8000>.

## Como publicar no GitHub Pages

1. Envie os arquivos para o GitHub:

   ```bash
   git init
   git add .
   git commit -m "Primeira versão do protótipo acessível"
   git branch -M main
   git remote add origin https://github.com/<AdRafael>/<Unama-Acessibilidade>.git
   git push -u origin main
   ```

2. No repositório: **Settings → Pages → Build and deployment → Deploy from a branch**,
   escolha a branch `main` e a pasta `/ (root)`.
3. Aguarde a publicação. O endereço será `https://<AdRafael>.github.io/<Unama-Acessibilidade>/`.

Todos os links do site são relativos, então funcionam em subpasta.

## Limitações conhecidas

- **Dependência de JavaScript.** Cabeçalho e rodapé são HTML fixo, mas a lista de cursos,
  o detalhe do curso, as opções do campo "Curso" e dos filtros de estado e cidade, as perguntas do teste vocacional,
  o FAQ, a busca e a validação dos formulários são criados ou executados por `js/script.js`. Sem JavaScript,
  a navegação funciona, mas não há lista de cursos, e a inscrição e o teste não podem ser usados.
- **Sem back-end.** Formulários não enviam dados; login e inscrição são simulados.
- **Conteúdo parcial.** Apenas 10 cursos de demonstração, sem imagens de banner.
- **Validação com tecnologias assistivas** depende de testes manuais (ver `docs/ROTEIRO-TESTES.md`).

## Avaliação

O roteiro dos testes (verificação automatizada, inspeção de código, teclado, contraste,
zoom e leitor de tela) está em [`docs/ROTEIRO-TESTES.md`](docs/ROTEIRO-TESTES.md) e a
lista de conferência para novas alterações em
[`docs/CHECKLIST-ACESSIBILIDADE.md`](docs/CHECKLIST-ACESSIBILIDADE.md).

## Tecnologias

HTML5, CSS3 e JavaScript puro (ES5), sem bibliotecas externas e sem requisições de rede.

## Licença

Código sob licença MIT (ver [`LICENSE`](LICENSE)). Nomes, marcas e conteúdos institucionais
da UNAMA pertencem aos seus titulares e não são cobertos por esta licença.

## Autores e como citar

[Filipe Augusto C. Silva, André Vinícyus de O. Cruz, Adison R. S. Teixeira, Felipe G. de Sousa], UNAMA, 2026. 

Contribuições: veja [`CONTRIBUTING.md`](CONTRIBUTING.md).
