import type { Localized } from './profile'

type ProjectLink = { label: Localized; href: string }
type Study = {
  context: string
  contribution: string
  solution: string
  challenge: string
  results: string
}

type Visual = {
  style: 'privacy' | 'compiler' | 'tax' | 'iot' | 'cloud' | 'game'
  caption: Localized
  steps?: Localized<string[]>
  assistance?: Localized
  image?: { src: string; width: number; height: number; alt: Localized }
}

export type Project = {
  slug: string
  featured?: boolean
  englishSlug?: string
  title: Localized
  category: Localized
  summary: Localized
  participation: Localized
  period?: Localized
  technologies: string[]
  visual: Visual
  study: Localized<Study>
  links?: ProjectLink[]
}

const github = { 'pt-BR': 'Código no GitHub', en: 'Code on GitHub' }
const team = { 'pt-BR': 'Projeto acadêmico em equipe (Capstone)', en: 'Academic team project (Capstone)' }
const individual = { 'pt-BR': 'Projeto acadêmico individual', en: 'Individual academic project' }

export const projects: Project[] = [
  {
    slug: 'privacy-inspector',
    featured: true,
    title: { 'pt-BR': 'Privacy Inspector', en: 'Privacy Inspector' },
    category: { 'pt-BR': 'Segurança · Privacidade web', en: 'Cybersecurity · Web privacy' },
    summary: {
      'pt-BR': 'Extensão para Firefox que identifica rastreadores e transforma sinais de privacidade de uma página em um relatório explicável.',
      en: 'A Firefox extension that identifies trackers and turns a page’s privacy signals into an explainable report.',
    },
    participation: individual,
    technologies: ['JavaScript', 'WebExtensions', 'Manifest V3', 'Firefox'],
    visual: {
      style: 'privacy',
      caption: { 'pt-BR': 'Da observação por aba ao relatório de privacidade', en: 'From per-tab observation to a privacy report' },
      steps: { 'pt-BR': ['Navegador', 'Extensão', 'Relatório'], en: ['Browser', 'Extension', 'Report'] },
    },
    study: {
      'pt-BR': {
        context: 'Criei a extensão para tornar mais visível o que uma página carrega de terceiros e quais sinais de rastreamento aparecem durante a navegação.',
        contribution: 'Desenvolvi a extensão em JavaScript com WebExtensions e Manifest V3. Documentei a metodologia da pontuação e organizei os testes automatizados e experimentos.',
        solution: 'A extensão inspeciona requisições de terceiros, cookies e metadados de armazenamento. Detecta e bloqueia rastreadores e domínios personalizados, sinaliza possíveis indícios de fingerprinting e exporta relatórios JSON com a composição da pontuação.',
        challenge: 'Separei detecção de bloqueio e distingui sinais heurísticos de evidências conclusivas. A cobertura depende das permissões e do contexto que o Firefox disponibiliza à extensão.',
        results: 'As evidências documentam 18 testes automatizados aprovados, nove navegações experimentais em três sites, três análises externas com Blacklight e comparações com uBlock Origin. A pontuação é didática e os resultados dependem das condições de cada experimento.',
      },
      en: {
        context: 'I built the extension to make third-party activity and potential tracking signals more visible during browsing.',
        contribution: 'I developed the extension in JavaScript with WebExtensions and Manifest V3. I documented the scoring methodology and organized the automated tests and experiments.',
        solution: 'The extension inspects third-party requests, cookies, and storage metadata. It detects and blocks trackers and custom domains, flags potential fingerprinting signals, and exports JSON reports with a scoring breakdown.',
        challenge: 'I separated detection from blocking and distinguished heuristic signals from conclusive evidence. Coverage depends on the permissions and browser context available to the extension.',
        results: 'The documentation records 18 passing automated tests, nine experimental visits across three sites, three external Blacklight scans, and comparisons with uBlock Origin. The score is educational, and the results depend on the conditions of each experiment.',
      },
    },
    links: [
      { label: github, href: 'https://github.com/G-Nicacio/plugin-firefox-cybersec' },
      { label: { 'pt-BR': 'Metodologia da pontuação', en: 'Scoring methodology' }, href: 'https://github.com/G-Nicacio/plugin-firefox-cybersec/blob/main/docs/metodologia-score.md' },
      { label: { 'pt-BR': 'Resultados experimentais', en: 'Experimental results' }, href: 'https://github.com/G-Nicacio/plugin-firefox-cybersec/blob/main/docs/real-sites-results.md' },
    ],
  },
  {
    slug: 'c-ash',
    featured: true,
    title: { 'pt-BR': 'C-ash', en: 'C-ash' },
    category: { 'pt-BR': 'Linguagens de programação · Compiladores', en: 'Programming languages · Compilers' },
    summary: {
      'pt-BR': 'Linguagem de domínio específico para representar operações financeiras, com compilador em C e máquina virtual em Python.',
      en: 'A domain-specific language for financial operations, with a C compiler and a Python virtual machine.',
    },
    participation: individual,
    technologies: ['C', 'Flex', 'Bison', 'Python', 'PocketASM'],
    visual: {
      style: 'compiler',
      caption: { 'pt-BR': 'Cadeia de compilação e execução', en: 'Compilation and execution pipeline' },
      steps: { 'pt-BR': ['Código C-ash', 'Flex + Bison', 'AST → PocketASM', 'PocketATM-32'], en: ['C-ash source', 'Flex + Bison', 'AST → PocketASM', 'PocketATM-32'] },
    },
    study: {
      'pt-BR': {
        context: 'O projeto explora como uma linguagem pode expressar tipos monetários, políticas financeiras e estruturas transacionais em uma sintaxe específica.',
        contribution: 'Trabalhei na construção da linguagem e na integração do compilador com a máquina virtual que executa as instruções geradas.',
        solution: 'O analisador léxico em Flex e o parser em Bison estruturam o código em uma árvore sintática abstrata. O compilador em C gera PocketASM, executado pela máquina virtual PocketATM-32, escrita em Python.',
        challenge: 'O principal desafio foi traduzir as operações de alto nível da linguagem para instruções que a máquina virtual pudesse interpretar.',
        results: 'O protótipo inclui especificação e programas de exemplo. As operações financeiras são simuladas e o repositório documenta as limitações da implementação.',
      },
      en: {
        context: 'The project explores how a language can express monetary types, financial policies, and transactional structures through dedicated syntax.',
        contribution: 'I worked on building the language and integrating its compiler with the virtual machine that executes the generated instructions.',
        solution: 'The Flex lexer and Bison parser turn source code into an abstract syntax tree. The C compiler emits PocketASM, which runs on the PocketATM-32 virtual machine written in Python.',
        challenge: 'The main challenge was translating the language’s high-level operations into instructions the virtual machine could interpret.',
        results: 'The prototype includes a specification and sample programs. Financial operations are simulated, and the repository documents implementation limitations.',
      },
    },
    links: [{ label: github, href: 'https://github.com/G-Nicacio/C-ash' }],
  },
  {
    slug: 'tricomplex',
    featured: true,
    title: { 'pt-BR': 'Tricomplex', en: 'Tricomplex' },
    category: { 'pt-BR': 'Engenharia de software · FinTech · TaxTech · IA aplicada', en: 'Software engineering · FinTech · TaxTech · Applied AI' },
    summary: {
      'pt-BR': 'Plataforma que cruza XMLs de NF-e com regras tributárias versionadas e apresenta divergências com referências legais rastreáveis.',
      en: 'A platform that checks Brazilian electronic invoices against versioned tax rules and reports discrepancies with traceable legal sources.',
    },
    participation: { 'pt-BR': 'Projeto em equipe · Desenvolvimento full-stack', en: 'Team project · Full-stack development' },
    technologies: ['React', 'FastAPI', 'MySQL', 'Gemini', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Python', 'XML', 'Git Submodules'],
    visual: {
      style: 'tax',
      caption: {
        'pt-BR': 'O núcleo determina o resultado fiscal. Gemini auxilia sua apresentação.',
        en: 'The core determines the tax result. Gemini helps present it.',
      },
      steps: {
        'pt-BR': ['XML da NF-e', 'Análise determinística', 'Divergências e fontes'],
        en: ['Invoice XML', 'Deterministic analysis', 'Discrepancies and sources'],
      },
      assistance: { 'pt-BR': 'Gemini · apoio ao relatório', en: 'Gemini · reporting assistance' },
    },
    study: {
      'pt-BR': {
        context: 'O Tricomplex foi criado para ajudar contadores e empresas a conferir a tributação registrada em notas fiscais eletrônicas. A análise compara os valores declarados com os esperados para cada item e mostra as referências legais usadas na conferência.',
        contribution: 'Contribuí nos quatro repositórios, incluindo o principal, o frontend, o extractor e o scraper. Meu trabalho na equipe envolveu desenvolvimento full-stack, integração entre componentes, desenvolvimento da API, processamento de dados e integração com modelos de linguagem.',
        solution: 'A interface em React envia o XML à API REST em Python e FastAPI, que extrai os itens e compara os valores usando regras versionadas em MySQL. O motor cruza NCM, tributo, jurisdição e vigência. Um scraper coleta fontes oficiais para alimentar a base. A interface exibe divergências e referências e exporta relatórios em Markdown. Os componentes ficam em repositórios conectados por Git Submodules.',
        challenge: 'A equipe separou o motor fiscal da integração com Gemini para tornar o resultado auditável. O modelo auxilia a interpretação de textos legais e a apresentação estruturada dos resultados. O motor determina os valores aplicáveis com regras estruturadas e validação por código, vinculando a análise às fontes rastreáveis. Essa separação reduz o risco de uma resposta incorreta do modelo afetar a comparação fiscal.',
        results: 'O MVP documentado abrange nove classificações da Nomenclatura Comum do Mercosul (NCM), com foco no estado de São Paulo e análise de ICMS, PIS, COFINS e IPI. Casos de DIFAL e ICMS-ST ficam para revisão quando falta uma regra aplicável. O escopo é de protótipo para apoio à conferência.',
      },
      en: {
        context: 'Tricomplex was built to help accountants and businesses review taxes recorded on Brazilian electronic invoices (NF-e). It compares declared and expected amounts for each line item and shows the legal sources used in the review.',
        contribution: 'I contributed to all four repositories, including the main repository, frontend, extractor, and scraper. My work on the team included full-stack development, component integration, API development, data processing, and language model integration.',
        solution: 'The React frontend sends the XML to a Python and FastAPI REST API, which extracts line items and compares amounts using versioned rules in MySQL. The engine matches rules by NCM code, tax, jurisdiction, and effective date. A scraper collects official sources for the database. The frontend displays discrepancies and references and exports Markdown reports. Git Submodules link the component repositories.',
        challenge: 'The team separated the tax engine from the Gemini integration to make the results auditable. The model helps interpret legal texts and present the results in a structured format. The engine determines the applicable amounts with structured rules and code-based validation, tying the analysis to traceable sources. This separation reduces the risk that an incorrect model response will affect the tax comparison.',
        results: 'The documented MVP covers nine Mercosur Common Nomenclature (NCM) classifications, focusing on the state of São Paulo and the ICMS, PIS, COFINS, and IPI taxes. DIFAL and ICMS-ST cases are flagged for review when an applicable rule is unavailable. The scope is a prototype that supports invoice review.',
      },
    },
    links: [
      { label: { 'pt-BR': 'Repositório principal', en: 'Main repository' }, href: 'https://github.com/Tricomplex/tricomplex' },
      { label: { 'pt-BR': 'Frontend', en: 'Frontend' }, href: 'https://github.com/Tricomplex/tricomplex-frontend' },
      { label: { 'pt-BR': 'Extractor e API', en: 'Extractor and API' }, href: 'https://github.com/Tricomplex/back.extractor' },
      { label: { 'pt-BR': 'Scraper', en: 'Scraper' }, href: 'https://github.com/Tricomplex/back.scraper' },
    ],
  },
  {
    slug: 'monitoramento-iot-pediatrico',
    featured: true,
    englishSlug: 'pediatric-iot-monitoring',
    title: { 'pt-BR': 'Monitoramento IoT Pediátrico', en: 'Pediatric IoT Monitoring' },
    category: { 'pt-BR': 'IoT · Análise preditiva', en: 'IoT · Predictive analytics' },
    summary: {
      'pt-BR': 'Protótipo de monitoramento com sensores vestíveis, plataforma web e análise preditiva em colaboração acadêmica com o Sabará Hospital Infantil.',
      en: 'A monitoring prototype with wearable sensors, a web platform, and predictive analytics, built in academic collaboration with Sabará Hospital Infantil.',
    },
    participation: team,
    period: { 'pt-BR': 'Ago 2026 – Dez 2026', en: 'Aug 2026 – Dec 2026' },
    technologies: ['C#', '.NET', 'React', 'Vite', 'PostgreSQL', 'AWS', 'IoT', 'Machine Learning'],
    visual: {
      style: 'iot',
      caption: { 'pt-BR': 'Fluxo de dados dos sensores à plataforma', en: 'Data flow from sensors to the platform' },
      steps: { 'pt-BR': ['Sensores', 'Hub', 'Nuvem', 'Plataforma'], en: ['Sensors', 'Hub', 'Cloud', 'Platform'] },
    },
    study: {
      'pt-BR': {
        context: 'Projeto interdisciplinar em colaboração acadêmica com o Sabará Hospital Infantil. A equipe explorou o monitoramento de crianças com condições graves e complexas por meio de sensores IoT e análise preditiva.',
        contribution: 'Atuei na plataforma de software, desenvolvendo backend e frontend e participando da experimentação com modelos preditivos.',
        solution: 'O protótipo integra um dispositivo vestível para frequência cardíaca, saturação de oxigênio e temperatura. Os sensores se comunicam com um hub e a nuvem. APIs REST e PostgreSQL dão suporte à visualização de dados e à lógica de alertas na plataforma web.',
        challenge: 'Integrar aquisição de dados, comunicação e visualização exigiu coordenar o fluxo de informações entre o dispositivo, a infraestrutura e o software.',
        results: 'O trabalho resultou em um protótipo acadêmico com uma plataforma de monitoramento e experimentos de análise preditiva.',
      },
      en: {
        context: 'An interdisciplinary project in academic collaboration with Sabará Hospital Infantil. The team explored how IoT sensors and predictive analytics could support monitoring children with severe and complex conditions.',
        contribution: 'I worked on the software platform, developing the backend and frontend and contributing to experiments with predictive models.',
        solution: 'The prototype integrates a wearable device that measures heart rate, oxygen saturation, and temperature. Sensors communicate with a hub and the cloud. REST APIs and PostgreSQL support data visualization and alert logic in the web platform.',
        challenge: 'Integrating data collection, communication, and visualization required coordinating the flow of information across the device, infrastructure, and software.',
        results: 'The work produced an academic prototype with a monitoring platform and predictive analytics experiments.',
      },
    },
  },
  {
    slug: 'cybersecurity-cloud-labs',
    title: { 'pt-BR': 'Cybersecurity & Cloud Labs', en: 'Cybersecurity & Cloud Labs' },
    category: { 'pt-BR': 'Segurança defensiva · Infraestrutura', en: 'Defensive security · Infrastructure' },
    summary: {
      'pt-BR': 'Laboratórios acadêmicos de segurança defensiva, proteção de aplicações web, infraestrutura em AWS e observabilidade.',
      en: 'Academic labs in defensive security, web application protection, AWS infrastructure, and observability.',
    },
    participation: { 'pt-BR': 'Prática acadêmica em laboratório', en: 'Academic lab work' },
    technologies: ['Wazuh', 'Cloudflare', 'WAF', 'AWS', 'Zabbix'],
    visual: {
      style: 'cloud',
      caption: { 'pt-BR': 'Proteção, infraestrutura e monitoramento', en: 'Protection, infrastructure, and monitoring' },
      steps: { 'pt-BR': ['WAF', 'AWS', 'SIEM'], en: ['WAF', 'AWS', 'SIEM'] },
    },
    study: {
      'pt-BR': {
        context: 'Práticas acadêmicas voltadas à proteção de aplicações web e ao monitoramento de infraestrutura em ambientes de laboratório.',
        contribution: 'Experimentei serviços da AWS, monitoramento de segurança com Wazuh, proteção com Cloudflare e WAF e observabilidade com Zabbix.',
        solution: 'As atividades combinaram configuração de infraestrutura em nuvem, revisão de sinais de segurança e acompanhamento de disponibilidade durante testes controlados.',
        challenge: 'Relacionar alertas e métricas de disponibilidade ao comportamento observado durante os testes ajudou a entender os limites de cada ferramenta.',
        results: 'As práticas abrangeram monitoramento de segurança e testes controlados de carga e disponibilidade em ambientes acadêmicos.',
      },
      en: {
        context: 'Academic lab work focused on protecting web applications and monitoring infrastructure in controlled environments.',
        contribution: 'I experimented with AWS services, security monitoring with Wazuh, protection with Cloudflare and a WAF, and observability with Zabbix.',
        solution: 'The labs combined cloud infrastructure configuration, inspection of security signals, and availability monitoring during controlled tests.',
        challenge: 'Connecting alerts and availability metrics to the behavior observed during testing helped clarify each tool’s limitations.',
        results: 'The labs covered security monitoring and controlled load and availability testing in academic environments.',
      },
    },
  },
  {
    slug: 'grimoria',
    title: { 'pt-BR': 'Grimoria', en: 'Grimoria' },
    category: { 'pt-BR': 'Desenvolvimento de jogos', en: 'Game development' },
    summary: {
      'pt-BR': 'Roguelike autobattler de fantasia sombria desenvolvido em equipe, com adaptação para Android e versão WebGL jogável.',
      en: 'A dark fantasy roguelike autobattler built as a team, with an Android port and a playable WebGL release.',
    },
    participation: team,
    technologies: ['Unity', 'C#', 'Android', 'WebGL'],
    visual: {
      style: 'game',
      caption: { 'pt-BR': 'Captura publicada pela equipe no itch.io', en: 'Screenshot published by the team on itch.io' },
      image: {
        src: '/media/grimoria.jpg', width: 794, height: 543,
        alt: {
          'pt-BR': 'Campo de batalha de Grimoria, com cartas de criaturas em uma caverna roxa.',
          en: 'Grimoria’s battlefield, with creature cards in a purple cavern.',
        },
      },
    },
    study: {
      'pt-BR': {
        context: 'Grimoria é um roguelike autobattler de fantasia sombria criado em equipe no projeto acadêmico de Jogos Digitais do Insper.',
        contribution: 'Integrei a equipe original de desenvolvimento e trabalhei na adaptação para dispositivos móveis com Daniel Kim.',
        solution: 'O jogo foi desenvolvido em Unity e C#. A versão mobile adapta a interface e os controles para toque, incluindo o posicionamento das criaturas e a navegação pelo mapa.',
        challenge: 'A adaptação exigiu tornar as interações de arrastar, selecionar e consultar criaturas funcionais em telas menores.',
        results: 'A equipe publicou uma versão WebGL jogável no navegador e um APK para Android no itch.io. A página pública credita a equipe original e a dupla responsável pela adaptação.',
      },
      en: {
        context: 'Grimoria is a dark fantasy roguelike autobattler built as a team for Insper’s academic game development project.',
        contribution: 'I was part of the original development team and worked on the mobile port with Daniel Kim.',
        solution: 'The game was developed in Unity and C#. The mobile version adapts the interface and controls to touch, including creature placement and map navigation.',
        challenge: 'The port needed to make dragging, selecting, and inspecting creatures practical on smaller screens.',
        results: 'The team released a playable WebGL version and an Android APK on itch.io. The public page credits the original team and the two developers who worked on the port.',
      },
    },
    links: [{ label: { 'pt-BR': 'Jogar no itch.io', en: 'Play on itch.io' }, href: 'https://g-nicacio.itch.io/grimoria' }],
  },
]

export const additionalProjects: { title: string; description: Localized; link?: ProjectLink }[] = [
  {
    title: 'CCA Heliópolis',
    description: {
      'pt-BR': 'Plataforma para substituir fichas físicas por registros digitais. Trabalhei com backend em Java, automação de cadastros a partir de documentos digitalizados e reformulação do frontend.',
      en: 'A platform to replace paper forms with digital records. I worked on the Java backend, automated registration from scanned documents, and helped redesign the frontend.',
    },
  },
  {
    title: 'ICESP',
    description: {
      'pt-BR': 'Liderei a equipe acadêmica que combinou expressões regulares e um modelo de linguagem externo para organizar informações de documentos clínicos em formato estruturado.',
      en: 'I led the academic team that combined regular expressions and an external language model to organize information from clinical documents into structured data.',
    },
  },
  {
    title: 'Hospital Sírio-Libanês',
    description: {
      'pt-BR': 'Projeto acadêmico de plataforma de estudos clínicos. Contribuí com o desenvolvimento e a apresentação visual do frontend.',
      en: 'An academic project for a clinical studies platform. I contributed to frontend development and visual presentation.',
    },
  },
  {
    title: 'Ismart',
    description: {
      'pt-BR': 'Aplicação conversacional desenvolvida com Django, HTML e CSS e integrada à API do ChatGPT.',
      en: 'A conversational application built with Django, HTML, and CSS, with a ChatGPT API integration.',
    },
  },
  {
    title: 'Machine Learning Labs',
    description: {
      'pt-BR': 'Repositório de estudos independentes e exercícios práticos em aprendizado de máquina.',
      en: 'A repository of independent study and hands-on machine learning exercises.',
    },
    link: { label: github, href: 'https://github.com/G-Nicacio/ml_labs' },
  },
]
