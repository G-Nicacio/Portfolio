# Auditoria e hardening do portfólio

Baseline local em 27 de dezembro de 2026, São Paulo, a partir de `c651ee7`. As verificações de produção foram feitas por HTTP e em consulta somente leitura ao Firewall, com as alterações de hardening ainda locais.

## Resumo executivo

O site já entregava HTTPS, HSTS, uma CSP restritiva e proteções contra framing e MIME sniffing. O hardening fecha permissões dispensáveis na CSP e na política de recursos do navegador, desativa a exposição automática de variáveis pelo Vite, restringe os arquivos que o build pode publicar e integra varredura de segredos ao workflow existente.

As consultas ao registro do npm e as varreduras do Gitleaks não apresentaram achados. Os testes de navegador da baseline tinham dois erros na navegação mobile, ambos por uma expectativa ainda vinculada ao endereço de contato anterior.

## Arquitetura e fronteiras de confiança

| Camada | Papel no portfólio |
| --- | --- |
| Hostinger | Registro e delegação do domínio. |
| Cloudflare | DNS autoritativo em modo DNS only. O tráfego HTTP não passa pelo proxy da Cloudflare. |
| Vercel | CDN, TLS, redirecionamentos, hospedagem estática, cabeçalhos e WAF. |
| GitHub e npm | Versionamento, validação e distribuição das dependências usadas para gerar o build. |
| Navegador | Hidrata o HTML com React e guarda apenas as preferências `portfolio-language` e `portfolio-theme`. |

O build produz um documento HTML por rota, duas páginas 404, CSS, JavaScript, arquivos de fonte, imagens, PDFs e arquivos públicos de SEO. Os recursos carregados pela aplicação vêm da própria origem. GitHub, LinkedIn, itch.io e e-mail aparecem como destinos de navegação. Open Graph e JSON-LD descrevem o conteúdo público. Nenhum deles aciona analytics, embeds ou APIs no navegador.

O site estático usa GET e HEAD para páginas e recursos. A Vercel respondeu a OPTIONS na raiz. Nenhuma funcionalidade do portfólio depende de métodos de escrita. Os links internos usam caminhos fixos e âncoras de seção. O seletor de idioma usa rotas conhecidas e a preferência em armazenamento local.

DNSSEC e a configuração de SPF, DKIM e DMARC são controles informados pelo proprietário. A auditoria não reexecutou a validação desses controles.

## Ameaças e controles

| Ameaça | Controle e evidência |
| --- | --- |
| Injeção em DOM e redirecionamento indevido | Dados editoriais versionados, React com escaping e rotas restritas à lista de páginas. A inspeção do código da aplicação não encontrou sinks HTML, execução dinâmica, `postMessage` ou destino de redirecionamento definido por parâmetros. |
| Execução de scripts ou conexões inesperadas | CSP com origem própria para código e recursos necessários. Browser tests observam violações e bloqueiam tráfego externo inesperado durante o teste. |
| Clickjacking e tabnabbing | `frame-ancestors 'none'`, `X-Frame-Options: DENY` e links externos com `noopener noreferrer`. O teste de popup usa um destino simulado e verifica a ausência de `opener` e de referrer. |
| Exposição de arquivos e segredos | Lista de saída do build, `.gitignore`, Gitleaks com relatório redigido e nenhuma variável customizada exposta automaticamente pelo Vite. |
| Comprometimento de dependências ou CI | Lockfile, instalação limpa, auditoria npm, referências imutáveis para Actions e verificação de checksum do scanner. |
| Métodos e caminhos indevidos, abuso de volume | WAF da Vercel. Sondagens pontuais verificam o comportamento HTTP. Uma resposta isolada não determina a regra que a produziu. |

O frontend não recebe uploads, credenciais ou formulários. O JSON-LD inline usa o tipo inerte `application/ld+json` e serialização que escapa `<`. O JavaScript executável e os estilos são externos e locais. A tipografia Manrope e os avisos das bibliotecas distribuídas acompanham os recursos em `public/licenses/`.

## Cabeçalhos e CSP

`vercel.json` aplica uma única política às rotas da aplicação. A prévia isolada do Playwright usa esses mesmos cabeçalhos e foi usada para testar enforcement antes da publicação.

```text
default-src 'none';
script-src 'self';
script-src-attr 'none';
style-src 'self';
style-src-attr 'none';
img-src 'self';
font-src 'self';
connect-src 'none';
object-src 'none';
frame-src 'none';
frame-ancestors 'none';
base-uri 'none';
form-action 'none';
worker-src 'none';
manifest-src 'none'
```

