export type LegalSection = { title: string; text: string[] };
export type LegalContent = { title: string; as_of: string; intro: string; sections: LegalSection[] };

// Shared layout for plain-text legal and trust pages (terms, regulatory disclosure, security)
export function LegalDocument({ t }: { t: LegalContent }) {
  return (
    <main className="w-full pt-32 pb-24 bg-background min-h-[calc(100vh-20rem)]">
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        <div className="mb-12 border-b border-border pb-8">
          <h1 className="text-4xl lg:text-5xl font-display font-bold tracking-tight text-foreground mb-4">{t.title}</h1>
          <p className="text-sm font-mono text-muted-foreground uppercase tracking-widest">{t.as_of}</p>
        </div>
        <div className="space-y-10 text-foreground/80 leading-relaxed font-body-md">
          <p className="text-lg">{t.intro}</p>
          {t.sections.map((section) => (
            <section key={section.title} className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">{section.title}</h2>
              {section.text.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
