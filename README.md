# Portfólio de Gustavo Nicacio Aydelkop

Portfólio profissional em português brasileiro e inglês. Reúne seis estudos de caso em segurança, compiladores, tecnologia tributária, IoT, infraestrutura e jogos, além de projetos complementares, trajetória, competências, currículos e contato.

## Desenvolvimento local

Use Node.js 24 e npm.

```sh
npm ci
npm run dev
```

O Vite exibe o endereço de desenvolvimento. Para testar a saída de produção, execute `npm run build` e `npm run preview`.

## Validação

```sh
npm run typecheck
npm run lint
npm test
npm run build
npx playwright install chromium firefox
npm run test:e2e
npm audit
```

O Playwright testa a saída em `dist/` com os mesmos cabeçalhos definidos para a Vercel. Com a prévia aberta em `http://127.0.0.1:4173`, execute `npm run screenshots` para capturar a página inicial em 1440, 1280, 768 e 390 px, o menu escuro e os estudos de caso de C-ash e Tricomplex. As capturas são gravadas em `test-results/visual/`. É possível passar outro diretório com `npm run screenshots -- caminho`.

O workflow `.github/workflows/validate.yml` instala o lockfile, executa as verificações e valida o build com uma origem de exemplo em PRs e pushes na branch `main`.

## Segurança

O build verifica os arquivos autorizados para publicação. O workflow audita as dependências e usa Gitleaks no histórico e em `dist/`. Os testes de navegador iniciam uma prévia isolada para verificar a CSP aplicada. Use `npm run security:http` para verificar cabeçalhos e respostas HTTP nos domínios do portfólio. Consulte a [política de reporte](SECURITY.md) e o [relatório técnico](docs/security-hardening.md).

## Estrutura

| Arquivo ou diretório | Conteúdo |
| --- | --- |
| `src/content/profile.ts` | Perfil, links, experiência, formação, competências, currículos e interface bilíngue |
| `src/content/projects.ts` | Resumos, estudos de caso, diagramas e links de projetos |
| `src/App.tsx` e `src/components/` | Página inicial, estudos de caso e elementos compartilhados |
| `src/styles.css` | Tokens, temas, tipografia, layout responsivo e movimento reduzido |
| `src/routes.ts` e `src/metadata.ts` | URLs localizadas e metadados |
| `src/prerender.tsx` e `scripts/prerender.mjs` | HTML estático, metadados, sitemap, robots.txt e página 404 |
| `public/media/` | Retrato, favicon, imagens de compartilhamento e captura de Grimoria |
| `public/curriculos/` | Quatro versões públicas em PDF |
| `vercel.json` | Saída estática, URLs e cabeçalhos de segurança |

O build gera a versão em português em `/` e `/projetos/`, e a versão em inglês em `/en/` e `/en/projects/`. O HTML já contém o conteúdo e os metadados. React adiciona os controles interativos no navegador. As preferências de idioma e tema ficam no armazenamento local do visitante.

Para adicionar um estudo de caso, crie uma entrada com um slug único em `src/content/projects.ts`, preencha os dois idiomas e inclua o recurso visual correspondente. O build gera as páginas e as inclui na navegação e no sitemap.

## Currículos e imagem profissional

As quatro versões aprovadas para o portfólio estão disponíveis em PDF. Para atualizá-las, coloque as versões públicas revisadas em `public/curriculos/` e informe o caminho `/curriculos/nome-do-arquivo.pdf` no registro correspondente em `src/content/profile.ts`. O build confere o formato e a existência do arquivo antes de publicar os links de visualização e download. Revise o conteúdo e os metadados do PDF antes de publicá-lo.

A apresentação inicial usa um retrato fornecido pelo Gustavo e otimizado para a web.

## Deploy na Vercel

1. Após aprovar a publicação, envie a versão revisada ao GitHub e importe `G-Nicacio/Portfolio` como projeto Vite na Vercel.
2. Use Node.js 24. A configuração do repositório executa `npm ci`, roda `npm run build` e publica `dist/`.
3. Defina `SITE_URL` no ambiente **Production** com a origem HTTPS pública escolhida. O build usa essa origem nas URLs canônicas, nas referências entre idiomas, no Open Graph e no sitemap.
4. Execute o deploy de produção e confira a página inicial, um acesso direto a um estudo de caso em cada idioma e `/sitemap.xml`. [Documentação da Vercel](https://vercel.com/docs/project-configuration/vercel-json)

## Fontes públicas

- Privacy Inspector. [Repositório](https://github.com/G-Nicacio/plugin-firefox-cybersec) · [Resultados experimentais](https://github.com/G-Nicacio/plugin-firefox-cybersec/blob/main/docs/real-sites-results.md)
- C-ash. [Repositório e especificação](https://github.com/G-Nicacio/C-ash)
- Tricomplex. [Arquitetura e escopo](https://github.com/Tricomplex/tricomplex) · [Frontend](https://github.com/Tricomplex/tricomplex-frontend) · [Extractor](https://github.com/Tricomplex/back.extractor) · [Scraper](https://github.com/Tricomplex/back.scraper)
- Grimoria. A captura da tela de batalha foi publicada pela equipe na página do jogo. [Página no itch.io](https://g-nicacio.itch.io/grimoria)
- Estudos independentes de aprendizado de máquina. [Machine Learning Labs](https://github.com/G-Nicacio/ml_labs)
