import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

// Each answer is a list of content blocks so long answers stay readable.
// Block types: p, address, contact, categories, principles
const faqs = [
  {
    question: "Where is Elaria Esthetique located?",
    answer: [
      {
        type: "address",
        title: "Elaria Esthetique",
        lines: [
          "1st Floor, Malibu Shopping Arcade, Malibu Town",
          "Sector 47, Gurugram, Haryana – 122002, India",
        ],
      },
      {
        type: "p",
        text: "The clinic is situated in Sector 47, Gurugram, near Good Earth Mall, making it accessible to clients from Malibu Town, Sector 46, Sector 48, Sohna Road and other parts of Gurugram.",
      },
      {
        type: "contact",
        items: [
          { label: "Phone", value: "+91 92665 11393", href: "tel:+919266511393" },
          {
            label: "Email",
            value: "elariaesthetique@gmail.com",
            href: "mailto:elariaesthetique@gmail.com",
          },
          {
            label: "Website",
            value: "www.elariaesthetique.in",
            href: "https://www.elariaesthetique.in/",
          },
        ],
      },
    ],
  },
  {
    question: "What treatments does Elaria Esthetique offer?",
    answer: [
      {
        type: "p",
        text: "Elaria Esthetique offers a range of aesthetic, skin, hair, laser, body-contouring and wellness treatments. Its key treatment categories include:",
      },
      {
        type: "categories",
        groups: [
          {
            title: "Skin Treatments",
            items: [
              "Acne and acne management treatments",
              "Pigmentation treatments",
              "Skin rejuvenation",
              "Chemical peels",
              "Hydrating and medi-facials",
              "Skin texture and glow treatments",
              "Anti-ageing skin solutions",
            ],
          },
          {
            title: "Hair Treatments",
            items: [
              "Hair restoration treatments",
              "Hair nourishment and rejuvenation",
            ],
          },
          {
            title: "Laser Treatments",
            items: [
              "Laser hair reduction",
              "Selected laser-based aesthetic procedures",
            ],
          },
          {
            title: "Advanced Aesthetic Treatments",
            items: [
              "Botox treatments",
              "Dermal fillers",
              "Thread lift procedures",
              "Facial rejuvenation and aesthetic enhancement",
            ],
          },
          {
            title: "Body Contouring and Wellness",
            items: [
              "Non-surgical body-contouring solutions",
              "Weight-management and body wellness programmes",
              "Ayurveda-based therapies",
              "Relaxation and restorative wellness treatments",
            ],
          },
        ],
      },
      {
        type: "note",
        text: "Treatment suitability, availability and expected results are assessed individually during consultation.",
      },
    ],
  },
  {
    question: "Who provides or supervises the treatments at Elaria Esthetique?",
    answer: [
      {
        type: "p",
        text: "Elaria Esthetique follows a professional team-based approach to aesthetic and wellness care, with clinical assessment and treatment planning involving its associated medical professional.",
      },
      {
        type: "p",
        text: "The clinic also has trained team members who support treatment delivery, client coordination and post-treatment care.",
      },
      {
        type: "p",
        text: "At Elaria Esthetique, treatments are assigned according to the professional qualifications, training and scope of practice required for each procedure. Medical and injectable procedures are undertaken by appropriately qualified and authorised medical professionals.",
      },
    ],
  },
  {
    question: "What makes Elaria Esthetique's approach credible?",
    answer: [
      {
        type: "p",
        text: "Elaria Esthetique believes that aesthetic treatments should be guided by professional expertise, honest recommendations and individual suitability rather than unrealistic beauty promises. The clinic's approach is based on the following principles:",
      },
      {
        type: "principles",
        items: [
          {
            title: "Consultation-First Approach",
            text: "Every treatment journey begins with understanding the client's concerns, expectations, medical history and desired outcomes before suggesting an appropriate treatment.",
          },
          {
            title: "Qualified Professional Involvement",
            text: "Clinical assessment and treatment planning involve appropriately qualified professionals. Procedures are assigned according to the qualifications and scope of practice required.",
          },
          {
            title: "Personalised Treatment Plans",
            text: "Elaria does not believe in a one-treatment-fits-all approach. Treatment recommendations are customised according to individual skin and hair conditions, concerns and goals.",
          },
          {
            title: "No False Promises",
            text: "The clinic believes in transparent communication about expected results, treatment limitations, possible risks, recovery periods and the number of sessions that may be required.",
          },
          {
            title: "Hygiene and Safety",
            text: "Maintaining hygiene, appropriate infection-control practices, equipment standards and treatment protocols is an important part of the clinic's service philosophy.",
          },
          {
            title: "Informed Consent",
            text: "Clients are informed about the proposed procedure, expected outcomes, potential side effects and aftercare requirements before treatment.",
          },
          {
            title: "Standard Operating Procedures (SOPs)",
            text: "The clinic emphasises structured treatment protocols, trained personnel, consistent service standards and appropriate documentation.",
          },
          {
            title: "Result-Oriented Care and Follow-Up",
            text: "Elaria focuses on monitoring treatment progress, providing appropriate aftercare guidance and reviewing outcomes to support a consistent treatment experience.",
          },
        ],
      },
      {
        type: "note",
        text: "At Elaria Esthetique, the objective is not simply to provide an aesthetic service but to build a relationship based on trust, transparency, professional care and long-term client confidence.",
      },
    ],
  },
  {
    question: "Do you offer financing options?",
    answer: [
      {
        type: "p",
        text: "Yes, we offer flexible financing options and payment plans to make treatments accessible. We accept major credit cards, and our team can help you explore financing solutions that fit your budget.",
      },
    ],
  },
  {
    question: "What should I expect during my first consultation?",
    answer: [
      {
        type: "p",
        text: "Your first consultation includes a comprehensive assessment of your concerns, medical history review, and personalized treatment recommendations. We'll discuss your goals, answer questions, and create a customized treatment plan.",
      },
    ],
  },
];

