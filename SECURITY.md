# Segurança do portfólio

## Reporte responsável

Relate vulnerabilidades em particular pelo e-mail **gustavo@aydelkop.dev**. Inclua a URL ou o arquivo afetado, o comportamento esperado e observado, o horário em UTC e o impacto. Use exemplos mínimos com dados sintéticos e remova valores sensíveis de anexos e capturas. Combine por e-mail um canal apropriado caso sejam necessárias evidências confidenciais.

O escopo do projeto é o portfólio em `aydelkop.dev` e `www.aydelkop.dev`. Trate os serviços de terceiros e os projetos linkados como escopos separados. Preserve a disponibilidade do site durante a verificação.

O responsável triageia o relato, avalia o impacto, prepara a correção e combina com quem reportou o momento apropriado para a divulgação.

## Validação e manutenção

O portfólio é estático, bilíngue e publicado na Vercel. O [relatório técnico](docs/security-hardening.md) descreve a arquitetura, a CSP, o WAF, as evidências e o procedimento de publicação e rollback.

```sh
npm ci
npm run typecheck
npm run lint
npm test
npm run build
npx playwright install chromium firefox
npm run test:e2e
npm audit
npm audit --omit=dev
npm outdated
```

`npm run security:http` faz uma verificação pontual dos dois domínios do portfólio. Atribuição de bloqueios e validação de rate limiting dependem de evidência adicional no Firewall da Vercel.
