import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRightOutlined, EnvironmentOutlined } from "@ant-design/icons";
import { treatmentPath } from "../../treatmentRoutes";
import portraitImage from "../../assets/images/hero/portrait.jpg";
import clinicImage from "../../assets/images/hero/clinic.jpg";
import logoMark from "../../assets/images/hero/logo-mark.png";

const floatingWords = ["Beautiful", "Radiant", "Confident", "Timeless"];

const promises = [
  { title: "Doctor-led", text: "Care guided by specialists" },
  { title: "Personalized", text: "Skin and hair care plans" },
  { title: "Luxury", text: "Clinic experience" },
];

const journeySteps = [
  { number: "01", title: "Consultation First" },
  { number: "02", title: "Tailored Results" },
];

const ribbon = [
  { label: "Skin Treatments", id: "skin" },
  { label: "Hair Restoration", id: "hair" },
  { label: "Laser", id: "laser" },
  { label: "MediFacials", id: "medifacial" },
  { label: "Anti-Aging", id: "anti-aging" },
  { label: "Pigmentation", id: "pigmentation" },
  { label: "Acne & Scars", id: "acne-scars" },
  { label: "Body Contouring", id: "body-contouring" },
  { label: "Ayurveda", id: "ayurveda" },
];

const ease = [0.16, 1, 0.3, 1];
const serif = { fontFamily: '"Playfair Display", Georgia, serif' };

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, ease, delay },
});

const BADGE_TEXT = "ELARIA ESTHETIQUE • FEEL BEAUTIFUL • ";

