import MemoryForm from "@/components/MemoryForm";

const FLOATING_EMOJIS = ["🎓", "📚", "🎉", "🏫", "✨", "🌟", "🎈", "💫"];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-peach/40 blur-3xl" />
        <div className="absolute -right-16 top-1/4 h-64 w-64 rounded-full bg-sky/30 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-sunshine/25 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-56 w-56 rounded-full bg-lavender/30 blur-3xl" />

        {FLOATING_EMOJIS.map((emoji, index) => (
          <span
            key={emoji}
            className="absolute animate-float text-2xl opacity-40 sm:text-3xl"
            style={{
              top: `${10 + (index * 11) % 75}%`,
              left: `${5 + (index * 13) % 85}%`,
              animationDelay: `${index * 0.4}s`,
            }}
            aria-hidden
          >
            {emoji}
          </span>
        ))}
      </div>

      <div className="relative mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-16">
        {/* Header */}
        <header className="mb-10 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-ink/45">
            Stanes Reunion
          </p>
          <h1 className="font-display text-5xl font-bold leading-[1.1] text-ink sm:text-6xl md:text-7xl">
            Guess Whose{" "}
            <span className="bg-gradient-to-r from-coral via-sunshine to-sky bg-clip-text text-transparent">
              Story?
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-lg text-ink/75 sm:text-xl">
            Share a school memory, a post-school adventure, or anything in
            between — then let the batch guess who wrote it at reunion dinner!
          </p>
        </header>

        {/* How it works */}
        <section className="mb-8 grid gap-3 sm:grid-cols-3">
          {[
            { emoji: "✍️", title: "Write", desc: "Share a memory or trivia" },
            { emoji: "🤫", title: "Stay anon", desc: "Names kept secret till dinner" },
            { emoji: "🎯", title: "Guess", desc: "Friends guess who wrote it" },
          ].map((step) => (
            <div
              key={step.title}
              className="rounded-2xl bg-white/60 p-4 text-center shadow-sm backdrop-blur-sm"
            >
              <div className="text-3xl">{step.emoji}</div>
              <h3 className="mt-1 font-display font-semibold text-ink">
                {step.title}
              </h3>
              <p className="text-sm text-ink/65">{step.desc}</p>
            </div>
          ))}
        </section>

        {/* Form card */}
        <section className="rounded-3xl border-2 border-white/80 bg-white/50 p-6 shadow-xl backdrop-blur-md sm:p-8">
          <MemoryForm />
        </section>

        <footer className="mt-10 text-center text-sm text-ink/50">
          Made with ❤️ for the Stanes reunion batch
        </footer>
      </div>
    </main>
  );
}
