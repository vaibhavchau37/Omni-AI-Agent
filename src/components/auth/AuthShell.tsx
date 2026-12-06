import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Zap } from "lucide-react";

interface AuthShellProps {
  title: string;
  description: string;
  children: ReactNode;
}

export const AuthShell = ({ title, description, children }: AuthShellProps) => (
  <div className="relative min-h-[100dvh] overflow-y-auto bg-background text-foreground">
    <div className="pointer-events-none absolute inset-x-0 top-0 h-px warm-rule opacity-80" />
    <div className="mx-auto flex min-h-[100dvh] max-w-[1440px] flex-col px-4 sm:px-8 lg:px-12">
      <header className="flex h-16 shrink-0 items-center justify-between border-b border-border/50">
        <Link to="/" className="inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-md border border-border bg-secondary">
            <img src="/favicon.png" alt="" aria-hidden="true" className="h-7 w-7 object-contain" />
          </span>
          <span className="font-display text-base font-semibold">OmniAgent</span>
        </Link>
        <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground">
          Back to chat <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </header>

      <div className="grid flex-1 grid-cols-1 items-center gap-8 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(24rem,28rem)] lg:gap-16 lg:py-12">
        <section className="hidden max-w-xl lg:block" aria-label="OmniAgent introduction">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase text-muted-foreground">
            <Zap className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            Your everyday AI workspace
          </div>
          <h2 className="mt-8 max-w-lg font-display text-5xl font-semibold leading-[1.08] text-foreground">
            Your next clear step starts here.
          </h2>
          <p className="mt-5 max-w-md text-base leading-7 text-muted-foreground">
            Pick up where your day left off, in English or हिंदी.
          </p>
          <div className="mt-12 flex items-center gap-3 border-t border-border/60 pt-5 text-xs font-medium text-muted-foreground">
            <span className="text-primary">INDIA</span>
            <span aria-hidden="true" className="h-3.5 w-px bg-border" />
            <span>ENGLISH</span>
            <span aria-hidden="true" className="h-3.5 w-px bg-border" />
            <span>हिंदी</span>
          </div>
        </section>

        <main className="mx-auto w-full max-w-md lg:mx-0 lg:justify-self-end">
          <div className="rounded-lg border border-border/70 bg-card/80 p-5 backdrop-blur-xl sm:p-8">
            <div className="mb-7">
              <p className="text-xs font-semibold uppercase text-primary">Secure access</p>
              <h1 className="mt-2 font-display text-2xl font-semibold">{title}</h1>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
            </div>
            {children}
          </div>
          <p className="mt-5 text-center text-xs text-muted-foreground">
            OmniAgent · India · English + हिंदी
          </p>
        </main>
      </div>
    </div>
  </div>
);