export const locales = ['pt-BR', 'en'] as const
export type Locale = (typeof locales)[number]
export type Localized<T = string> = Record<Locale, T>

export const profile = {
  name: 'Gustavo Nicacio Aydelkop',
  email: 'gustavo.aydelkop@gmail.com',
  github: 'https://github.com/G-Nicacio',
  linkedin: 'https://www.linkedin.com/in/gustavo-nicacio-aydelkop-82915a212/',
  school: 'Insper Instituto de Ensino e Pesquisa',
  portrait: {
    src: '/media/gustavo-nicacio-aydelkop.jpg',
    width: 1200,
    height: 1600,
    alt: { 'pt-BR': 'Retrato de Gustavo Nicacio Aydelkop', en: 'Portrait of Gustavo Nicacio Aydelkop' },
  },
}

export const copy = {
  'pt-BR': {
    nav: { projetos: 'Projetos', sobre: 'Sobre', trajetoria: 'Trajetória', curriculos: 'Currículos', contato: 'Contato' },
    navigation: 'Navegação principal',
    language: 'Idioma',
    theme: 'Alternar tema',
    menu: 'Menu de navegação',
    skip: 'Pular para o conteúdo',
    home: 'Página inicial',
    available: 'Disponível para estágio',
    greeting: 'Olá, eu sou',
    intro: 'Estudante de Ciência da Computação no Insper, com foco em segurança da informação, engenharia de software e desenvolvimento de sistemas confiáveis.',
    viewProjects: 'Ver projetos',
    viewResumes: 'Acessar currículos',
    location: 'São Paulo, Brasil',
    projectTitle: 'Projetos selecionados',
    projectIntro: 'Estudos de caso em segurança, desenvolvimento de software e pesquisa aplicada.',
    moreProjects: 'Projetos complementares',
    aboutTitle: 'Sobre mim',
    about: [
      'Minha trajetória combina fundamentos de Ciência da Computação com projetos de compiladores, privacidade web, infraestrutura em nuvem e desenvolvimento de software para organizações reais.',
      'Gosto de entender como os sistemas funcionam, investigar suas limitações e melhorar a forma como são construídos. A monitoria acadêmica e a liderança estudantil também me ensinaram a trabalhar com equipes multidisciplinares e a comunicar decisões técnicas.',
    ],
    areas: 'Áreas de interesse',
    focus: ['Segurança de aplicações e em nuvem', 'Engenharia de software seguro', 'Backend, full-stack e DevOps', 'Compiladores e inteligência artificial aplicada'],
    languages: 'Idiomas',
    languageLevels: ['Português · nativo', 'Inglês · fluente', 'Espanhol · avançado'],
    journeyTitle: 'Experiência e formação',
    experience: 'Experiência',
    education: 'Formação',
    skillsTitle: 'Competências técnicas',
    skillsIntro: 'Tecnologias e práticas que utilizei em projetos e atividades acadêmicas.',
    resumeTitle: 'Currículos',
    resumeIntro: 'Versões por área de atuação e idioma.',
    pending: 'PDF ainda indisponível',
    openPdf: 'Visualizar PDF',
    downloadPdf: 'Baixar PDF',
    contactTitle: 'Vamos conversar?',
    contactIntro: 'Busco oportunidades de estágio em segurança da informação, engenharia de software e áreas relacionadas.',
    sendEmail: 'Enviar e-mail',
    email: 'E-mail',
    backToTop: 'Voltar ao topo',
    backToProjects: 'Voltar aos projetos',
    technologies: 'Tecnologias',
    context: 'Contexto',
    contribution: 'Minha contribuição',
    solution: 'Solução',
    results: 'Resultados e limites',
    challenge: 'Desafios técnicos',
    references: 'Links do projeto',
    nextProject: 'Próximo projeto',
    notFound: 'Página não encontrada',
    notFoundDetail: 'O endereço pode ter mudado. Você pode voltar à página inicial e encontrar os projetos por lá.',
    description: 'Portfólio de Gustavo Nicacio Aydelkop, estudante de Ciência da Computação no Insper. Projetos em segurança da informação, engenharia de software e computação em nuvem.',
    title: 'Gustavo Nicacio Aydelkop | Segurança e Engenharia de Software',
    shareAlt: 'Gustavo Nicacio Aydelkop · Segurança da informação e engenharia de software',
  },
  en: {
    nav: { projetos: 'Projects', sobre: 'About', trajetoria: 'Background', curriculos: 'Résumés', contato: 'Contact' },
    navigation: 'Main navigation',
    language: 'Language',
    theme: 'Toggle theme',
    menu: 'Navigation menu',
    skip: 'Skip to content',
    home: 'Home',
    available: 'Available for internships',
    greeting: 'Hi, I’m',
    intro: 'Computer Science student at Insper focused on cybersecurity, software engineering, and building reliable systems.',
    viewProjects: 'Explore projects',
    viewResumes: 'View résumés',
    location: 'São Paulo, Brazil',
    projectTitle: 'Selected projects',
    projectIntro: 'Case studies in security, software development, and applied research.',
    moreProjects: 'Additional projects',
    aboutTitle: 'About me',
    about: [
      'My background combines computer science fundamentals with projects in compilers, web privacy, cloud infrastructure, and software development for real organizations.',
      'I enjoy understanding how systems work, exploring their limitations, and improving how they are built. Teaching assistance and student leadership have also taught me how to work with multidisciplinary teams and communicate technical decisions.',
    ],
    areas: 'Areas of interest',
    focus: ['Application and cloud security', 'Secure software engineering', 'Backend, full-stack and DevOps', 'Compilers and applied AI'],
    languages: 'Languages',
    languageLevels: ['Portuguese · native', 'English · fluent', 'Spanish · advanced'],
    journeyTitle: 'Experience and education',
    experience: 'Experience',
    education: 'Education',
    skillsTitle: 'Technical skills',
    skillsIntro: 'Technologies and practices I have used in projects and academic work.',
    resumeTitle: 'Résumés',
    resumeIntro: 'Versions by professional focus and language.',
    pending: 'PDF not yet available',
    openPdf: 'View PDF',
    downloadPdf: 'Download PDF',
    contactTitle: 'Let’s talk',
    contactIntro: 'I’m looking for internships in cybersecurity, software engineering, and related fields.',
    sendEmail: 'Send an email',
    email: 'Email',
    backToTop: 'Back to top',
    backToProjects: 'Back to projects',
    technologies: 'Technologies',
    context: 'Context',
    contribution: 'My contribution',
    solution: 'Solution',
    results: 'Results and limitations',
    challenge: 'Technical challenges',
    references: 'Project links',
    nextProject: 'Next project',
    notFound: 'Page not found',
    notFoundDetail: 'The address may have changed. You can return to the homepage to find the projects.',
    description: 'Portfolio of Gustavo Nicacio Aydelkop, a Computer Science student at Insper. Projects in cybersecurity, software engineering, and cloud computing.',
    title: 'Gustavo Nicacio Aydelkop | Cybersecurity and Software Engineering',
    shareAlt: 'Gustavo Nicacio Aydelkop · Cybersecurity and software engineering',
  },
} satisfies Localized<Record<string, unknown>>

