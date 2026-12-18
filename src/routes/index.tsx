import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Headset,
  LayoutTemplate,
  MousePointerClick,
  Smartphone,
  Sparkles,
  Target,
  UtensilsCrossed,
} from "lucide-react";

import brandAsset from "@/assets/arima-brand.webp.asset.json";
import { Header } from "@/components/site/header";
import { InstagramIcon, WhatsAppIcon } from "@/components/site/icons";
import {
  DemoTag,
  LandingLaptopMockup,
  LandingPhoneMockup,
  MenuPhoneMockup,
} from "@/components/site/mockups";
import { Reveal } from "@/components/site/reveal";
import { Wordmark } from "@/components/site/wordmark";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";

const TITLE = "ARIMA — DIGITAL COMPANY | Landing pages e cardápios digitais";
const DESCRIPTION =
  "A ARIMA cria landing pages para qualquer negócio e cardápios digitais para lanchonetes e delivery. Design moderno, feito para celular. Solicite um orçamento pelo WhatsApp.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: site.fullName },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
  }),
  component: Index,
});

const rise = (delay: number) => ({ "--rise-delay": `${delay}ms` }) as CSSProperties;

function WhatsAppLink({
  children,
  className,
  size = "xl",
}: {
  children: string;
  className?: string;
  size?: "xl" | "lg";
}) {
  return (
    <Button asChild variant="brand" size={size} className={className}>
      <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon />
        {children}
      </a>
    </Button>
  );
}

function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <Reveal className="max-w-2xl">
      <p className="eyebrow flex items-center gap-3">
        <span className="h-px w-8 bg-primary" />
        {eyebrow}
      </p>
      <h2 className="mt-5 font-heading text-[2rem] font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
        {title}
      </h2>
      {text ? (
        <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">{text}</p>
      ) : null}
    </Reveal>
  );
}