const HeroSection = ({ onBookAppointment }) => {
  const [currentWord, setCurrentWord] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % floatingWords.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTreatments = () => {
    const section = document.getElementById("treatments-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="home" className="relative overflow-hidden bg-[#f6efe4]">
      {/* Background: warm glow, fine gold arcs and a faint watermark */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_28%,rgba(214,179,132,0.32),transparent_55%),radial-gradient(ellipse_at_10%_90%,rgba(255,255,255,0.9),transparent_50%)]" />
      <div className="pointer-events-none absolute -right-40 top-24 hidden h-[46rem] w-[46rem] rounded-full border border-[#b8925f]/20 lg:block" />
      <div className="pointer-events-none absolute -right-20 top-44 hidden h-[34rem] w-[34rem] rounded-full border border-[#b8925f]/15 lg:block" />
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 left-1/2 hidden -translate-x-1/2 select-none whitespace-nowrap text-[15rem] italic leading-none text-[#10233f]/[0.035] lg:block"
        style={serif}
      >
        Elaria
      </p>

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 pb-20 pt-40 lg:min-h-screen lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8 lg:pb-24 lg:pt-36">
        {/* Copy */}
        <div className="max-w-2xl">
          <motion.div {...reveal(0)} className="flex items-center gap-4">
            <span className="h-px w-10 bg-[#b8925f]" />
            <span className="text-[11px] uppercase tracking-[0.35em] text-[#9a7b52]">
              Doctor-led Aesthetic Clinic · Gurugram
            </span>
          </motion.div>

          <motion.h1
            {...reveal(0.1)}
            className="mt-8 text-[3.3rem] font-normal leading-[1.02] tracking-[-0.02em] text-[#10233f] sm:text-7xl xl:text-[5.8rem]"
            style={serif}
          >
            <span className="flex flex-wrap items-baseline gap-x-5">
              Feel{" "}
              {/* All words sit invisibly in one grid cell so the box fits the
                  longest; sizers use CSS content so search engines skip them. */}
              <span className="relative -my-[0.15em] inline-grid overflow-hidden py-[0.15em] pr-[0.12em] italic text-[#b8925f]">
                {floatingWords.map((word) => (
                  <span
                    key={word}
                    aria-hidden="true"
                    data-word={word}
                    className="invisible col-start-1 row-start-1 before:content-[attr(data-word)]"
                  />
                ))}
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={currentWord}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.8, ease }}
                    className="col-start-1 row-start-1 whitespace-nowrap"
                  >
                    {floatingWords[currentWord]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>{" "}
            <span className="block">Be Elaria.</span>
          </motion.h1>

          <motion.p
            {...reveal(0.25)}
            className="mt-8 max-w-xl text-base leading-8 text-slate-600 md:text-lg"
          >
            Discover Doctor-led Aesthetic skin and hair clinic in Sector 47, Gurugram
            within a calming clinic environment focused on refined results,
            comfort, and confidence.
          </motion.p>

          <motion.div {...reveal(0.35)} className="mt-10 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onBookAppointment}
              className="group inline-flex cursor-pointer items-center gap-4 rounded-full bg-[#10233f] py-2 pl-7 pr-2 text-sm font-medium tracking-[0.08em] text-white shadow-[0_20px_40px_rgba(16,35,63,0.22)] transition hover:bg-[#1a3457]"
            >
              Book Consultation
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d6b384] text-[#10233f] transition group-hover:rotate-[-45deg]">
                <ArrowRightOutlined />
              </span>
            </button>
            <button
              type="button"
              onClick={scrollToTreatments}
              className="group inline-flex cursor-pointer items-center gap-2 border-b border-[#10233f]/30 pb-1 text-sm font-medium tracking-[0.08em] text-[#10233f] transition hover:border-[#b8925f] hover:text-[#9a7b52]"
            >
              Explore Treatments
              <ArrowRightOutlined className="text-xs transition group-hover:translate-x-1" />
            </button>
          </motion.div>

          <motion.dl
            {...reveal(0.45)}
            className="mt-14 grid max-w-xl gap-5 border-t border-[#b8925f]/25 pt-7 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#b8925f]/25"
          >
            {promises.map((item, index) => (
              <div key={item.title} className={index === 0 ? "sm:pr-4" : "sm:px-4"}>
                <dt className="text-xl italic text-[#10233f] md:text-2xl" style={serif}>
                  {item.title}
                </dt>
                <dd className="mt-1 text-xs leading-5 text-slate-500 md:text-sm">{item.text}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Visual composition */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease, delay: 0.15 }}
          className="relative mx-auto w-full max-w-[34rem] pb-10 lg:mr-0"
        >
          {/* Main arch */}
          <div className="relative ml-auto w-[80%]">
            <div className="absolute -right-4 -top-4 h-full w-full rounded-t-full rounded-b-[30px] border border-[#b8925f]/50" />
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-full rounded-b-[30px] shadow-[0_40px_80px_rgba(16,35,63,0.22)]">
              <img
                src={portraitImage}
                alt="Skin treatment at Elaria Esthetique, Gurugram"
                className="h-full w-full scale-105 object-cover"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#10233f]/45 via-transparent to-transparent" />
            </div>
          </div>

          {/* Clinic arch */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.55 }}
            className="absolute bottom-0 left-0 w-[42%]"
          >
            <div className="aspect-[3/4] overflow-hidden rounded-t-full rounded-b-[24px] border-[6px] border-[#f6efe4] shadow-[0_30px_60px_rgba(16,35,63,0.25)]">
              <img
                src={clinicImage}
                alt="Elaria Esthetique clinic lounge in Sector 47, Gurugram"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Rotating seal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease, delay: 0.7 }}
            className="absolute left-[4%] top-[6%] h-28 w-28 md:h-32 md:w-32"
          >
            <div className="absolute inset-0 rounded-full bg-[#f6efe4]/90 shadow-[0_16px_40px_rgba(16,35,63,0.14)] backdrop-blur" />
            <svg
              viewBox="0 0 120 120"
              className="absolute inset-0 h-full w-full animate-[spin_26s_linear_infinite] motion-reduce:animate-none"
              aria-hidden="true"
            >
              <defs>
                <path id="elaria-seal" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
              </defs>
              <text className="fill-[#9a7b52]" style={{ fontSize: 8.6, letterSpacing: 1.4 }}>
                {/* textLength makes the phrase wrap the circle exactly once. */}
                <textPath href="#elaria-seal" textLength="287" lengthAdjust="spacing">
                  {BADGE_TEXT}
                </textPath>
              </text>
            </svg>
            <img
              src={logoMark}
              alt=""
              className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 object-contain md:h-14 md:w-14"
            />
          </motion.div>

          {/* Signature care journey */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.85 }}
            className="absolute -right-2 bottom-16 hidden w-56 rounded-[22px] sm:block border border-white/70 bg-white/80 p-5 shadow-[0_24px_50px_rgba(16,35,63,0.16)] backdrop-blur-xl md:w-60 xl:-right-8"
          >
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#9a7b52]">
              Signature Care Journey
            </p>
            <p className="mt-2 text-lg leading-snug text-[#10233f]" style={serif}>
              Personalized Aesthetic Planning
            </p>
            <ul className="mt-4 space-y-2 border-t border-[#b8925f]/20 pt-4">
              {journeySteps.map((step) => (
                <li key={step.number} className="flex items-center gap-3 text-sm text-slate-600">
                  <span className="text-xs font-medium text-[#b8925f]">{step.number}</span>
                  {step.title}
                </li>
              ))}
            </ul>
            <p className="mt-4 flex items-center gap-2 text-xs text-slate-500">
              <EnvironmentOutlined className="text-[#b8925f]" />
              Sector 47, Gurugram
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Treatment ribbon */}
      <div className="relative overflow-hidden border-y border-[#d6b384]/30 bg-[#10233f] py-5">
        <div className="elaria-marquee flex w-max">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1 ? "true" : undefined}
              className="flex shrink-0 items-center"
            >
              {ribbon.map((item) => (
                <li key={item.id} className="flex items-center">
                  <Link
                    to={treatmentPath(item.id)}
                    tabIndex={copy === 1 ? -1 : undefined}
                    className="px-8 text-xl italic text-white/85 transition hover:text-[#d6b384] md:text-2xl"
                    style={serif}
                  >
                    {item.label}
                  </Link>
                  <span className="text-xs text-[#d6b384]">✦</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