type BackgroundEntry = {
  title: Localized
  organization: string
  period: Localized
  details: Localized<string[]>
}

export const experience: BackgroundEntry[] = [
  {
    title: { 'pt-BR': 'Monitor de Linguagens e Paradigmas de Programação', en: 'Teaching Assistant, Programming Languages and Paradigms' },
    organization: 'Insper',
    period: { 'pt-BR': 'Fev 2026 – Jun 2026', en: 'Feb 2026 – Jun 2026' },
    details: {
      'pt-BR': [
        'Colaborei com o professor na elaboração de testes automatizados para os compiladores dos estudantes e corrigi problemas no aplicativo de testes da disciplina.',
        'Apoiei os estudantes no desenvolvimento, na depuração e na compreensão de conceitos de linguagens de programação.',
      ],
      en: [
        'Worked with the instructor to write automated tests for student compilers and fixed issues in the course testing application.',
        'Helped students develop and debug their projects and understand programming language concepts.',
      ],
    },
  },
  {
    title: { 'pt-BR': 'Diretor de Eventos', en: 'Events Director' },
    organization: 'Bateria Imperial · Insper',
    period: { 'pt-BR': 'Jan 2026 – Jun 2026', en: 'Jan 2026 – Jun 2026' },
    details: {
      'pt-BR': ['Coordenei a equipe dos eventos Batizado e Imperialcool, distribuindo responsabilidades e acompanhando o planejamento, a logística e a execução.'],
      en: ['Led the team behind Batizado and Imperialcool, assigning responsibilities and coordinating planning, logistics, and execution.'],
    },
  },
]

