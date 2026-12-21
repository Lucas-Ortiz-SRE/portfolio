# Portfólio · Lucas Ortiz

Site-portfólio profissional de **Lucas Ortiz, Site Reliability Engineer**. É uma página única e estática, com navegação por âncoras, tema claro/escuro e foco em segurança, privacidade, acessibilidade e performance.

- **Stack:** Astro 7 (saída 100% estática), TypeScript `strictest`, CSS puro com variáveis.
- **JS no cliente:** só o toggle de tema (`public/theme.js`, ~1 KB). Sem frameworks de UI, sem scripts de terceiros, sem analytics.
- **Fontes e ícones self-hosted:** Inter e JetBrains Mono via `@fontsource-variable` (licença OFL). Logos de tecnologias em `src/assets/tech/`; o ícone do GitHub nos botões vem do [Simple Icons](https://simpleicons.org) (CC0).
- **Hospedagem:** GitHub Pages, com deploy pelo GitHub Actions.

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
- **Tecnologias:** `tech` em `src/data/shared.ts`. Cada item tem `name` e `logo` (nome do arquivo em `src/assets/tech/`, ou `null` para só texto). Categorias vazias não aparecem.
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

O site é estático (o build gera `dist/`) e vai para o **GitHub Pages**, em <https://lucas-ortiz-engineer.github.io>.

- Quatro ambientes, cada um em uma branch. `np`, `dev` e `qa` são públicos, mas têm `noindex`:

  | Branch | Endereço                                      | Para quê                             |
  | ------ | --------------------------------------------- | ------------------------------------ |
  | `main` | <https://lucas-ortiz-engineer.github.io>      | Produção                             |
  | `np`   | <https://lucas-ortiz-engineer.github.io/np/>  | O que está pronto para ir à produção |
  | `dev`  | <https://lucas-ortiz-engineer.github.io/dev/> | Experimentos e repaginação           |

| `qa` | <https://lucas-ortiz-engineer.github.io/qa/> | Testes de ideias antes de irem para a `dev` |

- O `.github/workflows/ci.yml` publica a cada push em uma delas, só depois de build, audit e gitleaks passarem. Tudo vai no mesmo pacote; as branches que não receberam o push entram na última versão que passou no CI. Faça um push por vez: com vários na fila, o GitHub cancela os do meio.
- Para testar um ambiente localmente: `npm run build -- --base /dev/`. Não há token guardado: a autenticação é por OIDC.
- Para esse endereço, o repositório precisa se chamar `lucas-ortiz-engineer.github.io`, com **Settings → Pages → Source: GitHub Actions**. Enquanto o Pages não estiver ativado, o job de deploy é pulado.

O GitHub Pages **não permite headers HTTP customizados**, então `public/_headers` é ignorado lá:

- a CSP vai por `<meta http-equiv>` (em `src/layouts/`), sem `frame-ancestors`, que não funciona por `<meta>`;
- não há `Permissions-Policy`, COOP, CORP, `X-Frame-Options` nem `nosniff` próprios;
- o HSTS fica por conta do GitHub.

Para ter todos os headers, a Cloudflare Pages e a Netlify leem o `public/_headers` sem mudanças (build `npm run build`, saída `dist`). Bastaria trocar `SITE_URL` em `astro.config.mjs`.

## Segurança

### Checklist

- [x] CSP restritiva, por `<meta>` e em `public/_headers`, sem `unsafe-inline`/`unsafe-eval` (`script-src 'self'`, `style-src 'self'`, `frame-ancestors 'none'`, `base-uri 'self'`, `form-action 'none'`, `object-src 'none'`).
- [x] Build sem nada inline: `build.inlineStylesheets: 'never'`, `assetsInlineLimit: 0`, e `scripts/check-no-inline.mjs` quebra o build se aparecer script, estilo ou handler inline.
- [x] Em `public/_headers` (não se aplica ao GitHub Pages): HSTS, `nosniff`, `Referrer-Policy`, `Permissions-Policy` negando tudo, COOP e CORP `same-origin`, `X-Frame-Options: DENY`.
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

1. **securityheaders.com:** cole a URL `https://lucas-ortiz-engineer.github.io` e clique em _Scan_. No GitHub Pages a nota fica baixa, porque ele só avalia headers. Com o `_headers` ativo em outra hospedagem, a meta seria **A** ou **A+**.
2. **Mozilla Observatory** (`developer.mozilla.org/observatory`): cole o domínio e rode o scan. O relatório explica cada ponto.
3. Opcional: depois de algumas semanas estável em HTTPS, dá para adicionar `preload` ao HSTS. Isso só faz sentido com domínio próprio.

### Dependências de supply chain conhecidas

Hoje o `npm audit` mostra avisos de severidade **moderada** em `css-what`, usado pelo `svgo` dentro do Astro, só em tempo de build. Não há vulnerabilidade alta nem crítica, que é o critério do CI. O Dependabot vai propor a atualização quando o Astro publicar a correção.

## Licença

O código é do autor. O conteúdo, as fotos e as marcas pertencem aos respectivos donos.
