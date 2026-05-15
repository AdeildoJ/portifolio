/** URL canônica em produção — substitua pelo domínio real na Vercel (ex.: `https://seudominio.com.br`). */
export const siteUrl = "https://adeildojunior.vercel.app" as const;

export const person = {
  /** Nome civil — uso principal no portfólio e em contatos formais */
  name: "Adeildo Junior",
  /** Apelido que você prefere em comunidades e projetos */
  nickname: "Alastor",
  title: "Desenvolvedor Full Stack & Product Designer",
  tagline:
    "Desenvolvedor focado na criação de sistemas modernos, experiências digitais inteligentes e soluções tecnológicas voltadas para pessoas, igrejas e plataformas interativas.",
} as const;

export const links = {
  github: "https://github.com/AdeildoJ",
  linkedin: "https://www.linkedin.com/in/adeildo-jr-a86a582a4/",
  email: "mailto:ade.alastor@gmail.com",
  /** DDD 81 (PE) — formato internacional para wa.me */
  whatsapp: "https://wa.me/5581997324186",
} as const;

export const specialties = [
  {
    title: "Desenvolvimento Full Stack",
    description: "Produtos web e mobile com stack moderna e integrações sólidas.",
  },
  {
    title: "UX/UI Design",
    description: "Interfaces claras, hierarquia forte e fluxos pensados para pessoas reais.",
  },
  {
    title: "Arquitetura de Sistemas",
    description: "Estruturação de módulos, permissões e regras de negócio coerentes.",
  },
  {
    title: "Documentação Técnica",
    description: "Especificações e registros que alinham time, produto e operação.",
  },
  {
    title: "Scrum & Gestão Ágil",
    description: "Rituais, priorização e entrega contínua com foco em valor.",
  },
  {
    title: "Estruturação de Produtos Digitais",
    description: "Da ideia ao roadmap: visão, escopo e evolução sustentável.",
  },
] as const;

export const techGroups = [
  {
    label: "Frontend",
    items: ["React", "Next.js", "React Native", "TypeScript", "Tailwind CSS"],
  },
  {
    label: "Backend",
    items: ["Firebase", "Firestore", "Authentication", "Storage"],
  },
  {
    label: "Design",
    items: ["Figma", "UI/UX"],
  },
  {
    label: "Organização",
    items: ["Scrum", "Documentação", "Modelagem de processos"],
  },
] as const;

export const projects = [
  {
    slug: "conectafe",
    name: "ConectaFé+",
    status: "Desenvolvido do zero",
    role: "Principal, Product Designer e arquiteto do produto",
    roleBullets: [
      "Desenvolvedor principal",
      "Product Designer",
      "Estruturador do sistema",
      "Arquiteto do produto",
      "Mobile e Web",
      "UX/UI e regras de negócio",
    ],
    summary:
      "Plataforma digital voltada para igrejas, focada em comunicação, gestão espiritual, eventos, contribuições e interação entre membros.",
    stack: ["React Native", "Next.js", "Firebase", "Firestore", "TypeScript", "Tailwind"],
    highlights: [
      "Agenda espiritual",
      "Eventos",
      "Devocionais",
      "Contribuições",
      "Gestão de membros",
      "Registro espiritual",
      "Integração mobile/web",
      "Permissões e aprovações",
      "Presença e calendário",
    ],
    image: "/produtos/conectafemais/Logoconecta.png",
    coverFit: "contain" as const,
    accent: "from-violet-tech/25 to-sky-accent/15",
  },
  {
    slug: "elodex",
    name: "Elodex",
    status: "Desenvolvido do zero",
    role: "Principal, Game System Designer e Product Designer",
    roleBullets: [
      "Desenvolvedor principal",
      "Game System Designer",
      "Estruturador de mecânicas",
      "Product Designer",
      "Mobile e economia do jogo",
      "Regras e progressão",
    ],
    summary:
      "Plataforma mobile inspirada no universo Pokémon, focada em exploração, captura, economia virtual e progressão inteligente.",
    stack: ["React Native", "Firebase", "Firestore", "TypeScript", "GPS"],
    highlights: [
      "Captura e radar",
      "Spawn inteligente",
      "Economia virtual",
      "Ovos misteriosos",
      "Progressão por distância",
      "Anti-abuso",
      "Raridade e coleção",
    ],
    image: "/produtos/elodex/EloDexLogo.png",
    coverFit: "contain" as const,
    accent: "from-sky-accent/20 to-violet-soft/15",
  },
  {
    slug: "nutrisync",
    name: "NutriSync",
    status: "Consultoria e estruturação",
    role: "Consultor técnico, Scrum Master e regras de negócio",
    roleBullets: [
      "Consultor técnico",
      "Scrum Master",
      "Estruturador de processos",
      "Especialista em regras de negócio",
      "Documentação e fluxos",
      "Apoio visual em telas mockadas",
    ],
    summary:
      "Sistema hospitalar voltado para gestão nutricional, produção enteral/parenteral, controle de estoque e estruturação operacional.",
    stack: ["Processos", "Documentação", "Scrum", "Regras de negócio", "UX auxiliar"],
    highlights: [
      "Fluxos operacionais",
      "Regras de negócio",
      "Organização hospitalar",
      "Planejamento de funcionalidades",
      "Módulos e integração",
      "Interfaces mockadas",
    ],
    image: "/produtos/nutrisync/logonutri.png",
    coverFit: "contain" as const,
    accent: "from-ink/30 to-violet-tech/20",
  },
] as const;

export type GalleryItem = { src: string; alt: string };