export const education: BackgroundEntry = {
  title: { 'pt-BR': 'Bacharelado em Ciência da Computação', en: 'BSc in Computer Science' },
  organization: profile.school,
  period: { 'pt-BR': 'Fev 2024 – Dez 2027 (previsão)', en: 'Feb 2024 – Dec 2027 (expected)' },
  details: {
    'pt-BR': ['Fundamentos de computação, algoritmos, estruturas de dados, linguagens de programação, engenharia de software e segurança da informação.'],
    en: ['Computing fundamentals, algorithms, data structures, programming languages, software engineering, and cybersecurity.'],
  },
}

export const skills: { title: Localized; technologies: Localized<string[]> }[] = [
  {
    title: { 'pt-BR': 'Segurança da informação', en: 'Cybersecurity' },
    technologies: {
      'pt-BR': ['Segurança de aplicações', 'Privacidade web', 'SIEM', 'Wazuh', 'Cloudflare', 'WAF', 'Monitoramento de segurança', 'Zabbix'],
      en: ['Application security', 'Web privacy', 'SIEM', 'Wazuh', 'Cloudflare', 'WAF', 'Security monitoring', 'Zabbix'],
    },
  },
  {
    title: { 'pt-BR': 'Linguagens', en: 'Programming languages' },
    technologies: {
      'pt-BR': ['Python', 'C', 'C#', 'Java', 'JavaScript', 'SQL'],
      en: ['Python', 'C', 'C#', 'Java', 'JavaScript', 'SQL'],
    },
  },
  {
    title: { 'pt-BR': 'Desenvolvimento de software', en: 'Software development' },
    technologies: {
      'pt-BR': ['.NET', 'React', 'Vite', 'Django', 'APIs REST', 'PostgreSQL', 'Backend', 'Frontend', 'Testes automatizados', 'Compiladores'],
      en: ['.NET', 'React', 'Vite', 'Django', 'REST APIs', 'PostgreSQL', 'Backend', 'Frontend', 'Automated testing', 'Compilers'],
    },
  },
  {
    title: { 'pt-BR': 'Nuvem e infraestrutura', en: 'Cloud and infrastructure' },
    technologies: {
      'pt-BR': ['AWS', 'Amazon EC2', 'Amazon VPC', 'AWS IoT Core', 'CloudWatch', 'Docker', 'Kubernetes', 'Jenkins', 'Git', 'CI/CD', 'Grafana', 'Prometheus'],
      en: ['AWS', 'Amazon EC2', 'Amazon VPC', 'AWS IoT Core', 'CloudWatch', 'Docker', 'Kubernetes', 'Jenkins', 'Git', 'CI/CD', 'Grafana', 'Prometheus'],
    },
  },
  {
    title: { 'pt-BR': 'Áreas complementares', en: 'Related areas' },
    technologies: {
      'pt-BR': ['Machine Learning', 'IA aplicada', 'Processamento de documentos', 'Unity', 'Desenvolvimento de jogos', 'Internet das Coisas'],
      en: ['Machine learning', 'Applied AI', 'Document processing', 'Unity', 'Game development', 'Internet of Things'],
    },
  },
]

export type Resume = { id: string; track: Localized; language: Locale; pdf?: `/curriculos/${string}.pdf` }

const securityTrack = { 'pt-BR': 'Cybersecurity', en: 'Cybersecurity' }
const softwareTrack = { 'pt-BR': 'Engenharia de Software', en: 'Software Engineering' }
export const resumes: Resume[] = [
  { id: 'security-pt', track: securityTrack, language: 'pt-BR', pdf: '/curriculos/gustavo-nicacio-aydelkop-cybersecurity-pt.pdf' },
  { id: 'security-en', track: securityTrack, language: 'en', pdf: '/curriculos/gustavo-nicacio-aydelkop-cybersecurity-en.pdf' },
  { id: 'software-pt', track: softwareTrack, language: 'pt-BR', pdf: '/curriculos/gustavo-nicacio-aydelkop-software-pt.pdf' },
  { id: 'software-en', track: softwareTrack, language: 'en', pdf: '/curriculos/gustavo-nicacio-aydelkop-software-en.pdf' },
]

export const languageNames: Localized<Localized> = {
  'pt-BR': { 'pt-BR': 'Português (Brasil)', en: 'Inglês' },
  en: { 'pt-BR': 'Brazilian Portuguese', en: 'English' },
}
