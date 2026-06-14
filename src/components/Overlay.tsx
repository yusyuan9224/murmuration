const PROJECTS = [
  { name: "ClauseLens", href: "https://github.com/yusyuan9224/clauselens" },
  { name: "RAGGauge", href: "https://github.com/yusyuan9224/raggauge" },
  { name: "DocWarden", href: "https://github.com/yusyuan9224/docwarden" },
  { name: "Kindling UI", href: "https://github.com/yusyuan9224/kindling-ui" },
  { name: "Latentscape", href: "https://github.com/yusyuan9224/latentscape" },
];

export function Overlay() {
  return (
    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
      <div
        className="mm-fade-up max-w-2xl"
        style={{ textShadow: "0 2px 40px rgba(0,0,0,0.7)" }}
      >
        <p className="font-mm-mono text-[11px] uppercase tracking-[0.3em] text-mm-faint">
          a local-AI portfolio
        </p>
        <h1 className="mt-3 text-5xl font-semibold tracking-tight text-mm-fg sm:text-7xl">
          Murmuration
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-mm-muted sm:text-base">
          ~80,000 GPU particles flowing through the real embedding clusters of five
          local-AI projects. Pure shaders, zero cloud. Move your cursor to part the
          flock.
        </p>
        <nav className="pointer-events-auto mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mm-mono text-xs">
          {PROJECTS.map((p) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noreferrer"
              className="text-mm-muted transition-colors hover:text-mm-accent"
            >
              {p.name}
            </a>
          ))}
          <a
            href="https://github.com/yusyuan9224/murmuration"
            target="_blank"
            rel="noreferrer"
            className="text-mm-faint transition-colors hover:text-mm-fg"
          >
            ↗ source
          </a>
        </nav>
      </div>
    </div>
  );
}
