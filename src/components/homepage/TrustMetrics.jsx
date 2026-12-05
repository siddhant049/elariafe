import React from "react";
import { motion } from "framer-motion";
import navroopPhoto from "../../assets/management/navroop.jpeg";
import akanshaPhoto from "../../assets/management/akansha.jpeg";
import kawalPhoto from "../../assets/management/kawal.jpeg";
import drsamixa from "../../assets/management/drsamixa.png";
import ourTeamPhoto from "../../assets/management/ourTeam.jpeg";

const experts = [
  {
    key: "Consultant_Doctor",
    initials: "CS",
    photo: drsamixa,
    name: "Dr. Samixa Batham",
    designation: "Consultant Aesthetic Physician",
    experience: "MBBS, Fellowship in Aesthetic Medicine, Advanced International Training in Facial Injectables and surgical Anatomy (South Korea) and master trainer in aesthetic medicine",
   
    note: "",

    accent: "Consultant Doctor",
  },
    {
    key: "doctor",
    initials: "DR",
    photo: navroopPhoto,
    name: "Dr. Navroop Kaur ",
    designation: "Aesthetic Doctor",
    experience: "BAMS & Post Graduate Diploma in Dermatology",
    note: "Doctor leads the treatment planning with a refined, patient-first approach to aesthetic care.",
    accent: "Clinical Assessment And Treatment",
  },
  {
    key: "cm",
    initials: "KB",
    name: "Kawaljit Bawa",
    photo: kawalPhoto,
    designation: "Center Head",
    experience: "20 Years of experience",
    note: "Center Manager supports clients with personalized cosmetology guidance focused on skin health, confidence, and everyday care.",
    accent: "Senior Cosmetologist",
  },
  {
    key: "cosmetologist",
    initials: "CS",
    photo: akanshaPhoto,
    name: "Akansha Srivastava Khanna",
    designation: "Manager",
    experience: "Client experience specialist",
   
    note: "Akansha crafts a refined, effortless, and personalized experience for every client at Elaria, making each visit feel truly special.",

    accent: "Cosmetologist",
  },
];

const TrustMetrics = () => {
  return (
    <section className="relative overflow-hidden bg-[#10233f] px-6 py-16 text-white lg:py-20">
      <div className="absolute left-[8%] top-16 h-52 w-52 rounded-full bg-[rgba(214,179,132,0.14)] blur-3xl" />
      <div className="absolute bottom-10 right-[6%] h-64 w-64 rounded-full bg-[rgba(255,255,255,0.05)] blur-3xl" />
      <div className="absolute inset-0 opacity-[0.06]" style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
        backgroundSize: "110px 110px",
      }} />

      <div className="relative mx-auto max-w-[1800px]">
        <div className="mx-auto mb-10 max-w-4xl text-center">
          <div className="flex justify-center">
            <p className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/6 px-5 py-2 text-[10px] uppercase tracking-[0.3em] text-[#d6b384] backdrop-blur-xl">
              <span className="h-2 w-2 rounded-full bg-[#d6b384]" />
              Meet Our Experts
            </p>
          </div>
          <h2 className="mt-4 text-3xl font-light tracking-[-0.04em] text-white md:text-4xl">
            The experts behind every calm, premium and result driven experience at Elaria in Gurugram
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/76">
            Meet the expert team behind your care - skilled professionals dedicated to delivering personalized, premium, and trustworthy aesthetic results.
          </p>
        </div>

        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {experts.map((expert, index) => (
            <motion.article
              key={expert.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              className={`group relative flex h-full flex-col overflow-hidden rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.10),rgba(255,255,255,0.04))] shadow-[0_24px_70px_rgba(0,0,0,0.18)] backdrop-blur-xl transition duration-300 hover:border-[#d6b384]/40 hover:shadow-[0_30px_80px_rgba(0,0,0,0.26)]`}
            >
              {/* Photo */}
              <div className="relative aspect-[4/5] overflow-hidden">
                {expert.photo ? (
                  <img
                    src={expert.photo}
                    alt={expert.name}
                    className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[rgba(8,18,30,0.62)] text-4xl font-medium tracking-[0.16em] text-[#d6b384]">
                    {expert.initials}
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#10233f] via-[#10233f]/60 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-[#10233f]/55 px-3 py-1.5 text-[9px] uppercase tracking-[0.24em] text-[#d6b384] backdrop-blur-md">
                  {expert.accent}
                </span>
                <div className="absolute inset-x-0 bottom-0 px-5 pb-4">
                  <h3 className="text-[1.3rem] font-medium leading-tight tracking-[-0.03em] text-white">
                    {expert.name}
                  </h3>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.26em] text-white/75">
                    {expert.designation}
                  </p>
                </div>
              </div>

              {/* Details */}
              <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
                <div className="h-[2px] w-10 rounded-full bg-[#d6b384]" />
                <p className="mt-3 text-sm font-medium leading-6 text-white/90">
                  {expert.experience}
                </p>
                <p className="mt-3 text-sm leading-6 text-white/65">
                  {expert.note}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="mt-12"
        >
          <div className="mx-auto mb-8 max-w-4xl text-center">
            <div className="flex justify-center">
              <p className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/6 px-5 py-2 text-[10px] uppercase tracking-[0.3em] text-[#d6b384] backdrop-blur-xl">
                <span className="h-2 w-2 rounded-full bg-[#d6b384]" />
                Meet Our Team
              </p>
            </div>
           
           
          </div>

          <div className="mx-auto max-w-[980px] overflow-hidden rounded-[38px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.12),rgba(255,255,255,0.05))] p-4 shadow-[0_24px_70px_rgba(0,0,0,0.18)] backdrop-blur-xl md:p-5">
            <div className="overflow-hidden rounded-[30px]">
              <img
                src={ourTeamPhoto}
                alt="Elaria team"
                className="h-[320px] w-full object-cover object-center md:h-[420px]"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustMetrics;
