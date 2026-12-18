import { site } from "@/config/site";
import { cn } from "@/lib/utils";

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex flex-col leading-none", className)}>
      <span className="font-brand text-lg tracking-[0.18em] text-silver">{site.name}</span>
      <span className="mt-1 font-brand text-[0.5rem] tracking-[0.42em] text-muted-foreground">
        {site.tagline}
      </span>
    </span>
  );
}
