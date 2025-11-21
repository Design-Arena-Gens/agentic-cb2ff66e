export default function Home() {
  const colorPalette = [
    { name: "Pure White", hex: "#FFFFFF" },
    { name: "Deep Charcoal", hex: "#1F1F23" },
    { name: "Soft Gold", hex: "#D7C6A3" },
    { name: "Ink Black", hex: "#0A0A0B" },
    { name: "Warm Gray", hex: "#C8C1B6" },
    { name: "Technical Silver", hex: "#DFE2E5" },
  ];

  const textures = [
    {
      title: "Matte Art Paper",
      description: "Muted foundation for packaging, keeps focus on form.",
      style:
        "bg-[linear-gradient(145deg,rgba(255,255,255,0.7)_0%,rgba(230,230,230,0.9)_100%)]",
      overlay:
        "after:absolute after:inset-0 after:bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.7),transparent_55%)]",
    },
    {
      title: "Gold Foil Emboss",
      description: "Ultra-fine metallic sheen for signature accents.",
      style:
        "bg-[linear-gradient(135deg,#f8f0d9_0%,#d6b989_38%,#9e8057_70%,#f1dcb3_100%)]",
      overlay:
        "after:absolute after:inset-0 after:bg-[linear-gradient(120deg,rgba(255,255,255,0.6),rgba(255,255,255,0)_45%,rgba(0,0,0,0.25)_100%)] after:mix-blend-soft-light",
    },
    {
      title: "Technical Grid",
      description: "Precision scaffolding for pattern R&D visuals.",
      style: "bg-[#f2f2f3]",
      overlay:
        "before:absolute before:inset-4 before:bg-[linear-gradient(to_right,rgba(0,0,0,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.08)_1px,transparent_1px)] before:bg-[size:28px_28px]",
    },
    {
      title: "Micro Stitching",
      description: "Subtle seam hints for couture craftsmanship.",
      style: "bg-[#fbfbfb]",
      overlay:
        "before:absolute before:inset-5 before:bg-[radial-gradient(circle,rgba(0,0,0,0.12)_0,rgba(0,0,0,0)_60%)] before:bg-[size:14px_14px] before:opacity-60",
    },
  ];

  const patterns = [
    {
      name: "Contour Draft",
      className:
        "bg-[radial-gradient(circle_at_top_left,rgba(215,198,163,0.35),transparent_65%)]",
      overlay:
        "after:bg-[linear-gradient(120deg,rgba(0,0,0,0.05)_12px,transparent_12px)] after:bg-[size:46px_46px]",
    },
    {
      name: "Precision Linework",
      className: "bg-[#f6f6f6]",
      overlay:
        "after:bg-[linear-gradient(to_right,rgba(31,31,35,0.14)_1px,transparent_1px),linear-gradient(to_bottom,rgba(31,31,35,0.08)_1px,transparent_1px)] after:bg-[size:18px_18px]",
    },
    {
      name: "CAD Seam Map",
      className:
        "bg-[linear-gradient(140deg,rgba(31,31,35,0.05),rgba(223,226,229,0.25))]",
      overlay:
        "after:bg-[repeating-linear-gradient(135deg,transparent,transparent_18px,rgba(31,31,35,0.16)_18px,rgba(31,31,35,0.16)_19px)]",
    },
  ];

  return (
    <main className="relative mx-auto flex min-h-screen max-w-[1200px] flex-col gap-14 px-6 py-14 text-zinc-900">
      <section className="relative overflow-hidden rounded-[32px] border border-white/70 bg-white/80 px-10 py-12 shadow-[0_40px_80px_rgba(15,15,20,0.08)] backdrop-blur">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(215,198,163,0.25),transparent_60%),radial-gradient(circle_at_bottom_right,rgba(31,31,35,0.12),transparent_65%)]" />
        <div className="relative flex flex-col gap-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="space-y-4">
              <p className="text-xs tracking-[0.35em] text-zinc-600">BRANDBOARD</p>
              <h1 className="font-serif text-5xl tracking-[0.22em] text-[#1F1F23] sm:text-6xl">
                ITAFCOUTURE
              </h1>
              <p className="max-w-xl text-sm uppercase tracking-[0.38em] text-zinc-500">
                Digital Couture Maison · Precision Tailoring Systems
              </p>
            </div>
            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full border border-white/60 bg-[#1F1F23] text-white shadow-lg">
              <span className="absolute inset-0 flex items-center justify-center font-serif text-4xl tracking-[0.4em]">
                IC
              </span>
              <span className="absolute inset-0 rounded-full border border-white/20" />
              <div className="absolute inset-3 rounded-full border border-white/10" />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div className="space-y-4">
              <h2 className="font-serif text-xl tracking-[0.32em] text-zinc-700">
                PRIMARY LOGO
              </h2>
              <div className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white/70 p-8">
                <div className="text-4xl tracking-[0.32em] text-[#0A0A0B]">
                  <span className="font-serif text-5xl tracking-[0.36em]">
                    ITAF
                  </span>
                  <span className="font-sans text-[38px] font-light tracking-[0.32em] text-[#1F1F23]">
                    COUTURE
                  </span>
                </div>
                <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
                  Couture-grade wordmark blending high-fashion serif nuance with
                  technical sans precision.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <h2 className="font-serif text-xl tracking-[0.32em] text-zinc-700">
                MONOGRAM
              </h2>
              <div className="relative flex h-full min-h-[200px] items-center justify-center overflow-hidden rounded-2xl border border-zinc-200 bg-white/70 p-8">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(215,198,163,0.28),transparent_60%)]" />
                <div className="absolute inset-[22px] rounded-[34px] border border-zinc-200/60" />
                <span className="relative font-serif text-6xl tracking-[0.32em] text-[#1F1F23]">
                  IC
                </span>
                <div className="absolute inset-6 rounded-[30px] border border-zinc-100/50" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-8 rounded-[28px] border border-white/60 bg-white/85 p-10 shadow-[0_30px_60px_rgba(14,14,18,0.08)] backdrop-blur">
        <div className="flex flex-col gap-4">
          <h2 className="font-serif text-2xl tracking-[0.32em] text-zinc-700">
            COLOR PALETTE
          </h2>
          <p className="max-w-2xl text-sm uppercase tracking-[0.3em] text-zinc-500">
            Neutral architecture anchored by couture gold and technical metallics for
            a timeless yet future-focused identity.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {colorPalette.map((color) => (
            <div
              key={color.name}
              className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white/70 p-4 transition-all hover:border-[#D7C6A3]/60 hover:shadow-lg"
            >
              <div
                className="h-20 rounded-xl border border-zinc-100"
                style={{ backgroundColor: color.hex }}
              />
              <div className="mt-4 space-y-1">
                <p className="text-xs font-semibold tracking-[0.3em] text-zinc-600">
                  {color.name}
                </p>
                <p className="text-[11px] tracking-[0.28em] text-zinc-400">
                  {color.hex}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-8 rounded-[28px] border border-white/60 bg-white/80 p-10 shadow-[0_30px_60px_rgba(14,14,18,0.07)] backdrop-blur">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-serif text-2xl tracking-[0.32em] text-zinc-700">
            TYPOGRAPHY SYSTEM
          </h2>
          <p className="max-w-xl text-xs uppercase tracking-[0.32em] text-zinc-500">
            Elevated serif headlines paired with calibrated sans for interface
            fidelity.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white/75 p-8">
            <p className="text-[11px] tracking-[0.32em] text-zinc-500">
              SERIF · DISPLAY
            </p>
            <p className="font-serif text-4xl tracking-[0.28em] text-[#1F1F23]">
              ITAFCOUTURE · Atelier Edition
            </p>
            <p className="font-serif text-base leading-relaxed tracking-[0.06em] text-zinc-600">
              Tailoring narratives shaped with luminous serif contrast for couture
              storytelling and elevated campaign titles.
            </p>
          </div>
          <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white/75 p-8">
            <p className="text-[11px] tracking-[0.32em] text-zinc-500">
              SANS-SERIF · SYSTEM
            </p>
            <p className="font-sans text-[34px] font-light tracking-[0.25em] text-[#1F1F23]">
              Precision Interface Language
            </p>
            <p className="text-sm leading-relaxed tracking-[0.1em] text-zinc-600">
              Human-centric UX labels, garment spec data, and commerce layers rely on
              the modern sans for crisp digital legibility.
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-8 rounded-[28px] border border-white/60 bg-white/75 p-10 shadow-[0_30px_60px_rgba(14,14,18,0.06)] backdrop-blur">
        <div className="flex flex-col gap-4">
          <h2 className="font-serif text-2xl tracking-[0.32em] text-zinc-700">
            TEXTURES & MATERIALS
          </h2>
          <p className="max-w-2xl text-sm uppercase tracking-[0.3em] text-zinc-500">
            Tactile ecosystem balancing archival couture craft with contemporary
            technical finishes.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {textures.map((texture) => (
            <div
              key={texture.title}
              className={`relative overflow-hidden rounded-3xl border border-white/60 bg-white/60 p-6 shadow-[inset_0_0_35px_rgba(0,0,0,0.04)] ${texture.style}`}
            >
              <div className={`pointer-events-none absolute inset-0 ${texture.overlay}`} />
              <div className="relative flex h-full flex-col justify-between">
                <h3 className="font-serif text-lg tracking-[0.32em] text-[#1F1F23]">
                  {texture.title}
                </h3>
                <p className="mt-6 text-xs uppercase tracking-[0.28em] text-zinc-600">
                  {texture.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-8 rounded-[28px] border border-white/60 bg-white/80 p-10 shadow-[0_30px_60px_rgba(14,14,18,0.07)] backdrop-blur">
        <div className="flex flex-col gap-4">
          <h2 className="font-serif text-2xl tracking-[0.32em] text-zinc-700">
            BRAND PATTERNS
          </h2>
          <p className="max-w-2xl text-sm uppercase tracking-[0.3em] text-zinc-500">
            Ultra-thin patternline motifs derived from digital sewing schematics for
            product wraps, linings, and interface frames.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {patterns.map((pattern) => (
            <div
              key={pattern.name}
              className={`relative overflow-hidden rounded-3xl border border-white/60 bg-white/70 p-6 shadow-[inset_0_0_30px_rgba(15,15,20,0.08)] ${pattern.className}`}
            >
              <div
                className={`pointer-events-none absolute inset-0 opacity-70 after:absolute after:inset-6 after:rounded-2xl after:opacity-85 ${pattern.overlay}`}
              />
              <div className="relative flex h-full flex-col justify-end">
                <p className="font-serif text-lg tracking-[0.32em] text-[#1F1F23]">
                  {pattern.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-8 rounded-[28px] border border-white/60 bg-white/80 p-10 shadow-[0_30px_60px_rgba(14,14,18,0.06)] backdrop-blur">
        <div className="flex flex-col gap-4">
          <h2 className="font-serif text-2xl tracking-[0.32em] text-zinc-700">
            IMAGERY DIRECTION
          </h2>
          <p className="max-w-2xl text-sm uppercase tracking-[0.3em] text-zinc-500">
            Chromatic duality: high-contrast editorial stories in monochrome paired
            with precision-focused technical garment close-ups.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl border border-white/70 bg-[#111111] p-8 text-white shadow-[0_26px_40px_rgba(0,0,0,0.28)]">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.08)_0%,transparent_55%,rgba(0,0,0,0.45)_100%)]" />
            <div className="relative flex h-full flex-col justify-between gap-6">
              <p className="font-serif text-3xl tracking-[0.28em] uppercase">
                Black & White Editorial
              </p>
              <p className="text-xs uppercase tracking-[0.26em] text-zinc-200">
                Architectural poses, sculptural lighting, cinematic negative space.
              </p>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-white/70 bg-[#ffffff] p-8 text-[#1F1F23] shadow-[0_26px_40px_rgba(57,57,63,0.12)]">
            <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(31,31,35,0.07)_0%,transparent_50%),radial-gradient(circle_at_top,rgba(215,198,163,0.15),transparent_60%)]" />
            <div className="relative flex h-full flex-col justify-between gap-6">
              <p className="font-sans text-3xl font-light tracking-[0.24em] uppercase">
                Technical Garment Close-ups
              </p>
              <p className="text-xs uppercase tracking-[0.26em] text-zinc-600">
                Macro detailing of seam engineering, pattern calibration, advanced
                textiles.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