function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-16">
      {/* Traços diagonais inspirados na marca */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="beam animate-beam absolute -left-24 top-28 h-px w-80 -rotate-45 sm:w-[32rem]" />
        <div className="beam animate-beam absolute -right-32 bottom-24 h-px w-80 -rotate-45 [animation-delay:2.5s] sm:w-[36rem]" />
        <div className="absolute -left-40 -top-10 h-72 w-[30rem] -rotate-45 bg-linear-to-r from-foreground/[0.05] to-transparent" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-2 px-5 pb-20 sm:px-8 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pb-16">
        <div className="relative -mx-5 lg:order-2 lg:mx-0">
          <img
            src={brandAsset.url}
            alt="Logotipo ARIMA — DIGITAL COMPANY"
            width={1000}
            height={1000}
            fetchPriority="high"
            decoding="async"
            className="animate-float mx-auto aspect-[4/3] w-full max-w-xl object-cover [mask-image:radial-gradient(closest-side,black_60%,transparent)] lg:aspect-square"
          />
        </div>

        <div className="relative lg:order-1">
          <p className="eyebrow animate-rise flex items-center gap-3" style={rise(100)}>
            <span className="h-px w-8 bg-primary" />
            Landing pages · Cardápios digitais
          </p>
          <h1
            className="animate-rise mt-6 font-heading text-[2.6rem] font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-[4.25rem]"
            style={rise(200)}
          >
            <span className="text-silver">Sua marca merece uma nova </span>
            <span className="text-primary">presença digital.</span>
          </h1>
          <p
            className="animate-rise mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={rise(350)}
          >
            Criamos experiências digitais que valorizam sua marca, apresentam seus serviços e
            aproximam você dos seus clientes.
          </p>
          <div
            className="animate-rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={rise(500)}
          >
            <WhatsAppLink>Solicitar orçamento</WhatsAppLink>
            <Button asChild variant="ghostLight" size="xl">
              <a href="#servicos">
                Conhecer soluções
                <ArrowDown />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

const pillars = [
  { icon: Sparkles, label: "Modernas", text: "Visual atual, limpo e alinhado à sua marca." },
  { icon: Target, label: "Estratégicas", text: "Cada seção conduz o visitante até o contato." },
  { icon: LayoutTemplate, label: "Personalizadas", text: "Criadas do zero para o seu negócio." },
];

function About() {
  return (
    <section id="sobre" className="relative border-t border-border py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <SectionHeading
          eyebrow="Sobre a ARIMA"
          title="Mais do que um site. Uma nova imagem para o seu negócio."
          text="A ARIMA nasceu para transformar a maneira como empresas se apresentam no ambiente digital. Desenvolvemos páginas modernas, estratégicas e personalizadas para destacar negócios, transmitir profissionalismo e gerar novas oportunidades."
        />
        <ul className="self-end">
          {pillars.map((pillar, index) => (
            <li key={pillar.label}>
              <Reveal delay={index * 120}>
                <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 border-t border-border py-6">
                  <span className="flex size-12 items-center justify-center rounded-full border border-border bg-card text-primary">
                    <pillar.icon className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-heading text-lg font-semibold text-foreground">
                      {pillar.label}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">{pillar.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const services = [
  {
    icon: MousePointerClick,
    audience: "Para qualquer tipo de negócio",
    title: "Landing Pages",
    text: "Dê uma nova identidade digital ao seu negócio com uma página profissional, moderna e personalizada.",
    features: [
      "Design exclusivo",
      "Apresentação profissional da empresa",
      "Botões de contato",
      "Adaptação para celulares",
      "Links para redes sociais",
      "Estrutura pensada para atrair clientes",
    ],
  },
  {
    icon: UtensilsCrossed,
    audience: "Para lanchonetes e delivery",
    title: "Cardápios Digitais",
    text: "Modernize os pedidos do seu estabelecimento com um cardápio digital prático e organizado.",
    features: [
      "Categorias e produtos",
      "Fotos dos produtos",
      "Preços e descrições",
      "Carrinho de pedidos",
      "Finalização pelo WhatsApp",
      "Organização dos pedidos para estabelecimentos com delivery",
    ],
  },
];

function Services() {
  return (
    <section id="servicos" className="relative border-t border-border py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="Nossos serviços" title="Duas soluções. Um mesmo padrão de qualidade." />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 150} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card-gradient p-7 transition-colors duration-500 hover:border-primary/50 sm:p-10">
                <div className="beam absolute inset-x-10 top-0 h-px opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="flex items-start justify-between gap-4">
                  <span className="flex size-14 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary">
                    <service.icon className="size-6" />
                  </span>
                  <span className="font-brand text-4xl text-foreground/10">0{index + 1}</span>
                </div>
                <p className="eyebrow mt-8">{service.audience}</p>
                <h3 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-foreground">
                  {service.title}
                </h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{service.text}</p>
                <ul className="mt-8 space-y-3.5 border-t border-border pt-8">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 text-sm text-foreground/90"
                    >
                      <span className="mt-0.5 flex size-5 items-center justify-center rounded-full bg-primary/15 text-primary">
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href={site.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Solicitar orçamento de ${service.title}`}
                  className="mt-10 inline-flex items-center gap-2 self-start border-b border-primary pb-1 text-sm font-semibold text-foreground transition-colors hover:text-primary"
                >
                  Solicitar orçamento
                  <ArrowUpRight className="size-4" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Demos() {
  return (
    <section
      id="demonstracoes"
      className="relative overflow-hidden border-t border-border bg-surface py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Demonstrações"
          title="Veja como o seu negócio pode aparecer."
          text="Os projetos abaixo são fictícios, criados apenas para demonstrar o estilo e a estrutura das nossas páginas."
        />

        <div className="mt-16 grid items-end gap-16 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
          <Reveal>
            <figure>
              <div className="px-3">
                <LandingLaptopMockup />
              </div>
              <figcaption className="mt-8 flex flex-wrap items-center gap-3">
                <DemoTag />
                <span className="text-sm text-muted-foreground">
                  Landing page de uma hamburgueria fictícia, no computador.
                </span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="flex flex-col items-center gap-14 sm:flex-row sm:items-start sm:justify-center sm:gap-6">
            <Reveal delay={120}>
              <figure className="flex flex-col items-center">
                <LandingPhoneMockup />
                <figcaption className="mt-6 flex flex-col items-center gap-2 text-center">
                  <DemoTag />
                  <span className="text-sm text-muted-foreground">Landing page no celular</span>
                </figcaption>
              </figure>
            </Reveal>
            <Reveal delay={240} className="sm:mt-12">
              <figure className="flex flex-col items-center">
                <MenuPhoneMockup />
                <figcaption className="mt-6 flex flex-col items-center gap-2 text-center">
                  <DemoTag />
                  <span className="text-sm text-muted-foreground">Cardápio digital com carrinho</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

const differentials = [
  {
    icon: Sparkles,
    title: "Design moderno e personalizado",
    text: "Nada de modelo pronto: o visual é criado para a identidade da sua marca.",
  },
  {
    icon: Smartphone,
    title: "Experiência otimizada para celulares",
    text: "Páginas pensadas primeiro para a tela onde seus clientes realmente estão.",
  },
  {
    icon: MousePointerClick,
    title: "Facilidade de utilização",
    text: "Navegação clara, para o cliente encontrar o que procura em poucos toques.",
  },
  {
    icon: Headset,
    title: "Atendimento direto",
    text: "Você fala com quem desenvolve o projeto, pelo WhatsApp.",
  },
  {
    icon: Target,
    title: "Soluções pensadas para cada negócio",
    text: "Entendemos o seu funcionamento antes de definir a estrutura da página.",
  },
];

function Differentials() {
  return (
    <section id="diferencial" className="relative border-t border-border py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow="Nosso diferencial" title="Sua empresa em outro nível." />
        </div>
        <ol>
          {differentials.map((item, index) => (
            <li key={item.title}>
              <Reveal delay={index * 90}>
                <div className="group grid grid-cols-[auto_minmax(0,1fr)] gap-5 border-t border-border py-7 sm:gap-8">
                  <span className="font-brand text-xs text-primary">0{index + 1}</span>
                  <div className="min-w-0">
                    <h3 className="flex items-center gap-3 font-heading text-xl font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {item.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section id="contato" className="relative px-5 pb-24 sm:px-8 sm:pb-32">
      <Reveal className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card-gradient px-6 py-16 text-center sm:px-16 sm:py-24">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-full size-[34rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-primary/25 blur-3xl" />
            <div className="beam animate-beam absolute -left-20 top-16 h-px w-72 -rotate-45" />
            <div className="beam animate-beam absolute -right-20 bottom-16 h-px w-72 -rotate-45 [animation-delay:2.5s]" />
          </div>
          <div className="relative mx-auto max-w-2xl">
            <p className="eyebrow">Vamos conversar</p>
            <h2 className="mt-5 font-heading text-[2rem] font-semibold leading-[1.1] tracking-tight text-silver sm:text-5xl">
              Está na hora de renovar sua presença digital.
            </h2>
            <p className="mt-5 text-base text-muted-foreground sm:text-lg">
              Vamos transformar sua ideia em uma experiência digital profissional.
            </p>
            <WhatsAppLink className="mt-10 h-14 w-full px-9 font-brand text-xs tracking-[0.2em] sm:w-auto">
              FALAR COM A ARIMA
            </WhatsAppLink>
            <p className="mt-5 text-sm text-muted-foreground">WhatsApp {site.whatsappDisplay}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

const footerLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Contato", href: "#contato" },
];

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-14 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div>
          <Wordmark />
          <p className="mt-5 text-sm text-muted-foreground">{site.slogan}</p>
        </div>

        <nav aria-label="Rodapé">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex gap-3">
          <a
            href={site.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp da ARIMA"
            className="flex size-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
          >
            <WhatsAppIcon className="size-[1.15rem]" />
          </a>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram da ARIMA"
            className="flex size-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
          >
            <InstagramIcon className="size-[1.15rem]" />
          </a>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-5 py-6 text-xs text-muted-foreground sm:px-8">
          © {site.fullName}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Demos />
        <Differentials />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
