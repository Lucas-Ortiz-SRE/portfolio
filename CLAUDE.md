# CLAUDE.md — convenções do projeto

Portfólio profissional de Lucas Ortiz (SRE). Página única, estática, com foco em segurança, privacidade, acessibilidade e performance.

## Stack

- Astro 7 com `output: 'static'` e TypeScript no preset `strictest`.
- Node 26 LTS (`.nvmrc` e `engines`). Versões exatas no `package.json` (`.npmrc` com `save-exact`). O lockfile é commitado.
- CSS puro com variáveis (`src/styles/`). Sem Tailwind e sem frameworks de UI.
- Fontes self-hosted via `@fontsource-variable/*`. Logos de tecnologia em `src/assets/tech/` (enviadas pelo Lucas); ícone do GitHub nos botões via `simple-icons` (CC0).
- Imagens sempre via `astro:assets` (`<Picture>` com AVIF/WebP).

## Comandos

```sh
npm run dev           # servidor local
npm run build         # build estático em dist/ (+ checagem de inline)
npm run preview       # serve o dist/
npm run validate      # lint + prettier + astro check + build (o mesmo do CI)
npm run images        # trata as imagens de private/ (remove metadados) para src/assets/
```

## Regras que não podem ser quebradas

1. **Nunca inventar dados do Lucas.** Onde faltar informação, use um placeholder começando com `TODO:`. Antes de entregar, liste os TODOs com `git grep -n "TODO"`.
2. **Sem inline no HTML final.** Nada de `<script>` inline (exceto `application/ld+json`), nada de atributo `style=` nem `<style>`. Estilos vão em arquivos `.css` importados; JS de cliente vai em `public/*.js`. O `scripts/check-no-inline.mjs` roda depois do build e quebra se encontrar inline. Isso mantém a CSP do `public/_headers` sem `unsafe-inline`.
3. **Zero JS no cliente por padrão.** Hoje o único JS é `public/theme.js` (toggle de tema). Nada de scripts de terceiros, analytics ou pixels.
4. **Dados pessoais:** não publicar telefone, endereço, CPF/RG, data de nascimento nem e-mail pessoal. Não citar nomes de clientes da época de consultoria (descrever só setor e escala).
5. **Imagens e PDFs:** os originais ficam em `private/` ou `images/` (ignorados pelo git). Só a versão tratada pelo `npm run images` entra em `src/assets/`.
6. **Links externos** sempre pelo componente `ExternalLink.astro` (`rel="noopener noreferrer"`).
7. Não fazer deploy, criar contas, instalar ferramentas globais ou configurar serviços externos sem perguntar ao Lucas.

## Onde fica cada coisa

- `src/data/schema.ts`: schema Zod do conteúdo. `src/data/pt-BR.ts`: textos em português. `src/data/shared.ts`: dados que não mudam por idioma (links, datas, tecnologias, certificações).
- `src/i18n/`: idiomas suportados e rótulos de interface. O site é PT-BR primeiro; en-US, en-GB e es virão depois que o PT-BR estiver pronto.
- `src/components/`: um componente por seção, sem texto fixo (tudo vem de `src/data`).
- `src/styles/tokens.css`: cores, tipografia e espaçamentos (temas claro e escuro). `src/styles/global.css`: base, utilitários e animações.
- `public/_headers`: headers de segurança, usados pelo `npm run serve` (o GitHub Pages os ignora; lá a CSP vem do `<meta>` no layout, então mude os dois juntos). `public/.well-known/security.txt`.
- `scripts/`: utilitários de build e de imagem.

## Fluxo de trabalho

- Etapas pequenas, **um commit por etapa**, mensagens em Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `ci:`, `refactor:`, `style:`, `test:`).
- Toda mudança vai para o repositório no GitHub (conta `lucas-ortiz-engineer`).
- `main` é produção (`/`), `np` é o que está pronto para ir à produção (`/np/`) `dev` é a repaginação (`/dev/`) e `qa` é onde as ideias são testadas antes de irem para a `dev` (`/qa/`). Só a `main` não tem `noindex`. Nada vai para a `main` sem o Lucas aprovar. Links internos sempre com `import.meta.env.BASE_URL`.
- Antes de commitar: `npm run validate`. O hook de pre-commit roda o gitleaks.
- GitHub Actions: `permissions` mínimas e actions fixadas por SHA de commit (com a versão em comentário).
- Acessibilidade: WCAG 2.2 AA, um único `h1`, foco visível, `prefers-reduced-motion` respeitado.
