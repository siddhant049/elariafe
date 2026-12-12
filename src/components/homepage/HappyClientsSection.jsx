import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeftOutlined, ArrowRightOutlined } from "@ant-design/icons";
import happyClientOne from "../../assets/videos/Happy clients/Happyclients1.mp4";

const videos = [
  {
    videoSrc: happyClientOne,
    title: "Real client moments",
    description: "Visible confidence and happy post-treatment reactions.",
  },
  {
    embedUrl:
      "https://www.youtube-nocookie.com/embed/BN5ZYRzZxyM?autoplay=1&mute=1&loop=1&playlist=BN5ZYRzZxyM&playsinline=1&controls=0&modestbranding=1&rel=0&fs=0&disablekb=1&iv_load_policy=3",
    title: "Trusted client experiences",
    description: "A closer look at real results and genuine satisfaction.",
  },
  {
    embedUrl:
      "https://www.youtube-nocookie.com/embed/LTf-_XhQvMM?autoplay=1&mute=1&loop=1&playlist=LTf-_XhQvMM&playsinline=1&controls=0&modestbranding=1&rel=0&fs=0&disablekb=1&iv_load_policy=3",
    title: "Happy client highlights",
    description: "More real smiles, candid reactions, and moments of confidence.",
  },
  {
    embedUrl:
      "https://www.youtube-nocookie.com/embed/7otbXQI7UDs?autoplay=1&mute=1&loop=1&playlist=7otbXQI7UDs&playsinline=1&controls=0&modestbranding=1&rel=0&fs=0&disablekb=1&iv_load_policy=3",
    title: "Client reactions",
    description: "Another happy client moment captured during the Elaria experience.",
  },
];

// Every BF<n>.png in the beforeAfter folder, ordered by number (BF1, BF2 … BF35).
// Excluded from the section: BF32.
const beforeAfterImages = import.meta.glob(
  [
    "../../assets/images/beforeAfter/BF*.png",
    "!../../assets/images/beforeAfter/BF32.png",
  ],
  { eager: true, import: "default" },
);
const beforeAfterCases = Object.entries(beforeAfterImages)
  .map(([path, image]) => ({ n: Number(path.match(/BF(\d+)\.png$/)[1]), image }))
  .sort((a, b) => a.n - b.n)
  .map(({ image }, index) => ({ title: `Before and after case ${index + 1}`, image }));

const BEFORE_AFTER_AUTO_MS = 3800;
const serif = { fontFamily: '"Playfair Display", Georgia, serif' };

