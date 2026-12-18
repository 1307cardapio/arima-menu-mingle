/**
 * Dados da empresa usados em todo o site.
 * Para trocar o Instagram, altere apenas `instagramUrl` abaixo.
 */
export const site = {
  name: "ARIMA",
  tagline: "DIGITAL COMPANY",
  fullName: "ARIMA — DIGITAL COMPANY",
  slogan: "Desenvolvemos experiências digitais.",
  whatsappDisplay: "+55 75 99292-2452",
  whatsappUrl: "https://wa.me/5575992922452",
  instagramUrl: "https://www.instagram.com/",
} as const;

export const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Demonstrações", href: "#demonstracoes" },
  { label: "Contato", href: "#contato" },
] as const;
