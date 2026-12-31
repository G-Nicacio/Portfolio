import configuration from '../vercel.json' with { type: 'json' }

const primary = 'https://www.aydelkop.dev'
const apex = 'https://aydelkop.dev'
const probes = [
  { method: 'GET', url: `${primary}/`, kind: 'page' },
  { method: 'HEAD', url: `${primary}/en/`, kind: 'page' },
  { method: 'OPTIONS', url: `${primary}/`, kind: 'options' },
  { method: 'HEAD', url: `${primary}/en`, redirect: `${primary}/en/` },
  { method: 'HEAD', url: `${apex}/`, redirect: `${primary}/` },
  { method: 'HEAD', url: 'http://aydelkop.dev/', redirect: `${apex}/` },
  { method: 'HEAD', url: 'http://www.aydelkop.dev/', redirect: `${primary}/` },
  ...['/.env', '/.git/config', '/.vercel/project.json', '/wp-login.php'].map((path) =>
    ({ method: 'HEAD', url: primary + path, kind: 'restricted' })),
  ...['POST', 'PUT'].map((method) => ({ method, url: `${primary}/`, kind: 'restricted' })),
]
const expectedHeaders = configuration.headers.find(({ source }) => source === '/(.*)').headers
const totals = { PASS: 0, FAIL: 0, INCONCLUSIVE: 0 }

function record(result, label, detail) {
  totals[result]++
  console.log(`${result.padEnd(12)} ${label} — ${detail}`)
}

function normalize(value, separator) {
  return value.split(separator).map((entry) => entry.trim().replace(/\s+/g, ' ')).filter(Boolean).sort().join(separator)
}

function inspectHeaders(headers, label) {
  for (const { key, value } of expectedHeaders) {
    const actual = headers.get(key) ?? ''
    const separator = key === 'Content-Security-Policy' ? ';' : ','
    const agrees = normalize(actual, separator) === normalize(value, separator)
    record(agrees ? 'PASS' : 'FAIL', `${label} · ${key}`, agrees ? 'conforme repositório' : 'ausente ou divergente do repositório')
  }
  const hsts = headers.get('strict-transport-security') ?? ''
  const age = /(?:^|;)\s*max-age=(\d+)\s*(?:;|$)/i.exec(hsts)
  const enabled = age && Number(age[1]) >= 31_536_000 && !hsts.includes(',')
  record(enabled ? 'PASS' : 'FAIL', `${label} · HSTS`, enabled ? `max-age=${age[1]}` : 'ausente, duplicado ou max-age inferior a um ano')
}

function classify(probe, response) {
  const label = `${probe.method} ${probe.url}`
  const status = response.status
  if (status === 429) {
    record('INCONCLUSIVE', label, 'HTTP 429 observado. As sondagens restantes foram interrompidas.')
    return
  }
  if (probe.redirect) {
    const rawLocation = response.headers.get('location')
    const destination = rawLocation && URL.canParse(rawLocation, probe.url) ? new URL(rawLocation, probe.url).href : null
    const expected = [301, 308].includes(status) && destination === probe.redirect
    const detail = expected ? `HTTP ${status} → ${probe.redirect}` : `HTTP ${status}, redirecionamento esperado para ${probe.redirect}`
    record(expected ? 'PASS' : 'FAIL', label, detail)
    return
  }
  if (probe.kind === 'page') {
    const valid = status === 200 && (response.headers.get('content-type') ?? '').startsWith('text/html')
    record(valid ? 'PASS' : 'FAIL', label, `HTTP ${status}${valid ? ', HTML' : ''}`)
    if (valid) inspectHeaders(response.headers, label)
    return
  }
  if (probe.kind === 'options') {
    const result = response.ok ? 'PASS' : status === 403 ? 'FAIL' : 'INCONCLUSIVE'
    record(result, label, `HTTP ${status}. A raiz estática pode não responder a OPTIONS.`)
    return
  }
  if ([401, 403, 404, 405, 410, 412, 501].includes(status)) {
    record('PASS', label, `HTTP ${status}, solicitação não atendida. A resposta não identifica uma regra do WAF.`)
    return
  }
  const result = response.ok ? 'FAIL' : 'INCONCLUSIVE'
  record(result, label, `HTTP ${status}, sem evidência suficiente de rejeição.`)
}

console.log(`Verificação HTTP · ${new Date().toISOString()} · até ${probes.length} requisições sequenciais`)
let receivedResponse = false
for (const probe of probes) {
  const writes = probe.method === 'POST' || probe.method === 'PUT'
  try {
    const response = await fetch(probe.url, {
      method: probe.method,
      redirect: 'manual',
      signal: AbortSignal.timeout(8000),
      ...(writes && { headers: { 'If-Match': '"portfolio-smoke-precondition"' }, body: '' }),
    })
    receivedResponse = true
    classify(probe, response)
    await response.body?.cancel()
    if (response.status === 429) break
  } catch (error) {
    record('INCONCLUSIVE', `${probe.method} ${probe.url}`, error.name === 'TimeoutError' ? 'timeout (8 s)' : 'falha de transporte')
  }
}
record('INCONCLUSIVE', 'Atribuição ao WAF', 'Correlacione os resultados com o nome da regra e o horário no Firewall da Vercel.')
record('INCONCLUSIVE', 'Rate Limit Abuse', 'Limite e janela não testados. Esta suíte não gera carga.')
console.log(`\nPASS=${totals.PASS} FAIL=${totals.FAIL} INCONCLUSIVE=${totals.INCONCLUSIVE}`)
process.exitCode = totals.FAIL ? 1 : receivedResponse ? 0 : 2