/** Telas atuais em `produtos/conectafemais` (sem a logo). 1º login mobile, 2º home mobile; depois o restante. */
export const galleryConectafe: readonly GalleryItem[] = [
  { src: "/produtos/conectafemais/tela-mobile-login.jpeg", alt: "ConectaFé+ — login (mobile)" },
  { src: "/produtos/conectafemais/tela-mobile-home.jpeg", alt: "ConectaFé+ — home (mobile)" },
  { src: "/produtos/conectafemais/tela-mobile-grupos-gps.jpeg", alt: "ConectaFé+ — grupos e GPS (mobile)" },
  { src: "/produtos/conectafemais/tela-mobile-loja.jpeg", alt: "ConectaFé+ — loja (mobile)" },
  { src: "/produtos/conectafemais/tela-mobile-noticias.jpeg", alt: "ConectaFé+ — notícias (mobile)" },
  { src: "/produtos/conectafemais/tela-mobile-oracao.jpeg", alt: "ConectaFé+ — oração (mobile)" },
  { src: "/produtos/conectafemais/tela-mobile-pagamento.jpeg", alt: "ConectaFé+ — pagamento (mobile)" },
  { src: "/produtos/conectafemais/tela-mobile-perfil.jpeg", alt: "ConectaFé+ — perfil (mobile)" },
  { src: "/produtos/conectafemais/web-tela-login.png", alt: "ConectaFé+ — login (web)" },
  { src: "/produtos/conectafemais/tela-web-home.png", alt: "ConectaFé+ — home (web)" },
  { src: "/produtos/conectafemais/tela-web-home-menu-aberto.png", alt: "ConectaFé+ — home com menu (web)" },
  { src: "/produtos/conectafemais/tela-web-cadastro.png", alt: "ConectaFé+ — cadastro (web)" },
  { src: "/produtos/conectafemais/tela-web-financeiro.png", alt: "ConectaFé+ — financeiro (web)" },
  { src: "/produtos/conectafemais/web-painel-financeiro.png", alt: "ConectaFé+ — painel financeiro (web)" },
  { src: "/produtos/conectafemais/web-relatoriopdf.png", alt: "ConectaFé+ — relatório PDF (web)" },
] as const;

/** Telas atuais em `produtos/elodex` (sem a logo). 1º login, 2º mapa principal (“home” do app); depois o restante. */
export const galleryElodex: readonly GalleryItem[] = [
  { src: "/produtos/elodex/tela-login.jpeg", alt: "Elodex — login" },
  { src: "/produtos/elodex/tela-mapa-pokemon.jpeg", alt: "Elodex — mapa principal (home)" },
  { src: "/produtos/elodex/tela-batalha-online.jpeg", alt: "Elodex — batalha online" },
  { src: "/produtos/elodex/tela-batalha.jpeg", alt: "Elodex — batalha" },
  { src: "/produtos/elodex/tela-box.jpeg", alt: "Elodex — box" },
  { src: "/produtos/elodex/tela-card-jogador.jpeg", alt: "Elodex — card do jogador" },
  { src: "/produtos/elodex/tela-formacao-de-sala.jpeg", alt: "Elodex — formação de sala" },
  { src: "/produtos/elodex/tela-info-pokemon.jpeg", alt: "Elodex — informações do Pokémon" },
  { src: "/produtos/elodex/tela-info-pokemon1.jpeg", alt: "Elodex — informações do Pokémon (detalhe)" },
  { src: "/produtos/elodex/tela-mapa.jpeg", alt: "Elodex — mapa" },
  { src: "/produtos/elodex/tela-mapa1.jpeg", alt: "Elodex — mapa (alternativo)" },
  { src: "/produtos/elodex/tela-personagens.jpeg", alt: "Elodex — personagens" },
  { src: "/produtos/elodex/tela-procura-pokemon.jpeg", alt: "Elodex — busca Pokémon" },
  { src: "/produtos/elodex/tela-registra-se.jpeg", alt: "Elodex — cadastro" },
  { src: "/produtos/elodex/tela-sala-de-batalha-online.jpeg", alt: "Elodex — sala de batalha online" },
  { src: "/produtos/elodex/tela-time.jpeg", alt: "Elodex — time" },
  { src: "/produtos/elodex/tela-web-gerenciamento-personagem.png", alt: "Elodex — gerenciamento de personagem (web)" },
  { src: "/produtos/elodex/tela-web-mapa.png", alt: "Elodex — mapa (web)" },
  { src: "/produtos/elodex/web-tela-loja.png", alt: "Elodex — loja (web)" },
] as const;

export const processSteps = [
  { title: "Pesquisa", text: "Contexto, usuários e restrições antes do desenho." },
  { title: "Organização", text: "Prioridades, escopo e indicadores de sucesso claros." },
  { title: "Wireframes", text: "Estrutura e fluxos validados com leveza e velocidade." },
  { title: "Estruturação", text: "Módulos, dados e permissões alinhados ao negócio." },
  { title: "Planejamento", text: "Entregas contínuas com risco visível e mitigado." },
  { title: "UX", text: "Clareza, consistência e acessibilidade no detalhe." },
  { title: "Visão de produto", text: "Experiência coerente do primeiro contato à operação." },
] as const;

export const experiencePillars = [
  {
    title: "Desenvolvimento",
    items: ["Frontend", "Mobile", "Integração", "Firebase"],
  },
  {
    title: "Gestão",
    items: ["Scrum", "Processos", "Organização"],
  },
  {
    title: "Produto",
    items: ["UX", "Estruturação", "Funcionalidades"],
  },
] as const;
