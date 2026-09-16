import { Github, Linkedin, Mail, MapPin } from "lucide-react";

const NAME = "Tine Saint-Ghislain";
const HEADLINE = "Product & Technology Leader";
const BIO =
  "Welcome! I build thoughtful digital products and enjoy working with teams that care about the details.";
const INITIALS = NAME.split(" ")
  .map((part) => part[0])
  .join("")
  .slice(0, 2);

const Index = () => {
  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-12">
      <article className="w-full max-w-lg rounded-3xl border border-border/60 bg-card p-8 text-center shadow-[0_20px_50px_-20px_hsl(40_25%_14%/0.25)] sm:p-12">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-primary text-2xl font-semibold tracking-wide text-primary-foreground shadow-md">
          {INITIALS}
        </div>

        <header className="mt-6 space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight text-card-foreground sm:text-4xl">
            {NAME}
          </h1>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">
            {HEADLINE}
          </p>
          <p className="flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            Stockholm, Sweden
          </p>
        </header>

        <p className="mx-auto mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
          {BIO}
        </p>

        <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center">
          <a
            href="https://github.com/tinks"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-secondary/40 px-5 py-2.5 text-sm font-medium text-card-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-secondary hover:shadow-md"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/tine-saint-ghislain-1554b23/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-secondary/40 px-5 py-2.5 text-sm font-medium text-card-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-secondary hover:shadow-md"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            LinkedIn
          </a>
        </div>

        <a
          href="https://www.linkedin.com/in/tine-saint-ghislain-1554b23/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg sm:w-auto"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          Get in touch
        </a>
      </article>
    </main>
  );
};

export default Index;
