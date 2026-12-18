import type { CSSProperties, ReactNode } from "react";
import { MapPin, Plus, ShoppingBag } from "lucide-react";

import foodAsset from "@/assets/demo-food.webp.asset.json";
import landingAsset from "@/assets/demo-landing.webp.asset.json";
import { cn } from "@/lib/utils";

import { InstagramIcon, WhatsAppIcon } from "./icons";

const DEMO_BRAND = "Brasa Burger";

export function DemoTag({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 font-brand text-[0.55rem] uppercase tracking-[0.28em] text-foreground",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-primary" />
      Demonstração
    </span>
  );
}

function PhoneFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string | undefined;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative w-[15.5rem] shrink-0 rounded-[2.4rem] border border-foreground/15 bg-surface p-2 shadow-elevated",
        className,
      )}
    >
      <div className="absolute left-1/2 top-3.5 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-background" />
      <div className="relative h-[31rem] overflow-hidden rounded-[1.9rem] bg-background">
        {children}
      </div>
    </div>
  );
}

function foodCrop(position: string): CSSProperties {
  return {
    backgroundImage: `url(${foodAsset.url})`,
    backgroundSize: "230%",
    backgroundPosition: position,
  };
}

const menuItems = [
  { name: "Brasa Clássico", detail: "Pão brioche, blend 150g, cheddar e molho da casa", crop: "22% 72%" },
  { name: "Fritas Rústicas", detail: "Porção crocante com sal e ervas", crop: "88% 30%" },
  { name: "Refrigerante", detail: "Lata 350ml bem gelada", crop: "10% 4%" },
];

/** Cardápio digital no celular — projeto demonstrativo fictício. */
export function MenuPhoneMockup({ className }: { className?: string }) {
  return (
    <PhoneFrame className={className}>
      <div className="relative h-28" style={foodCrop("22% 70%")}>
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent" />
        <div className="absolute inset-x-4 bottom-2">
          <p className="font-heading text-base font-semibold text-foreground">{DEMO_BRAND}</p>
          <p className="flex items-center gap-1 text-[0.6rem] text-muted-foreground">
            <MapPin className="size-2.5" /> Delivery e retirada
          </p>
        </div>
      </div>

      <div className="flex gap-1.5 px-4 pt-3">
        {["Burgers", "Porções", "Bebidas"].map((category, index) => (
          <span
            key={category}
            className={cn(
              "rounded-full px-2.5 py-1 text-[0.6rem] font-medium",
              index === 0
                ? "bg-primary text-primary-foreground"
                : "border border-border text-muted-foreground",
            )}
          >
            {category}
          </span>
        ))}
      </div>

      <ul className="space-y-2 px-4 pt-3">
        {menuItems.map((item) => (
          <li
            key={item.name}
            className="flex items-center gap-2.5 rounded-xl border border-border bg-card p-2"
          >
            <span className="size-12 shrink-0 rounded-lg" style={foodCrop(item.crop)} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[0.7rem] font-semibold text-foreground">
                {item.name}
              </span>
              <span className="line-clamp-2 text-[0.55rem] leading-snug text-muted-foreground">
                {item.detail}
              </span>
            </span>
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Plus className="size-3.5" />
            </span>
          </li>
        ))}
      </ul>

      <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-border bg-card/95 p-2.5 backdrop-blur-sm">
        <div className="flex items-center justify-between px-1 text-[0.6rem] text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <ShoppingBag className="size-3" /> Seu pedido
          </span>
          <span className="text-foreground">2 itens</span>
        </div>
        <div className="mt-2 flex items-center justify-center gap-1.5 rounded-xl bg-primary py-2 text-[0.65rem] font-semibold text-primary-foreground">
          <WhatsAppIcon className="size-3" /> Finalizar pelo WhatsApp
        </div>
      </div>
    </PhoneFrame>
  );
}

