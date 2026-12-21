# Portfólio · Lucas Ortiz

Site-portfólio profissional de **Lucas Ortiz, Site Reliability Engineer**. É uma página única e estática, com navegação por âncoras, tema claro/escuro e foco em segurança, privacidade, acessibilidade e performance.

- **Stack:** Astro 7 (saída 100% estática), TypeScript `strictest`, CSS puro com variáveis.
- **JS no cliente:** só o toggle de tema (`public/theme.js`, ~1 KB). Sem frameworks de UI, sem scripts de terceiros, sem analytics.
- **Fontes e ícones self-hosted:** Inter e JetBrains Mono via `@fontsource-variable` (licença OFL). Logos de tecnologias em `src/assets/tech/`; o ícone do GitHub nos botões vem do [Simple Icons](https://simpleicons.org) (CC0).
- **Hospedagem:** Cloudflare Pages (headers de segurança via `public/_headers`).

## Como rodar

Pré-requisito: Node 26 LTS (veja `.nvmrc`).

```sh
npm ci              # instala exatamente o que está no lockfile (e ativa o hook de pre-commit)
npm run dev         # http://localhost:4321 com hot reload
npm run build       # gera dist/ e checa que não há script/estilo inline
npm run preview     # serve o dist/ (sem os headers de segurança)
npm run serve       # serve o dist/ aplicando public/_headers, em http://localhost:4322
npm run validate    # lint + prettier + astro check + build (o mesmo que o CI)
```

Outros comandos: `npm run lint`, `npm run format`, `npm run check`, `npm run images` e `npm run og`.

## Estrutura

```text
src/
  data/        # TODO o conteúdo do site (edite aqui)
    shared.ts  # dados iguais em todos os idiomas: links, datas, tecnologias, certificações
    pt-BR.ts   # textos em português
    schema.ts  # schema Zod: o build quebra se faltar algum campo
  i18n/        # idiomas suportados e rótulos de interface (menu, botões)
  components/  # um componente por seção (sem texto fixo)
  layouts/     # <head>, SEO, Open Graph e JSON-LD
  pages/       # index, 404, sitemap.xml, robots.txt, .well-known/security.txt
  styles/      # tokens.css (cores, tipografia) e global.css
  assets/      # imagens tratadas (foto, logos, badges)
public/        # _headers, favicon, og.png, theme.js
scripts/       # tratamento de imagens, OG, checagem de inline, servidor local
private/       # originais com metadados — ignorado pelo git
```

## Como editar o conteúdo

Você não precisa mexer nos componentes. Todo o conteúdo fica em `src/data/`.

- **Textos (apresentação, sobre, descrições, contato):** `src/data/pt-BR.ts`.
- **Links (LinkedIn, GitHub, e-mail alias, currículo):** `links` em `src/data/shared.ts`. Um link `null` esconde o botão correspondente.
- **Tecnologias:** `tech` em `src/data/shared.ts`. Cada item tem `name`, `logo` (nome do arquivo em `src/assets/tech/`, ou `null` para só texto) e `level` (`'daily'` = uso no dia a dia, `'learning'` = estudando). Categorias vazias não aparecem.
- **Certificações:** `certifications` em `src/data/shared.ts` (`year`, `credlyUrl` e `badge`).
- **Projetos:** `projects` em `shared.ts` (link e status) e o nome/descrição em `pt-BR.ts`, com o mesmo `id`.

### Como adicionar uma experiência na linha do tempo

1. Em `src/data/shared.ts`, adicione um item em `experiences`. A ordem do array é a ordem do site, então coloque o mais recente no topo:

   ```ts
   {
     id: 'empresa-x',
     company: 'Empresa X',
     logo: 'empresa-x',     // nome do arquivo em src/assets/logos/ (sem extensão), ou null
     start: '2023-02',      // AAAA-MM
     end: '2024-10',        // AAAA-MM, ou null se for o emprego atual
     current: false,
     tags: ['AWS', 'Terraform'],
   },
   ```

2. Em `src/data/pt-BR.ts`, adicione o texto com o **mesmo `id`** em `experiences`:

   ```ts
   'empresa-x': {
     role: 'DevOps Engineer',
     team: null,
     description: null,
     highlights: ['Bullet de impacto com número.', 'Outro bullet.'],
   },
   ```

3. Rode `npm run dev` para conferir. Se faltar o texto de algum `id`, o build avisa.

### Como trocar a foto (e adicionar logos e badges)

As imagens originais **nunca** entram no repositório, porque podem ter EXIF, GPS e o nome do autor.

1. Coloque os originais em `private/` (pasta ignorada pelo git):
   - foto do hero: `private/profile.jpg` (ou `.png`, `.webp`, `.heic`)
   - logos das empresas: `private/logos/<id>.png` (ou `.svg`), ex.: `private/logos/pagbank.png`
   - badges das certificações: `private/badges/<id>.png`, ex.: `private/badges/aws-devops-pro.png`
   - logos das tecnologias: `private/tech/<nome>.png`, ex.: `private/tech/aws.svg`
   - currículo (opcional): `private/cv.pdf`. Precisa de `npm install -D -E pdf-lib` antes.
2. Rode `npm run images`. O script reencoda tudo sem metadados e confere que nada sobrou. As saídas vão para `src/assets/photo/profile.jpg`, `src/assets/logos/*.png` e `src/assets/badges/*.png` (e `public/lucas-ortiz-cv.pdf`). SVGs viram PNG para evitar SVG com script embutido.
3. Aponte os nomes em `src/data/shared.ts` (`logo`, `badge`; para o currículo, `links.resume: '/lucas-ortiz-cv.pdf'`).
4. Commite só os arquivos tratados.

Com a foto em `src/assets/photo/profile.jpg`, o hero passa a mostrá-la automaticamente, com AVIF/WebP em vários tamanhos.

## Deploy

O site é estático: o build gera `dist/`. Nada foi configurado na sua conta. Estes são os passos manuais.

### Opção A: integração Git da Cloudflare Pages (recomendada)

A mais simples, sem tokens no GitHub.

1. Crie uma conta grátis na Cloudflare e vá em **Workers & Pages → Create → Pages → Connect to Git**.
2. Autorize o acesso **só** ao repositório `portfolio`.
3. Configure: framework preset `Astro`, build command `npm run build`, output directory `dist`, variável de ambiente `NODE_VERSION=26`.
4. O nome do projeto define a URL: `lucasortiz` vira `https://lucasortiz.pages.dev`. Se o nome estiver ocupado, escolha outro e atualize `SITE_URL` em `astro.config.mjs`.
5. Cada push na `main` publica. PRs ganham um preview automático.

### Opção B: GitHub Actions + `cloudflare/wrangler-action`

Bom se quiser que o deploy só aconteça depois do CI passar.

1. Na Cloudflare, crie um projeto Pages do tipo **Direct Upload** e um **API Token** com a permissão `Cloudflare Pages: Edit`, limitado à sua conta.
2. No GitHub, em **Settings → Secrets and variables → Actions**, crie os secrets `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID`.
3. Adicione um job de deploy (com `needs: [build, audit, gitleaks]`, a action fixada por SHA e `permissions: contents: read`) rodando `wrangler pages deploy dist --project-name=lucasortiz`.

A desvantagem é que existe um token de deploy guardado no GitHub, que precisa ser rotacionado.

### Alternativa: GitHub Pages (e o que se perde)

O GitHub Pages é grátis e fica no ecossistema do GitHub (URL `https://lucas-ortiz-sre.github.io/portfolio/`, ou `lucas-ortiz-sre.github.io` com um repositório chamado `Lucas-Ortiz-SRE.github.io`). **Mas ele não permite headers HTTP customizados**, então `public/_headers` é ignorado:

- só dá para colocar a CSP via `<meta http-equiv>`, e por `<meta>` as diretivas `frame-ancestors`, `report-uri` e `sandbox` não funcionam;
- não há `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, `X-Frame-Options` nem `Referrer-Policy` via header (este último dá para fazer por `<meta>`);
- o HSTS fica por conta do GitHub (o `github.io` já está na lista de preload), sem controle seu;
- a nota no securityheaders.com cai bastante.

A Netlify (`*.netlify.app`) também aceita um arquivo `_headers` com a mesma sintaxe e seria uma alternativa equivalente à Cloudflare.

## Segurança

### Checklist

- [x] CSP restritiva sem `unsafe-inline`/`unsafe-eval` (`script-src 'self'`, `style-src 'self'`, `frame-ancestors 'none'`, `base-uri 'self'`, `form-action 'none'`, `object-src 'none'`).
- [x] Build sem nada inline: `build.inlineStylesheets: 'never'`, `assetsInlineLimit: 0`, e `scripts/check-no-inline.mjs` quebra o build se aparecer script, estilo ou handler inline.
- [x] HSTS, `nosniff`, `Referrer-Policy`, `Permissions-Policy` negando tudo, COOP e CORP `same-origin`, `X-Frame-Options: DENY`.
- [x] `/.well-known/security.txt` com `Expires` renovado a cada build.
- [x] Links externos com `rel="noopener noreferrer"` (componente `ExternalLink`).
- [x] Sem formulários, sem backend, sem cookies, sem rastreadores ou scripts de terceiros.
- [x] Dados pessoais mínimos: sem telefone, endereço, documentos, data de nascimento ou e-mail pessoal; sem nomes de clientes da consultoria.
- [x] Imagens e PDFs sem metadados (`npm run images`); originais em `private/`, fora do git.
- [x] Gitleaks no pre-commit (`.githooks/pre-commit`) e no CI.
- [x] Dependências mínimas e com versão exata, lockfile commitado, `npm audit --audit-level=high` e `npm audit signatures` no CI.
- [x] Dependabot para npm e GitHub Actions.
- [x] GitHub Actions com `permissions: contents: read` por padrão, `persist-credentials: false` e actions fixadas por SHA.
- [ ] `security.txt` com o e-mail alias (TODO).
- [ ] Testar o site publicado no securityheaders.com e no Mozilla Observatory (ver abaixo).

### Conferindo os headers

Localmente, sem instalar nada:

```sh
npm run build
npm run serve          # em outro terminal:
curl -I http://localhost:4322/
```

Depois do deploy:

1. **securityheaders.com:** cole a URL (ex.: `https://lucasortiz.pages.dev`) e clique em _Scan_. Com o `_headers` atual, a meta é **A** ou **A+**.
2. **Mozilla Observatory** (`developer.mozilla.org/observatory`): cole o domínio e rode o scan. A meta é **A** ou superior. O relatório explica cada ponto.
3. Opcional: depois de algumas semanas estável em HTTPS, dá para adicionar `preload` ao HSTS. Isso só faz sentido com domínio próprio (não com `*.pages.dev`).

### Dependências de supply chain conhecidas

Hoje o `npm audit` mostra avisos de severidade **moderada** em `css-what`, usado pelo `svgo` dentro do Astro, só em tempo de build. Não há vulnerabilidade alta nem crítica, que é o critério do CI. O Dependabot vai propor a atualização quando o Astro publicar a correção.

## Licença

O código é do autor. O conteúdo, as fotos e as marcas pertencem aos respectivos donos.
