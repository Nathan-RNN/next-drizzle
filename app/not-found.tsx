import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-zinc-50 px-6 py-16 dark:bg-black">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[min(90vw,28rem)] -translate-x-1/2 rounded-full bg-primary/25 blur-3xl dark:bg-primary/20"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-0 h-48 w-48 translate-x-1/4 translate-y-1/4 rounded-full bg-zinc-300/40 blur-3xl dark:bg-zinc-800/40"
      />

      <p className="pointer-events-none absolute inset-0 flex items-center justify-center font-heading text-[clamp(7rem,20vw,16rem)] font-bold leading-none tracking-tighter text-zinc-200/90 select-none dark:text-zinc-900/90">
        404
      </p>

      <div className="relative z-10 flex max-w-md flex-col items-center text-center">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Erreur
        </p>
        <h1 className="font-sans text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Page introuvable
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          La page que vous cherchez n&apos;existe pas ou a été déplacée.
        </p>
        <Button className="mt-10 gap-2 font-sans" size="lg" asChild>
          <Link href="/">
            <ArrowLeft aria-hidden className="size-4" />
            Retour à l&apos;accueil
          </Link>
        </Button>
      </div>
    </div>
  );
}