const AnswerBlock = ({ block }) => {
  switch (block.type) {
    case "p":
      return <p className="text-[0.97rem] leading-7 text-slate-600">{block.text}</p>;

    case "note":
      return (
        <p className="rounded-2xl border-l-2 border-[#d6b384] bg-[#fbf6ef] px-5 py-4 text-[0.95rem] italic leading-7 text-[#10233f]/80">
          {block.text}
        </p>
      );

    case "address":
      return (
        <div className="flex items-start gap-4 rounded-2xl border border-[#eadfce] bg-[#fbf6ef] p-5">
          <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#10233f] text-[#d6b384]">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
          </span>
          <div>
            <p className="font-medium text-[#10233f]">{block.title}</p>
            {block.lines.map((line) => (
              <p key={line} className="text-[0.95rem] leading-7 text-slate-600">
                {line}
              </p>
            ))}
          </div>
        </div>
      );

    case "contact":
      return (
        <div className="grid gap-3 sm:grid-cols-[1fr_1.5fr_1fr]">
          {block.items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="rounded-2xl border border-[#eadfce] bg-white px-4 py-3 transition hover:border-[#d6b384] hover:shadow-[0_10px_30px_rgba(17,24,39,0.06)]"
            >
              <span className="block text-[10px] uppercase tracking-[0.26em] text-[#9a7b52]">
                {item.label}
              </span>
              <span className="mt-1 block break-words text-sm font-medium text-[#10233f]">
                {item.value}
              </span>
            </a>
          ))}
        </div>
      );

    case "categories":
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          {block.groups.map((group, i) => (
            <div
              key={group.title}
              className="rounded-2xl border border-[#eadfce] bg-white p-5"
            >
              <div className="mb-3 flex items-center gap-3">
                <span className="text-xs font-medium tracking-[0.2em] text-[#b8925f]">
                  {String.fromCharCode(65 + i)}
                </span>
                <h4 className="font-medium text-[#10233f]">{group.title}</h4>
              </div>
              <ul className="space-y-1.5">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-6 text-slate-600">
                    <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#d6b384]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );

    case "principles":
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          {block.items.map((item, i) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[#eadfce] bg-white p-5"
            >
              <div className="mb-2 flex items-center gap-3">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#10233f] text-xs text-[#d6b384]">
                  {i + 1}
                </span>
                <h4 className="font-medium leading-6 text-[#10233f]">{item.title}</h4>
              </div>
              <p className="text-sm leading-6 text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      );

    default:
      return null;
  }
};

const FAQsSection = () => {
  const [activeFaq, setActiveFaq] = useState(0);

  return (
    <section className="border-t border-[#eee2d4] bg-[#fcfaf7] px-6 py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.36fr_0.64fr] lg:gap-16">
        {/* Intro column */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="lg:sticky lg:top-32 lg:self-start"
        >
          <p className="text-[11px] uppercase tracking-[0.35em] text-[#9a7b52]">
            FAQs
          </p>
          <h2 className="mt-4 text-4xl font-light leading-tight tracking-[-0.03em] text-[#10233f] md:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-5 text-base leading-7 text-slate-600">
            Everything you need to know about Elaria Esthetique in Gurugram — our
            location, treatments, team and approach to care.
          </p>

          <div className="mt-8 rounded-[26px] bg-[#10233f] p-6 text-white shadow-[0_22px_50px_rgba(16,35,63,0.18)]">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#d6b384]">
              Still have questions?
            </p>
            <p className="mt-3 text-sm leading-6 text-white/75">
              Our clinic team is happy to help you choose the right treatment.
            </p>
            <a
              href="tel:+919266511393"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#d6b384] px-5 py-2.5 text-sm font-medium text-[#10233f] transition hover:bg-[#c9a26f]"
            >
              Call +91 92665 11393
            </a>
          </div>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeFaq === index;
            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className={`overflow-hidden rounded-[26px] border bg-white transition-shadow duration-300 ${
                  isOpen
                    ? "border-[#d6b384]/60 shadow-[0_22px_55px_rgba(17,24,39,0.08)]"
                    : "border-[#e9dfd2] shadow-[0_10px_30px_rgba(17,24,39,0.03)] hover:border-[#d6b384]/50"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveFaq(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center gap-5 px-6 py-5 text-left md:px-7 md:py-6"
                >
                  <span
                    className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm transition-colors ${
                      isOpen
                        ? "bg-[#10233f] text-[#d6b384]"
                        : "bg-[#f7f1ea] text-[#9a7b52]"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="flex-1 text-lg font-medium leading-7 text-[#10233f] md:text-xl">
                    {faq.question}
                  </h3>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e9dfd2] text-xl leading-none text-[#b8925f]"
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="space-y-5 border-t border-[#f0e7dc] px-6 pb-7 pt-6 md:px-7 md:pl-[5.5rem]">
                        {faq.answer.map((block, i) => (
                          <AnswerBlock key={i} block={block} />
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQsSection;
