/* Conteúdo textual aprovado (PRD/Produção) centralizado em um único módulo. */

export interface NavItem {
  label: string;
  href: string;
}

export interface Pillar {
  icon: string;
  kicker: string;
  title: string;
  description: string;
  tagsLabel: string;
  tags: string[];
}

export interface ContactRow {
  label: string;
  value: string;
  href: string;
  description: string;
  isEmail?: boolean;
}

export const site = {
  lang: "pt-BR",
  url: "https://ddaniel.me",
  brand: {
    root: "ddaniel",
    dot: ".",
    tld: "me",
  },
  title: "Daniel — Staff Software Engineer",
  description:
    "Cartão de apresentação de Daniel — Staff Software Engineer especializado em arquitetura de sistemas distribuídos de alta escala, infraestrutura resiliente e interfaces refinadas. São Paulo / Remoto.",
  legal: "Daniel",
  year: new Date().getFullYear(),
  availability: "Disponível para novos projetos",
};

export const nav: NavItem[] = [
  { label: "Sobre", href: "#sobre" },
  { label: "Especialidades", href: "#especialidades" },
  { label: "Contato", href: "#contato" },
];

export const hero = {
  eyebrow: "Engenharia de Software & Arquitetura de Sistemas · São Paulo / Remoto",
  title: "Hi, I’m Daniel",
  tagline:
    "Staff Software Engineer especializado em arquitetura de sistemas distribuídos de alta escala, infraestrutura resiliente e interfaces refinadas focadas na experiência do usuário.",
  primaryCta: { label: "Iniciar contato", href: "#contato", icon: "arrow-down" },
  secondaryCta: { label: "LinkedIn", href: "https://linkedin.com/in/ddaniel", icon: "arrow-up-right" },
};

export const manifesto = {
  kicker: "Visão & Atuação",
  title: "Prática, solidez e atenção aos detalhes.",
  lead:
    "Engenheiro de software sênior com mais de uma década projetando sistemas resilientes, pipelines de dados de alta vazão e interfaces com alto rigor visual e técnico. Minha abordagem une solidez de infraestrutura e obsessão pela velocidade e ergonomia para quem desenvolve e quem consome o produto.",
  body:
    "Acredito na simplicidade arquitetural que viabiliza manutenção a longo prazo, escolhas tecnológicas sustentáveis para o negócio e na entrega previsível de software robusto — da topologia de rede ao menor detalhe da interface.",
};

export const specialties = {
  kicker: "Áreas de Atuação",
  title: "Competências & Domínios Técnicos",
  note: "Soluções completas de ponta a ponta",
};

export const pillars: Pillar[] = [
  {
    icon: "server",
    kicker: "01 / Backend & Infra",
    title: "Arquitetura & Sistemas Críticos",
    description:
      "Sistemas distribuídos, mensageria de alta taxa, tolerância a falhas, topologia cloud e serviços de baixa latência.",
    tagsLabel: "Tecnologias-chave",
    tags: ["Kafka", "Kubernetes", "PostgreSQL", "Redis", "Go", "Docker", "AWS / GCP"],
  },
  {
    icon: "code",
    kicker: "02 / Engenharia & Qualidade",
    title: "Plataforma & Eficiência Técnica",
    description:
      "Arquitetura orientada a eventos, tipagem estrita, concorrência idiomática, observabilidade completa e automação de entrega.",
    tagsLabel: "Linguagens & Plataforma",
    tags: ["Go", "Rust", "TypeScript", "Node.js", "Python", "OpenTelemetry", "SQL"],
  },
  {
    icon: "sparkles",
    kicker: "03 / Produto & Interface",
    title: "Design Systems & Superfície",
    description:
      "Construção de design systems modulares, acessibilidade WCAG, performance de renderização a 60fps e arquiteturas de frontend escaláveis.",
    tagsLabel: "Ferramentas de Interface",
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Web Performance", "WCAG AA"],
  },
];

export const contact = {
  kicker: "Contato & Presença",
  title: "Let’s connect",
  intro:
    "Seja para liderança técnica, consultoria em arquitetura distribuída ou projetos especiais — minha caixa de entrada está sempre aberta para boas conversas.",
  rows: [
    {
      label: "E-mail",
      value: "daniel@ddaniel.me",
      href: "mailto:daniel@ddaniel.me",
      description: "Enviar mensagem",
      isEmail: true,
    },
    {
      label: "Código",
      value: "github.com/ddaniel",
      href: "https://github.com/ddaniel",
      description: "Repositórios",
    },
    {
      label: "Social",
      value: "@ddaniel.bsky.social",
      href: "https://bsky.app/profile/ddaniel.bsky.social",
      description: "Rede",
    },
    {
      label: "Rede",
      value: "linkedin.com/in/ddaniel",
      href: "https://linkedin.com/in/ddaniel",
      description: "Perfil",
    },
  ],
  footerNote: "São Paulo / Remoto · Resposta habitual em até 24h úteis",
  timezone: "Horário de Brasília (UTC-3)",
  copyLabel: "Copiar",
  copiedLabel: "Copiado!",
  copyToast: "E-mail copiado para a área de transferência!",
} satisfies {
  kicker: string;
  title: string;
  intro: string;
  rows: ContactRow[];
  footerNote: string;
  timezone: string;
  copyLabel: string;
  copiedLabel: string;
  copyToast: string;
};