/** Landing page no celular — projeto demonstrativo fictício. */
export function LandingPhoneMockup({ className }: { className?: string }) {
  return (
    <PhoneFrame className={className}>
      <div
        className="absolute inset-0 bg-cover"
        style={{ backgroundImage: `url(${landingAsset.url})`, backgroundPosition: "82% 50%" }}
      />
      <div className="absolute inset-0 bg-linear-to-b from-background/85 via-background/45 to-background" />
      <div className="relative flex h-full flex-col px-5 pb-5 pt-10">
        <div className="flex items-center justify-between">
          <span className="font-heading text-xs font-semibold tracking-wide text-foreground">
            {DEMO_BRAND}
          </span>
          <span className="flex flex-col gap-1">
            <span className="h-px w-4 bg-foreground" />
            <span className="h-px w-4 bg-foreground" />
          </span>
        </div>

        <div className="mt-auto">
          <span className="text-[0.55rem] uppercase tracking-[0.3em] text-primary-glow">
            Artesanal
          </span>
          <p className="mt-2 font-heading text-[1.55rem] font-semibold leading-[1.1] text-foreground">
            Hambúrguer feito na brasa, do nosso jeito.
          </p>
          <p className="mt-2 text-[0.65rem] leading-relaxed text-muted-foreground">
            Ingredientes frescos, pão da casa e entrega no seu bairro.
          </p>
          <div className="mt-4 flex items-center justify-center gap-1.5 rounded-full bg-primary py-2.5 text-[0.65rem] font-semibold text-primary-foreground">
            <WhatsAppIcon className="size-3" /> Pedir pelo WhatsApp
          </div>
          <div className="mt-2 rounded-full border border-foreground/25 py-2.5 text-center text-[0.65rem] font-medium text-foreground">
            Ver cardápio
          </div>
          <div className="mt-4 flex items-center justify-center gap-3 text-muted-foreground">
            <InstagramIcon className="size-3.5" />
            <WhatsAppIcon className="size-3.5" />
            <MapPin className="size-3.5" />
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}

/** Landing page no computador — projeto demonstrativo fictício. */
export function LandingLaptopMockup({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("@container w-full", className)}>
      <div className="rounded-t-[2.2cqw] border border-b-0 border-foreground/15 bg-surface p-[1.4cqw] shadow-elevated">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[1cqw] bg-background">
          <img
            src={landingAsset.url}
            alt=""
            loading="lazy"
            decoding="async"
            width={1280}
            height={720}
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-r from-background via-background/70 to-transparent" />

          <div className="relative flex h-full flex-col px-[5cqw] py-[3.2cqw]">
            <div className="flex items-center justify-between">
              <span className="font-heading text-[2cqw] font-semibold text-foreground">
                {DEMO_BRAND}
              </span>
              <span className="flex items-center gap-[3cqw] text-[1.35cqw] text-muted-foreground">
                <span>Sobre</span>
                <span>Cardápio</span>
                <span>Contato</span>
                <span className="rounded-full bg-primary px-[2cqw] py-[0.8cqw] font-semibold text-primary-foreground">
                  Pedir agora
                </span>
              </span>
            </div>

            <div className="my-auto max-w-[52cqw]">
              <span className="text-[1.2cqw] uppercase tracking-[0.35em] text-primary-glow">
                Hamburgueria artesanal
              </span>
              <p className="mt-[1.6cqw] font-heading text-[5.2cqw] font-semibold leading-[1.05] text-foreground">
                Feito na brasa, do nosso jeito.
              </p>
              <p className="mt-[1.6cqw] max-w-[40cqw] text-[1.5cqw] leading-relaxed text-muted-foreground">
                Ingredientes frescos, pão da casa e entrega rápida no seu bairro.
              </p>
              <div className="mt-[2.6cqw] flex gap-[1.4cqw] text-[1.4cqw] font-semibold">
                <span className="flex items-center gap-[0.8cqw] rounded-full bg-primary px-[2.6cqw] py-[1.1cqw] text-primary-foreground">
                  <WhatsAppIcon className="size-[1.6cqw]" /> Pedir pelo WhatsApp
                </span>
                <span className="rounded-full border border-foreground/30 px-[2.6cqw] py-[1.1cqw] text-foreground">
                  Ver cardápio
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative mx-[-3cqw] h-[2.2cqw] rounded-b-[2cqw] border border-foreground/15 bg-linear-to-b from-secondary to-surface">
        <div className="absolute left-1/2 top-0 h-[0.7cqw] w-[14cqw] -translate-x-1/2 rounded-b-[1cqw] bg-background/70" />
      </div>
    </div>
  );
}