- `script-src`, `style-src`, `img-src` e `font-src` permitem os arquivos locais. O Vite mantém os assets em arquivos separados. O JSON-LD é um bloco de dados, portanto dispensa nonce e hash.
- Os atributos de script e estilo são proibidos. A interface usa classes CSS e preserva as transições e a preferência por movimento reduzido.
- `connect-src 'none'` é compatível com a ausência de AJAX, WebSockets e beacons no frontend. A navegação normal por links continua disponível.
- `object-src`, `frame-src` e `frame-ancestors` bloqueiam plugins, frames e incorporação do site por terceiros. Os PDFs continuam disponíveis por navegação direta ou download.
- `base-uri`, `form-action`, `worker-src` e `manifest-src` restringem recursos sem uso. A política dispensa `unsafe-inline`, `unsafe-eval`, `data:`, `blob:` e coleta de relatórios.

Permanecem `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY` e `Referrer-Policy: strict-origin-when-cross-origin`. `Permissions-Policy` desabilita câmera, microfone, geolocalização, captura de tela, pagamentos e USB em navegadores compatíveis.

A Vercel já entregava um único `Strict-Transport-Security: max-age=63072000` nas respostas HTTPS verificadas. O projeto preserva esse cabeçalho da plataforma. Uma eventual extensão a subdomínios ou preload deve considerar a disponibilidade de HTTPS de todos os hosts afetados. [Cabeçalhos de resposta da Vercel](https://vercel.com/docs/headers/response-headers) · [HSTS no MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security)

COOP foi avaliado considerando o isolamento de `opener` já aplicado aos links. Uma CORP global restringiria o uso das imagens públicas de compartilhamento por consumidores de outras origens. COEP é dispensável porque o site não usa APIs que exigem isolamento cross-origin. Os PDFs seguem disponíveis por acesso direto e download. [Guia de CSP do MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP)

## Dependências, segredos e artefatos

- O lockfile inventaria 235 entradas sem contar a raiz, com 20 dependências diretas e 215 entradas transitivas. As 4 diretas de produção são React, React DOM, Lucide React e Manrope. As outras 16 são de desenvolvimento. A árvore de produção também inclui `scheduler` e os pacotes de tipos exigidos por peers. As resoluções com URL apontam para o registro oficial do npm.
- `npm audit` e `npm audit --omit=dev` retornaram zero vulnerabilidades conhecidas. `npm outdated` apontou novas majors de Manrope, TypeScript e tipos do Node. O lockfile foi preservado. Os tipos do Node seguem a versão 24 usada no projeto.
- Gitleaks 8.30.0 não encontrou segredos nos cinco commits locais, na cópia inicial dos arquivos do repositório nem no bundle. A inspeção do workspace não identificou arquivos `.env*` ou `.npmrc` fora das dependências. A revisão de ambiente considerou nomes de variáveis e presença, sem registrar valores.
- O build desativa source maps e usa `envPrefix: []`. Um marcador sintético `VITE_*` ficou ausente da saída. `SITE_URL` é uma origem pública lida na geração estática e pode aparecer no HTML e no sitemap.
- A lista de publicação verifica páginas, assets, licenças e PDFs cadastrados. O build final conferiu 41 arquivos com sitemap. Um teste isolado rejeitou um arquivo extra e uma referência a source map. Não foram encontrados metadados Git, arquivos de ambiente ou arquivos de desenvolvimento em `dist/`.
- Os quatro PDFs públicos foram verificados quanto a telefone, links `tel:`, anexos, ações embutidas e menção ao projeto excluído. As imagens não apresentam metadados GPS ou XMP. Os PDFs ainda contêm o endereço de contato publicado na revisão anterior. A atualização deles depende de nova versão aprovada.

O workflow fixa os SHAs das Actions, usa `contents: read` e desativa a persistência de credenciais do checkout. A varredura cobre o histórico acessível no CI e a saída de produção. A distribuição do Gitleaks tem checksum fixado, e a auditoria npm roda antes dos testes para que uma falha posterior de navegador não a pule. [Referência de segurança do GitHub Actions](https://docs.github.com/en/actions/reference/security/secure-use) · [Gitleaks](https://gitleaks.io/) · [Variáveis de ambiente no Vite](https://vite.dev/guide/env-and-mode)

Para atualizar dependências, examine os avisos e versões, aplique correções compatíveis pelo lockfile, repita os testes e confira os avisos de licença distribuídos. Caso um segredo real apareça, registre somente localização, tipo e evidência redigida. Revogue ou rotacione a credencial e trate uma eventual reescrita do histórico separadamente.

## Evidência em produção e WAF

`npm run security:http` executa até 13 requisições sequenciais, com timeout de 8 s, sem seguir redirecionamentos e apenas nos dois domínios autorizados. Usa HEAD para os caminhos sensíveis, sem ler conteúdo, e duas sondagens de escrita na raiz, com corpo vazio e precondição para evitar alteração. Um 429 interrompe a rodada. A saída usa `PASS`, `FAIL` e `INCONCLUSIVE`. O código de saída é 1 se houver falhas e 2 se nenhuma resposta for recebida.

| Observação em 28 de dezembro de 2026 às 00:31 UTC | Resultado |
| --- | --- |
| GET no domínio de atendimento e HEAD em `/en/` | 200 com HTML. OPTIONS na raiz retornou 204. |
| HTTP, domínio sem `www` e rota sem barra final | Redirecionamentos 308 conferidos. O domínio de atendimento observado é `https://www.aydelkop.dev`. |
| Sondagens representativas de caminhos sensíveis | `/.env`, `/.git/config` e `/wp-login.php` retornaram 403. `/.vercel/project.json` retornou 404. |
| Escrita na raiz | POST e PUT retornaram 403. |
| Comparação com o repositório | 21 PASS, 4 FAIL e 2 INCONCLUSIVE. Os 4 FAIL são as duas políticas alteradas em duas rotas, pois a produção ainda serve a configuração anterior. |

O 403 confirma rejeição observada, e o 404 confirma a ausência de acesso pelo método testado. Na visão **Traffic**, o agregado de **Block Sensitive Paths** registrou três eventos, um para cada caminho que retornou 403 na rodada. **Restrict HTTP Methods** registrou três eventos na raiz, corroborando a atuação da regra. A visão agregada não vincula individualmente cada POST ou PUT ao evento.

O painel também confirmou **Rate Limit Abuse** ativo, com janela fixa, chave por IP e ação HTTP 429. A auditoria verificou a configuração e não gerou volume para homologar o acionamento. [Observabilidade do Firewall da Vercel](https://vercel.com/docs/vercel-firewall/firewall-observability)

## Comparação e resultados locais

| Verificação | Antes | Depois |
| --- | --- | --- |
| Typecheck e lint | Passaram | Passaram. |
| Vitest | 4 de 4 | 4 de 4. |
| Playwright em Chromium e Firefox | 26 de 28. Dois testes usavam o e-mail anterior. | 32 de 32. Inclui cabeçalhos, CSP, navegação externa simulada, idiomas, tema, responsividade, movimento reduzido e os quatro downloads. |
| Build de produção | 14 páginas e duas 404, com 36 arquivos no build usado na auditoria. | Mesmas páginas, 41 arquivos verificados, incluindo cinco avisos de licença. |
| CSP | `connect-src 'self'` e demais restrições originais. | `connect-src 'none'` e controles explícitos de atributos, frames, workers e manifesto. Nenhuma violação detectada na navegação testada. |
| Dependências | 0 vulnerabilidades conhecidas. | 0 na auditoria completa e 0 com `--omit=dev`. |
| Secret scanning | 0 achados no histórico, na árvore e no build examinados. | Histórico, árvore candidata e build conferidos com saída redigida. |

As 11 capturas de referência de Chromium antes e depois do hardening tiveram SHA-256 idênticos, incluindo a abertura, a grade de projetos, as páginas de estudo de caso e o menu em tema escuro.

O trace isolou um aviso de layout emitido pelo depurador do Playwright no Firefox. O teste exclui somente essa combinação de mensagem e origem do depurador. Avisos da aplicação, erros de página e violações da CSP continuam sendo avaliados.

### Arquivos da entrega

- Cabeçalhos, bundle e exclusões locais em `vercel.json`, `vite.config.ts`, `package.json` e `.gitignore`.
- Sondagens e verificação de publicação em `scripts/security-http.mjs` e `scripts/verify-build.mjs`.
- Validação em `playwright.config.ts`, `tests/portfolio.spec.ts`, `tests/security.spec.ts` e `.github/workflows/validate.yml`.
- Avisos de licença de Manrope, React, Lucide, Tailwind e Vite em `public/licenses/`.
- Orientações de manutenção e evidências em `README.md`, `SECURITY.md` e neste relatório.

## Publicação e rollback

1. Revise as alterações e confirme a origem canônica em `SITE_URL` antes da publicação. A origem de atendimento observada é `https://www.aydelkop.dev`.
2. Após autorização, envie a versão revisada ao GitHub. Confira o workflow e o deploy correspondente na Vercel.
3. Repita `npm run security:http` no domínio publicado. Confira também navegação bilíngue, tema, movimento e os quatro downloads na versão publicada.
4. Correlacione as sondagens com os eventos individuais do Firewall, se essa granularidade estiver disponível. A efetividade do limite sob volume ainda requer validação específica em ambiente controlado.
5. Se houver regressão de produção, selecione o deploy anterior elegível em **Instant Rollback** na Vercel e verifique o domínio. Corrija a causa em um novo commit e retome a promoção de produção após revisão. [Rollback da Vercel](https://vercel.com/docs/instant-rollback)

Os riscos residuais incluem novas falhas em dependências, expansão futura do conteúdo publicado, limitações por navegador e regras de borda ainda sem atribuição. A conferência local de cabeçalhos não reproduz TLS, redirecionamentos nem o WAF da Vercel.

**Veredito técnico · APROVADO COM RESSALVAS.** O hardening foi validado localmente. A validação da política na borda aguarda publicação autorizada. A correlação individual de métodos e o acionamento do rate limiting seguem pendentes.