const HappyClientsSection = () => {
  const trackRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  // Scroll the track by one card (or back to the start at the end).
  const scrollByCard = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("[data-card]");
    const step = card ? card.offsetWidth + 24 : track.clientWidth;
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (direction > 0 && track.scrollLeft >= maxScroll - 4) {
      track.scrollTo({ left: 0, behavior: "smooth" });
    } else if (direction < 0 && track.scrollLeft <= 4) {
      track.scrollTo({ left: maxScroll, behavior: "smooth" });
    } else {
      track.scrollBy({ left: direction * step, behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => scrollByCard(1), BEFORE_AFTER_AUTO_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    setProgress(maxScroll > 0 ? track.scrollLeft / maxScroll : 0);
  };

  return (
    <section className="relative overflow-hidden bg-[#10233f] px-6 py-24">
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "110px 110px",
        }}
      />
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mx-auto mb-10 max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-5 py-2 text-[11px] uppercase tracking-[0.32em] text-[#d6b384]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d6b384]" />
            Happy Clients
          </div>
          <h2 className="mt-5 text-3xl font-light tracking-[-0.03em] text-white md:text-4xl">
            Happy client stories and moments of confidence.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/75 md:text-lg">
            A quick look at genuine moments, visible joy, and the confidence
            our treatments are designed to bring out.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-[96rem] gap-8 md:grid-cols-2 xl:grid-cols-4 xl:justify-center xl:gap-8">
          {videos.map((video, index) => (
            <motion.div
              key={video.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="w-full max-w-[430px] justify-self-center overflow-hidden rounded-[30px] border border-[#e7dccd] bg-white p-3 shadow-[0_18px_44px_rgba(17,24,39,0.08)]"
            >
              <div className="relative overflow-hidden rounded-[22px] bg-[#0f2037]">
                {video.videoSrc ? (
                  <video
                    src={video.videoSrc}
                    className="aspect-[10/12] w-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                  />
                ) : (
                  <iframe
                    src={video.embedUrl}
                    title={video.title}
                    className="pointer-events-none absolute left-1/2 top-1/2 h-[142%] w-[470%] -translate-x-1/2 -translate-y-1/2 border-0"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                )}
                {!video.videoSrc ? (
                  <div className="aspect-[10/12] w-full" />
                ) : null}
              </div>

              <div className="px-3 pb-3 pt-5">
                <p className="text-[11px] uppercase tracking-[0.3em] text-[#9a7b52]">
                  Client Story
                </p>
                <h3 className="mt-3 text-2xl font-medium text-slate-900">
                  {video.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {video.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Before & after gallery */}
        <div
          className="mt-28"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-8 md:flex-row md:items-end"
          >
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-5 py-2 text-[11px] uppercase tracking-[0.32em] text-[#d6b384]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#d6b384]" />
                Before & Afters transformations
              </div>
              <h3
                className="mt-6 text-4xl leading-[1.1] text-white md:text-5xl"
                style={serif}
              >
                Real results,{" "}
                <span className="italic text-[#d6b384]">visibly refined.</span>
              </h3>
              <p className="mt-5 max-w-xl text-base leading-7 text-white/70">
                A curated look at real treatment progress and visible refinement
                captured through original client before and after results.
              </p>
            </div>

            <div className="flex shrink-0 gap-3">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition hover:border-[#d6b384] hover:bg-[#d6b384] hover:text-[#10233f]"
                aria-label="Show previous before and after photos"
              >
                <ArrowLeftOutlined />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition hover:border-[#d6b384] hover:bg-[#d6b384] hover:text-[#10233f]"
                aria-label="Show next before and after photos"
              >
                <ArrowRightOutlined />
              </button>
            </div>
          </motion.div>

          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            className="-mx-6 mt-12 flex snap-x snap-mandatory scroll-px-6 gap-6 overflow-x-auto scroll-smooth px-6 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {beforeAfterCases.map((item, index) => (
              <motion.figure
                key={item.title}
                data-card
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: Math.min(index, 3) * 0.08 }}
                className="group w-[82%] shrink-0 snap-start sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)] xl:w-[calc((100%-72px)/4)]"
              >
                <div className="overflow-hidden rounded-[28px] bg-white p-2.5 shadow-[0_30px_70px_rgba(0,0,0,0.3)] transition duration-500 group-hover:-translate-y-1.5">
                  <div className="overflow-hidden rounded-[20px]">
                    <img
                      src={item.image}
                      alt={`${item.title} at Elaria Esthetique, Gurugram`}
                      loading="lazy"
                      className="aspect-[4/5] w-full bg-white object-contain transition duration-700 group-hover:scale-[1.02]"
                    />
                  </div>
                </div>
                <figcaption className="mt-4 flex items-center gap-3 px-2 text-xs uppercase tracking-[0.25em] text-white/45">
                  <span className="text-[#d6b384]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="h-px w-8 bg-white/20" />
                  Real client result
                </figcaption>
              </motion.figure>
            ))}

            {/* Closing card */}
            <div
              data-card
              className="w-[82%] shrink-0 snap-start sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)] xl:w-[calc((100%-72px)/4)]"
            >
              <a
                href="#get-in-touch"
                className="group flex h-full flex-col justify-between gap-6 rounded-[28px] border border-dashed border-[#d6b384]/50 bg-[#d6b384]/[0.06] p-7 sm:aspect-square sm:h-auto sm:p-8 transition hover:bg-[#d6b384]/[0.12]"
              >
                <span className="text-[11px] uppercase tracking-[0.32em] !text-[#d6b384]">
                  Your story next
                </span>
                <span>
                  <span
                    className="block text-3xl leading-tight !text-white md:text-4xl xl:text-[1.9rem]"
                    style={serif}
                  >
                    Your transformation{" "}
                    <span className="italic text-[#d6b384]">could be next.</span>
                  </span>
                  <span className="mt-4 block text-sm leading-6 !text-white/65">
                    Start with a consultation at our Sector 47, Gurugram clinic.
                  </span>
                </span>
                <span className="inline-flex w-max items-center gap-3 rounded-full bg-[#d6b384] px-6 py-3 text-sm font-semibold !text-[#10233f] transition group-hover:bg-[#e2c194]">
                  Book Consultation
                  <ArrowRightOutlined className="transition group-hover:translate-x-1" />
                </span>
              </a>
            </div>
          </div>

          {/* Scroll progress */}
          <div className="mt-8 h-px w-full bg-white/10">
            <div
              className="h-px bg-[#d6b384] transition-[width] duration-300"
              style={{ width: `${Math.max(progress, 0.08) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HappyClientsSection;
