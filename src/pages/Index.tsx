import { type SyntheticEvent } from "react";
import { FloatingHearts } from "@/components/FloatingHearts";
import { Reveal } from "@/components/Reveal";
import { letterParagraphs, memoryGallery } from "@/content/siteContent";
import dreamyBg from "@/assets/dreamy-bg.jpg";
import paperBg from "@/assets/paper.jpg";

const Heart = ({ className = "", style }: { className?: string; style?: React.CSSProperties }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} style={style} aria-hidden="true">
    <path d="M12 21s-7.5-4.6-10-9.3C.4 8.2 2.4 4 6.2 4c2 0 3.6 1 4.8 2.6C12.2 5 13.8 4 15.8 4 19.6 4 21.6 8.2 20 11.7 19.5 16.4 12 21 12 21z" />
  </svg>
);

const Index = () => {
  const handleMemoryFallback = (
    event: SyntheticEvent<HTMLImageElement>,
    fallbackSrc: string
  ) => {
    const image = event.currentTarget;
    image.onerror = null;
    image.src = fallbackSrc;
  };

  const scrollToWarning = () => {
    window.setTimeout(() => {
      document.getElementById("warning")?.scrollIntoView({ behavior: "smooth" });
    }, 200);
  };

  return (
    <main className="relative min-h-screen overflow-hidden" aria-label="Birthday letter">
      <FloatingHearts />

      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-20 text-center">
        <div
          className="absolute inset-0 -z-10 opacity-50"
          style={{
            backgroundImage: `url(${dreamyBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "blur(2px)",
          }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-dream opacity-80" />
        <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[480px] w-[480px] rounded-full bg-gradient-candle animate-glow-breathe -z-10" />

        <div className="animate-slow-fade max-w-3xl">
          <p className="mb-4 animate-gentle-float font-handwritten text-2xl tracking-wide text-rose-deep md:text-3xl" style={{ color: "hsl(var(--rose-deep))" }}>
            ✦ a little something for you, my love ✦
          </p>
          <h1 className="mb-6 font-serif-elegant text-5xl font-medium leading-[1.05] tracking-tight md:text-7xl lg:text-8xl">
            <span className="text-shimmer italic">Happy Birthday,</span>
            <br />
            <span
              className="font-script drop-shadow-[0_6px_30px_hsl(345_90%_60%/0.7)]"
              style={{
                background: "var(--gradient-rose)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              My Gubbi
            </span>{" "}
            <span className="inline-block animate-heart-beat">🧡</span>
          </h1>
          <p className="mx-auto mb-12 max-w-xl font-serif-soft text-xl italic leading-relaxed text-foreground/75 md:text-2xl">
            This is just for you… <br className="md:hidden" />
            <span style={{ color: "hsl(var(--rose-deep))" }}>open with a smile</span> 😊
          </p>

          <button
            type="button"
            onClick={scrollToWarning}
            className="group relative inline-flex items-center gap-3 rounded-full px-8 py-4 font-handwritten text-xl md:text-2xl text-white shadow-rose transition-all duration-500 hover:scale-105 animate-glow-breathe bg-gradient-rose"
          >
            <Heart className="h-6 w-6 text-white/95 drop-shadow-md animate-heart-beat" />
            <span className="drop-shadow-[0_2px_6px_hsl(340_80%_30%/0.4)]">
              Click if you promise not to cry 😌
            </span>
            <Heart className="h-6 w-6 text-white/95 drop-shadow-md animate-heart-beat" />
          </button>

          <p className="font-script text-lg mt-6 italic" style={{ color: "hsl(var(--rose-deep) / 0.7)" }}>
            ~ press gently, with love ~
          </p>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2" style={{ color: "hsl(var(--rose-deep) / 0.6)" }}>
          <div className="flex flex-col items-center gap-2 animate-gentle-float">
            <span className="font-handwritten text-lg">scroll gently</span>
            <span className="text-2xl">♡</span>
          </div>
        </div>
      </section>

      <section id="warning" className="relative z-10 scroll-mt-12 px-6 py-24 md:py-32">
        <Reveal className="mx-auto max-w-2xl">
          <div className="relative rounded-[2.5rem] glass-rose shadow-petal p-10 md:p-14 text-center overflow-hidden animate-glow-breathe">
            <div className="absolute -top-10 -right-10 h-48 w-48 rounded-full bg-accent-glow/50 blur-3xl" />
            <div className="absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-primary-glow/50 blur-3xl" />
            <div className="absolute top-4 left-4 text-3xl opacity-60 animate-gentle-float">🌹</div>
            <div className="absolute bottom-4 right-4 text-3xl opacity-60 animate-gentle-float" style={{ animationDelay: "1s" }}>🌹</div>

            <div className="relative">
              <div className="text-6xl md:text-7xl mb-4 animate-heart-beat">⚠️</div>
              <h2 className="font-serif-elegant italic text-3xl md:text-5xl font-medium mb-6 text-shimmer">
                A Tiny Warning
              </h2>
              <p className="font-handwritten text-3xl md:text-4xl leading-relaxed" style={{ color: "hsl(var(--rose-deep))" }}>
                You are not allowed to cry…
                <br />
                <span className="text-gradient-rose font-semibold">it's an order</span> 😤
              </p>
              <div className="mt-8 flex justify-center gap-3 text-rose">
                <Heart className="h-5 w-5 animate-heart-beat" />
                <Heart className="h-7 w-7 animate-heart-beat" style={{ animationDelay: "0.2s" }} />
                <Heart className="h-5 w-5 animate-heart-beat" style={{ animationDelay: "0.4s" }} />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="relative z-10 px-6 py-24 md:py-32">
        <Reveal className="mx-auto max-w-3xl">
          <div className="text-center mb-10">
            <p className="font-handwritten text-2xl mb-2" style={{ color: "hsl(var(--rose-deep) / 0.75)" }}>
              ~ a letter from my heart ~
            </p>
            <h2 className="font-serif-elegant italic text-4xl md:text-6xl font-medium text-shimmer">
              For You, Always
            </h2>
            <div className="mt-4 flex justify-center gap-2 text-rose">
              <span>♡</span><span>━━━━━</span><Heart className="h-4 w-4 animate-heart-beat" /><span>━━━━━</span><span>♡</span>
            </div>
          </div>

          <article
            className="relative rounded-[2rem] shadow-petal p-8 md:p-14 lg:p-16 overflow-hidden"
            style={{
              backgroundImage: `url(${paperBg})`,
              backgroundSize: "cover",
              backgroundColor: "hsl(var(--cream))",
            }}
          >
            <div className="absolute inset-0 bg-gradient-letter opacity-85" />
            <div className="absolute inset-0 ring-1 ring-rose/20 rounded-[2rem] pointer-events-none" />
            <div className="absolute top-6 right-6 text-3xl animate-gentle-float opacity-70">🌸</div>
            <div className="absolute bottom-6 left-6 text-3xl animate-gentle-float opacity-70" style={{ animationDelay: "1.5s" }}>🌹</div>
            <div className="absolute top-6 left-6 text-2xl opacity-50">🧡</div>
            <div className="absolute bottom-6 right-6 text-2xl opacity-50">💌</div>

            <div className="relative font-serif-soft text-lg md:text-xl leading-[2] space-y-6" style={{ color: "hsl(340 50% 25%)" }}>
              <Reveal delay={150}>
                <p className="font-script text-5xl md:text-6xl mb-2 text-gradient-rose drop-shadow-[0_2px_10px_hsl(345_90%_70%/0.4)]">
                  Nan pillu 🧡
                </p>
              </Reveal>

              {letterParagraphs.map((para, i) => (
                <Reveal key={i} delay={i * 80}>
                  <p className="whitespace-pre-line italic">{para}</p>
                </Reveal>
              ))}

              <Reveal delay={200} className="pt-8 mt-4 border-t border-rose/40">
                <p className="font-handwritten text-4xl md:text-5xl text-shimmer text-center leading-snug font-bold">
                  I LOVE YOU MORE THAN YOU 🧡
                </p>
                <p className="font-script text-xl md:text-2xl text-center mt-4 italic" style={{ color: "hsl(var(--rose-deep) / 0.8)" }}>
                  (Deep down… you know that 😚)
                </p>
                <p className="font-handwritten text-lg text-center mt-6 opacity-70" style={{ color: "hsl(var(--rose-deep))" }}>
                  — yours, always ♡
                </p>
              </Reveal>
            </div>
          </article>
        </Reveal>
      </section>

      <section className="relative z-10 px-6 py-24 md:py-32">
        <Reveal className="mx-auto max-w-5xl text-center">
          <p className="font-handwritten text-2xl mb-2" style={{ color: "hsl(var(--rose-deep) / 0.75)" }}>
            captured in time
          </p>
          <h2 className="font-serif-elegant italic text-4xl md:text-6xl font-medium mb-12 text-shimmer">
            Our Memories 📸
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {memoryGallery.map((memory, index) => (
              <Reveal key={memory.src} delay={index * 150}>
                <figure
                  className={`group glass-rose rounded-2xl p-3 shadow-petal transition-all duration-500 hover:rotate-0 hover:scale-105 hover:shadow-rose ${memory.rotate}`}
                >
                  <div className="overflow-hidden rounded-xl aspect-square">
                    <img
                      src={memory.src}
                      alt={memory.alt}
                      width={800}
                      height={800}
                      loading="lazy"
                      onError={(event) => handleMemoryFallback(event, memory.fallbackSrc)}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <figcaption className="font-script text-2xl pt-3 pb-1" style={{ color: "hsl(var(--rose-deep))" }}>
                    {memory.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <p className="font-serif-soft italic mt-10 text-lg" style={{ color: "hsl(var(--rose-deep) / 0.6)" }}>
            ( more memories waiting to be made… )
          </p>
        </Reveal>
      </section>

      <section className="relative z-10 px-6 py-32 md:py-40 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-sunset opacity-50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-gradient-candle animate-glow-breathe" />
        <Reveal className="relative max-w-3xl mx-auto">
          <div className="text-7xl md:text-8xl mb-6 animate-heart-beat drop-shadow-[0_8px_30px_hsl(345_90%_60%/0.6)]">💖</div>
          <h2 className="font-serif-elegant italic text-5xl md:text-7xl font-medium leading-tight mb-6">
            <span className="text-shimmer">Once again…</span>
            <br />
            <span
              className="font-script drop-shadow-[0_6px_30px_hsl(345_90%_60%/0.7)]"
              style={{
                background: "var(--gradient-rose)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Happy Birthday
            </span>{" "}
            💖
          </h2>
          <p className="font-script text-4xl md:text-5xl mt-8" style={{ color: "hsl(var(--rose-deep))" }}>
            Forever yours ❤️
          </p>

          <div className="mt-12 flex justify-center gap-2 text-rose">
            {[0, 1, 2, 3, 4].map((i) => (
              <Heart
                key={i}
                className="h-6 w-6 animate-heart-beat drop-shadow-[0_2px_8px_hsl(345_90%_60%/0.5)]"
                style={{ animationDelay: `${i * 0.18}s` }}
              />
            ))}
          </div>

          <div className="mt-16 flex items-center justify-center gap-3 font-script text-xl italic" style={{ color: "hsl(var(--rose-deep) / 0.7)" }}>
            <span>🌹</span>
            <span>made with all my love · just for my gubbi</span>
            <span>🌹</span>
          </div>
        </Reveal>
      </section>
    </main>
  );
};

export default Index;
