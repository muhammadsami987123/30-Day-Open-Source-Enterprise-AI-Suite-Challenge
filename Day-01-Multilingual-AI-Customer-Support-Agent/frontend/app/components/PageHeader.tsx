export default function PageHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
}) {
  return (
    <header className="relative overflow-hidden border-b border-rule">
      <div
        className="grid-lines pointer-events-none absolute inset-0 opacity-[0.5]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <p className="eyebrow animate-rise">{eyebrow}</p>
        <h1 className="animate-rise delay-1 mt-4 max-w-3xl font-display text-4xl leading-[1.05] text-ink sm:text-6xl">
          {title}
        </h1>
        {lead && (
          <p className="animate-rise delay-2 mt-6 max-w-2xl text-lg leading-relaxed text-ink-2">
            {lead}
          </p>
        )}
      </div>
    </header>
  );
}
