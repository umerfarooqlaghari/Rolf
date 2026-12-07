import GenrePicker from "./components/GenrePicker";
import ParticleHero from "./components/ParticleHero";
import { BookingForm, NotifyForm } from "./components/Forms";
import { CountUp, Reveal, Rise } from "./components/motion";
import SiteNav from "./components/SiteNav";
import { archive, contact, featuredVideo, genres, production, venues, videos } from "./content";

const wrap = "mx-auto w-full max-w-[1320px] px-5 sm:px-8";
const h2 = "display text-[clamp(34px,4vw,56px)] leading-[1.04]";

function Play({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5l12 7-12 7z" />
    </svg>
  );
}

const marqueeWords = [...genres.map((g) => g.name), "Top 40"];

export default function Home() {
  return (
    <main className="overflow-x-clip bg-ink text-paper">
      <SiteNav />

      {/* HERO */}
      <ParticleHero word="As One" density={2}>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 px-5 pb-10 sm:px-8 md:pb-16">
          <div className="mx-auto flex max-w-[1320px] flex-wrap items-end justify-between gap-8">
            <div className="max-w-[720px]">
              <Rise>
                <p className="eyebrow mb-4 text-[11px] text-coral sm:text-[13px]">Keys · Vocals · Fontana, CA</p>
              </Rise>
              <Rise delay={0.15}>
                <h1 className="display text-[clamp(40px,5.6vw,80px)] leading-none tracking-[-0.035em]">
                  A full band.
                  <br />
                  <em className="accent text-coral">As one.</em>
                </h1>
              </Rise>
              <Rise delay={0.3}>
                <p className="mt-5 max-w-[520px] text-base leading-relaxed text-mist md:mt-6 md:text-lg">
                  Keyboard virtuoso and soul vocalist. Seven genres, one voice and his own concert PA — for wineries, restaurants, hotels, casinos
                  and corporate stages.
                </p>
              </Rise>
              <Rise delay={0.45} className="pointer-events-auto mt-7 flex flex-wrap gap-3 md:mt-8">
                <a
                  href="#book"
                  className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-coral px-6 text-[15px] font-bold text-ink transition-colors hover:bg-coral-soft md:min-h-14 md:px-[30px]"
                >
                  Check availability
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
                <a
                  href="#watch"
                  className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-paper/30 px-6 text-[15px] font-semibold text-paper transition-colors hover:border-paper md:min-h-14 md:px-[30px]"
                >
                  <Play /> Watch
                </a>
              </Rise>
            </div>
            <p className="hidden animate-hint pb-2 text-[11px] uppercase tracking-[0.24em] text-faint motion-reduce:animate-none md:block">
              Move to scatter · click to burst
            </p>
          </div>
        </div>
      </ParticleHero>

      {/* STATS */}
      <div className="border-t border-violet/20">
        <div className="mx-auto grid max-w-[1320px] grid-cols-2 md:grid-cols-4">
          {[
            { value: <CountUp to={20} />, label: "Countries played" },
            { value: <CountUp to={7} />, label: "Genres, one set" },
            { value: <><CountUp to={45} /><span className="text-base md:text-xl">min</span></>, label: "Polished sets" },
            { value: "0", label: "Gear to rent" },
          ].map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.08}
              className={`px-5 py-7 sm:px-8 md:py-9 ${i % 2 === 0 ? "border-r" : "md:border-r"} ${i < 2 ? "border-b md:border-b-0" : ""} border-violet/20 last:border-r-0`}
            >
              <div className="display text-[34px] leading-none md:text-[44px]">{s.value}</div>
              <div className="mt-2 text-[11px] uppercase tracking-[0.14em] text-dim md:text-xs">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* MARQUEE */}
      <div aria-hidden="true" className="overflow-hidden border-y border-coral/20 bg-ink-2 py-4 md:py-[22px]">
        <div className="flex w-max animate-marquee gap-8 whitespace-nowrap font-serif text-[22px] md:gap-12 md:text-[30px] italic text-[#5e5f74] motion-reduce:animate-none">
          {[0, 1].flatMap((n) =>
            marqueeWords.flatMap((w) => [
              <span key={`${n}-${w}`}>{w}</span>,
              <span key={`${n}-${w}-sep`} className="not-italic text-violet">
                /
              </span>,
            ]),
          )}
        </div>
      </div>

      {/* SOUND */}
      <section id="sound" className={`${wrap} scroll-mt-24 py-20 md:pb-[110px] md:pt-[130px]`}>
        <GenrePicker
          intro={
            <Reveal>
              <p className="eyebrow mb-4 text-coral">01 — The living jukebox</p>
              <h2 className={h2}>
                Pick a mood.
                <br />
                He already knows it.
              </h2>
              <p className="mb-9 mt-6 max-w-[460px] text-base leading-[1.7] md:text-[17px] text-mist">
                Most acts play one lane. This one reads the room and moves between seven — with the soul and dynamic range a straight-ahead cover
                band can’t reach.
              </p>
            </Reveal>
          }
        />
      </section>

      {/* VENUES */}
      <section id="venues" className="scroll-mt-16 bg-venue text-[#0d0d14]">
        <div className={`${wrap} py-20 md:py-[120px]`}>
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-16 md:gap-8">
            <div className="min-w-0 flex-[1_1_520px]">
              <p className="eyebrow mb-4 text-coral-deep">02 — Where he plays</p>
              <h2 className={h2}>
                Built for rooms with
                <br />
                <em className="accent">a reputation to keep.</em>
              </h2>
            </div>
            <p className="flex-[0_1_400px] text-base leading-[1.7] md:text-[17px] text-slate">
              Venues that already hire live music, have a sophisticated crowd and want a performer who arrives, delivers and leaves the stage spotless.
            </p>
          </Reveal>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-x-[18px] gap-y-2 md:gap-y-[18px]">
            {venues.map((v, i) => (
              <Reveal key={v.name} delay={(i % 4) * 0.08} className="flex flex-col gap-3 border-t-2 border-[#0d0d14] px-1 pb-[30px] pt-[26px]">
                <div className="flex items-baseline justify-between">
                  <span className="accent text-xl text-coral-deep">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#5d5e6b]">{v.sets}</span>
                </div>
                <h3 className="display text-[22px] leading-[1.15] md:text-[26px]">{v.name}</h3>
                <p className="text-base leading-relaxed text-slate">{v.line}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WATCH */}
      <section id="watch" className={`${wrap} scroll-mt-16 py-20 md:pb-[110px] md:pt-[130px]`}>
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14 md:gap-8">
          <div className="min-w-0 flex-[1_1_520px]">
            <p className="eyebrow mb-4 text-coral">03 — Proof, on stage</p>
            <h2 className={h2}>
              From Tokyo’s clubs
              <br />
              to <em className="accent text-coral">Inland Empire</em> stages.
            </h2>
          </div>
          <p className="flex-[0_1_380px] text-base leading-[1.7] md:text-[17px] text-mist">Real performances, real rooms. Tap any card to watch on YouTube.</p>
        </Reveal>

        <Reveal>
          <a
            href={featuredVideo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative mb-[18px] flex min-h-[260px] flex-wrap items-end justify-between gap-6 overflow-hidden rounded-[22px] border border-coral/30 bg-panel p-6 md:min-h-[360px] md:rounded-[28px] text-paper transition duration-500 hover:-translate-y-1.5 hover:border-coral hover:bg-raised sm:p-11"
          >
            <span aria-hidden="true" className="display absolute right-4 top-2.5 text-[110px] md:right-10 md:text-[200px] leading-none text-coral/[0.07]">
              東京
            </span>
            <span className="flex flex-col gap-2.5">
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-coral">Featured · {featuredVideo.place}</span>
              <span className="accent text-[clamp(44px,6vw,84px)] leading-none">{featuredVideo.title}</span>
            </span>
            <span className="flex size-16 items-center md:size-[88px] justify-center rounded-full bg-coral text-ink transition-transform duration-500 group-hover:scale-110">
              <Play size={28} />
              <span className="sr-only">Play video</span>
            </span>
          </a>
        </Reveal>

        <p className="mb-3 text-[11px] uppercase tracking-[0.2em] text-faint md:hidden">Swipe for more →</p>
        <div className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-[repeat(auto-fit,minmax(260px,1fr))] md:gap-[18px] md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden">
          {videos.map((v, i) => (
            <Reveal key={v.url} delay={(i % 4) * 0.07} className="w-[76%] shrink-0 snap-start md:w-auto">
              <a
                href={v.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full min-h-[170px] flex-col justify-between gap-8 rounded-[20px] border border-paper/10 bg-panel-2 p-6 text-paper transition duration-500 hover:-translate-y-1.5 hover:border-coral hover:bg-raised md:min-h-[230px] md:p-7"
              >
                <span className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-dim">{v.place}</span>
                  <span className="flex size-11 items-center justify-center rounded-full border border-coral text-coral transition-colors group-hover:bg-coral group-hover:text-ink">
                    <Play />
                  </span>
                </span>
                <span className="display text-[22px] leading-[1.15] md:text-[26px]">{v.title}</span>
              </a>
            </Reveal>
          ))}
        </div>
        <p className="mt-7 text-sm text-dim">
          More from the archive:{" "}
          {archive.map((a, i) => (
            <span key={a.url}>
              {i > 0 && " · "}
              <a href={a.url} target="_blank" rel="noopener noreferrer" className="text-coral hover:text-coral-soft">
                {a.title}
              </a>
            </span>
          ))}
        </p>
      </section>

      {/* STORY + PRODUCTION */}
      <section id="story" className="scroll-mt-16 border-t border-coral/20 bg-ink-2">
        <div className={`${wrap} flex flex-wrap gap-12 py-20 md:gap-[72px] md:py-[120px]`}>
          <Reveal className="min-w-0 min-w-0 flex-[1_1_520px]">
            <p className="eyebrow mb-4 text-coral">04 — The story</p>
            <h2 className="display text-[clamp(34px,4vw,52px)] leading-[1.08]">
              Twenty countries taught him how to <em className="accent text-coral">read a room.</em>
            </h2>
            <p className="mt-7 text-base leading-[1.75] text-mist md:text-lg">
              He has toured twenty countries as a working musician — flown in, hosted and paid to play, from Motown clubs in Nagoya to stages across
              Tokyo and Southern California. After years with full bands, he went solo for one reason: the music needed more soul and more dynamic
              range than a room full of players could give it.
            </p>
            <p className="mt-[18px] text-base leading-[1.75] text-mist md:text-lg">
              Today he brings the whole band in two keyboards and one voice — and he is writing the originals that audiences keep asking for.
            </p>
          </Reveal>
          <div className="flex min-w-0 flex-[1_1_440px] flex-col">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-dim">Self-contained production</p>
            {production.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08} className="flex items-start gap-5 border-b border-paper/10 py-[22px] last:border-b-0">
                <span className="accent min-w-8 text-[22px] text-coral">{item.n}</span>
                <div>
                  <p className="text-[19px] font-semibold">{item.title}</p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-dim">{item.line}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ORIGINALS */}
      <section className={`${wrap} py-20 text-center md:py-[130px]`}>
        <Reveal>
          <p className="eyebrow mb-[22px] text-coral">05 — What’s next</p>
          <p className="accent mx-auto max-w-[980px] text-[clamp(34px,4.6vw,66px)] leading-[1.12]">“Do you have your own music?”</p>
          <p className="mx-auto mt-[26px] max-w-[600px] text-lg leading-[1.7] text-mist">
            The question after almost every set. The answer is yes — original records are on the way. Be first to hear them.
          </p>
          <NotifyForm />
        </Reveal>
      </section>

      {/* BOOK */}
      <section id="book" className="scroll-mt-16 bg-coral text-[#141117]">
        <div className={`${wrap} flex flex-wrap gap-10 py-20 md:gap-16 md:py-[120px]`}>
          <Reveal className="min-w-0 flex-[1_1_400px]">
            <p className="eyebrow mb-4 text-[#3a0d02]">06 — Booking</p>
            <h2 className="display text-[clamp(40px,4.8vw,66px)] leading-[1.02]">
              Hold the date.
              <br />
              <em className="accent">Fill the room.</em>
            </h2>
            <p className="mt-[26px] max-w-[420px] text-lg leading-[1.7] text-[#2a0a02]">
              Tell us about the event. You’ll get a reply with availability, set options and a quote for your night.
            </p>
            <div className="mt-10 flex flex-col gap-3.5 text-base font-semibold">
              <span>{contact.phone}</span>
              <span>{contact.email}</span>
              {contact.instagramUrl ? (
                <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  Instagram {contact.instagram}
                </a>
              ) : (
                <span>Instagram {contact.instagram}</span>
              )}
            </div>
          </Reveal>
          <BookingForm />
        </div>
      </section>

      {/* FOOTER */}
      <footer className={`${wrap} flex flex-col gap-3 pb-12 pt-12 text-sm text-dim md:flex-row md:items-center md:justify-between md:gap-6 md:pb-16 md:pt-14`}>
        <span>
          <span className="display text-xl text-paper">
            PLATINUM <em className="accent text-coral">Asone</em>
          </span>{" "}
          · {contact.city}
        </span>
        <span className="hidden lg:inline">{genres.map((g) => g.name).join(" · ")}</span>
        <span>© 2026 Platinum Asone</span>
      </footer>
    </main>
  );
}
