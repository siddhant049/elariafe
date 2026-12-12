import React, { useState } from "react";
import { Button, Drawer, Dropdown } from "antd";
import {
  ArrowRightOutlined,
  MenuOutlined,
  CloseOutlined,
  DownOutlined,
  PhoneOutlined,
  MailOutlined,
} from "@ant-design/icons";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import elariaLogo from "../assets/images/Elaria Logo.png";
import skinMenuImage from "../assets/images/treatments/skin.jpg";
import hairMenuImage from "../assets/images/treatments/hair.jpg";
import laserMenuImage from "../assets/images/treatments/laser.jpg";
import bodyMenuImage from "../assets/images/treatments/body.jpg";
import ayurvedaMenuImage from "../assets/images/treatments/ayurveda.jpg";

const categoryLinks = [
  { key: "hair", label: "Hair Treatments", path: "/treatment/hair-treatments-in-gurugram" },
  { key: "skin", label: "Skin Treatments", path: "/treatment/skin-treatments-in-gurugram" },
  { key: "acne-scars", label: "Acne & Scars", path: "/treatment/acne-scars-treatment-in-gurugram" },
  { key: "under-eye", label: "Under Eye Services", path: "/treatment/under-eye-treatment-in-gurugram" },
  { key: "pigmentation", label: "Pigmentation", path: "/treatment/pigmentation-treatment-in-gurugram" },
  { key: "medifacial", label: "MediFacials", path: "/treatment/medifacial-in-gurugram" },
  { key: "anti-aging", label: "Anti-Aging", path: "/treatment/anti-aging-treatment-in-gurugram" },
  { key: "mole-surgery", label: "Mole Removal", path: "/treatment/mole-surgery-in-gurugram"}, 
  { key: "stretch-marks-removal", label: "Stretch Marks Removal", path: "/treatment/stretch-marks-removal-in-gurugram"},
  { key: "skin-infection-treatment", label: "Skin Infection Treatment", path: "/treatment/skin-infection-treatment-in-gurugram"},
  { key: "laser", label: "Laser Treatments", path: "/treatment/laser-treatments-in-gurugram" },
  { key: "body-contouring", label: "Body Contouring", path: "/treatment/body-contouring-in-gurugram" },
  { key: "ayurveda", label: "Ayurveda", path: "/treatment/ayurveda-treatments-in-gurugram" },
];

const mainCategoryLinks = categoryLinks.filter((category) =>
  [].includes(category.key)
);

const hairCategoryLinks = [
  {
    key: "hair-thinning-hair-fall",
    label: "Hair thinning / hair fall",
    path: "/treatment/hair-thinning-hair-fall-treatment-in-gurugram",
  },
  {
    key: "dandruff",
    label: "Dandruff",
    path: "/treatment/dandruff-treatment-in-gurugram",
  },
];

const hairNestedServiceLinks = {
  "hair-thinning-hair-fall": [
    { label: "PRP Hair Treatment", path: "/service/prp-hair-treatment-in-gurugram" },
    { label: "GFC Therapy", path: "/service/gfc-therapy-in-gurugram" },
    { label: "QR678 Treatment", path: "/service/qr678-treatment-in-gurugram" },
    { label: "Exosome Hair Treatment", path: "/service/exosome-hair-treatment-in-gurugram" },
  ],
  dandruff: [{ label: "Scalp Peel Treatment", path: "/service/scalp-peel-treatment-in-gurugram" }],
};

const laserCategoryLinks = [
  {
    key: "laser-hair",
    label: "Hair",
    path: "/treatment/laser-treatments-in-gurugram",
  },
  {
    key: "laser-skin",
    label: "Skin",
    path: "/treatment/laser-treatments-in-gurugram",
  },
];

const laserNestedServiceLinks = {
  "laser-hair": [
    {
      label: "Laser Hair Reduction for Males",
      path: "/service/laser-hair-reduction-males-in-gurugram",
    },
    {
      label: "Laser Hair Reduction for Females",
      path: "/service/laser-hair-reduction-females-in-gurugram",
    },
  ],
  "laser-skin": [
    { label: "Birthmark Removal", path: "/service/birthmark-removal-in-gurugram" },
    { label: "Tattoo Removal", path: "/service/tattoo-removal-in-gurugram" },
  ],
};

const bodyContouringCategoryLinks = [
  {
    key: "weight-loss-program",
    label: "Weight Loss Program",
    path: "/treatment/weight-loss-program-in-gurugram",
  },
  {
    key: "body-shaping-and-targeted-weight-loss-program",
    label: "Body Shaping and Targeted Weight Loss Program",
    path: "/treatment/body-shaping-and-targeted-weight-loss-program-in-gurugram",
  },
  {
    key: "face-upliftment",
    label: "Face Upliftment",
    path: "/treatment/face-upliftment-in-gurugram",
  },
];

const bodyContouringNestedServiceLinks = {
  "weight-loss-program": [
    { label: "FDS", path: "/service/fds-treatment-in-gurugram" },
    { label: "NMS", path: "/service/nms-treatment-in-gurugram" },
    { label: "Lipo Laser", path: "/service/lipo-laser-treatment-in-gurugram" },
    { label: "Tummy Tuck", path: "/service/tummy-tuck-treatment-in-gurugram" },
  ],
  "body-shaping-and-targeted-weight-loss-program": [
    { label: "Muscle Sculpt", path: "/service/muscle-sculpt-treatment-in-gurugram" },
    { label: "Cryo Sculpt", path: "/service/cryo-sculpt-treatment-in-gurugram" },
  ],
  "face-upliftment": [{ label: "HIFU", path: "/service/hifu-treatment-in-gurugram" }],
};

const ayurvedaServices = [
  { label: "Potli Massage", path: "/service/potli-massage-in-gurugram" },
  { label: "Shirodhara", path: "/service/shirodhara-treatment-in-gurugram" },
  { label: "Full Body Massage", path: "/service/full-body-massage-in-gurugram" },
  { label: "Udwarthanam", path: "/service/udwarthanam-treatment-in-gurugram" },
];

const skinCategoryLinks = categoryLinks.filter((category) =>
  ["skin", "acne-scars", "under-eye", "pigmentation", "medifacial", "anti-aging", "mole-surgery","stretch-marks-removal","skin-infection-treatment"].includes(
    category.key
  )
);

const skinDirectServiceLinks = [
  // { label: "Acne Scar Treatment", path: "/service/acne-scar-treatment-in-gurugram" },
  // { label: "Xanthelasma Removal", path: "/service/xanthelasma-removal-in-gurugram" },
  // { label: "Skin Infection Treatment", path: "/service/skin-infections-treatment-in-gurugram" },
  // { label: "Melasma Therapy", path: "/service/melasma-treatment-in-gurugram" },
  // { label: "Mole Surgery", path: "/service/mole-surgery-in-gurugram" },
  // { label: "Stretch Marks Removal", path: "/service/stretch-marks-removal" },
  // { label: "Skin Tag Removal", path: "/service/skin-tag-removal-in-gurugram" },
  // { label: "Laser Mole Treatment", path: "/service/laser-mole-treatment-in-gurugram" },
  // { label: "Wart Cautery", path: "/service/wart-cautery-in-gurugram" },
  // { label: "Dermapen Treatment", path: "/service/dermapen-skin-treatment-in-gurugram" },
  // { label: "Stretch Mark Reduction", path: "/service/stretch-marks-treatment-in-gurugram" },
];

const skinNestedServiceLinks = {
  "acne-scars": [
    { label: "Acne Peels", path: "/service/acne-peels-in-gurugram" },
    { label: "Advanced Acne Treatments", path: "/service/advanced-acne-treatments-in-gurugram" },
    { label: "Carbon Peels", path: "/service/carbon-peels-in-gurugram" },
    { label: "Chemical Peels for Acne", path: "/service/chemical-peels-acne-in-gurugram" },
    { label: "Derma Roller for Acne", path: "/service/derma-roller-acne-in-gurugram" },
    { label: "Fractional Laser for Acne", path: "/service/fractional-laser-acne-in-gurugram" },
    { label: "Radiofrequency Microneedling", path: "/service/radiofrequency-microneedling-in-gurugram" },
    { label: "Acne Cleanup Facial", path: "/service/acne-cleanup-facial-in-gurugram" },
    { label: "Laser for Freckles", path: "/service/laser-freckles-treatment-in-gurugram" },
    {
      label: "Microneedling Radiofrequency for Stretch Marks",
      path: "/service/microneedling-radiofrequency-stretch-marks-in-gurugram",
    },
  ],
  "under-eye": [
    { label: "Dark Circles Removal", path: "/service/dark-circles-removal-in-gurugram" },
    { label: "Under Eye Rejuvenation", path: "/service/under-eye-rejuvenation-in-gurugram" },
    { label: "Under Eye Boosters", path: "/service/under-eye-boosters-in-gurugram" },
  ],
  pigmentation: [
    { label: "Freckle Treatment", path: "/service/freckle-treatment-in-gurugram" },
    { label: "Depigmentation Peels", path: "/service/depigmentation-peels-in-gurugram" },
    { label: "Cosmelan Depigmentation", path: "/service/cosmelan-depigmentation-in-gurugram" },
    { label: "Glow Brightening Peel", path: "/service/glow-brightening-peel-in-gurugram" },
    { label: "Dermapen for Pigmentation", path: "/service/dermapen-for-pigmentation-in-gurugram" },
    { label: "PRP Vampire Facial", path: "/service/prp-vampire-facial-in-gurugram" },
    { label: "HydraFacial Basic", path: "/service/hydrafacial-basic-in-gurugram" },
    { label: "HydraFacial Elite", path: "/service/hydrafacial-elite-in-gurugram" },
    { label: "Skin Boosters for Pigmentation", path: "/service/skin-boosters-pigmentation-in-gurugram" },
  ],
  medifacial: [
    { label: "Diamond Polishing", path: "/service/diamond-polishing-in-gurugram" },
    { label: "OxyFacials", path: "/service/oxy-facials-in-gurugram" },
    { label: "Oxyglow Treatment", path: "/service/oxyglow-treatment-in-gurugram" },
    { label: "InstaBright Rejuvenation", path: "/service/instabright-rejuvenation-in-gurugram" },
    { label: "Powerlift Medifacial", path: "/service/powerlift-medifacial-in-gurugram" },
    { label: "Power Glow Facial", path: "/service/power-glow-facial-in-gurugram" },
    { label: "IV Infusions for Glow", path: "/service/iv-infusions-glow-in-gurugram" },
  ],
  "anti-aging": [
    { label: "Wrinkles Treatment", path: "/service/wrinkles-treatment-in-gurugram" },
    { label: "Anti-aging Peels", path: "/service/anti-aging-peels-in-gurugram" },
    { label: "Collagen Boosters", path: "/service/collagen-boosters-in-gurugram" },
    { label: "Skin Tightening Treatment", path: "/service/skin-tightening-treatment-in-gurugram" },
  ],
  "mole-surgery": [
    {label: "Skin Tag Removal", path: "/service/skin-tag-removal-in-gurugram"},
    { label: "Wart Cautery", path: "/service/wart-cautery-in-gurugram" },
    { label: "Xanthelasma Removal", path: "/service/xanthelasma-removal-in-gurugram" },
    { label: "Laser Mole Treatment", path: "/service/laser-mole-treatment-in-gurugram" },
  ],
  "stretch-marks-removal": [
    {
      label: "Microneedling Radiofrequency for Stretch Marks",
      path: "/service/microneedling-radiofrequency-stretch-marks-in-gurugram",
    },
  ],
  "skin-infection-treatment": [
    { label: "Skin Infections Treatment", path: "/service/skin-infections-treatment-in-gurugram" },
  ],

};


// Desktop mega-menus. Links are the same as before; only the presentation changed.
const MEGA_MENUS = [
  {
    key: "skin",
    label: "Skin",
    title: "Skin Treatments",
    tagline: "Clinical skin care for clarity, glow and lasting confidence.",
    path: "/treatment/skin-treatments-in-gurugram",
    image: skinMenuImage,
    width: "w-[920px]",
    categories: skinCategoryLinks.filter((category) => category.key !== "skin"),
    services: skinNestedServiceLinks,
  },
  {
    key: "hair",
    label: "Hair",
    title: "Hair Treatments",
    tagline: "Regrowth-focused care for a healthier scalp and fuller hair.",
    path: "/treatment/hair-treatments-in-gurugram",
    image: hairMenuImage,
    width: "w-[860px]",
    categories: hairCategoryLinks,
    services: hairNestedServiceLinks,
  },
  {
    key: "laser",
    label: "Laser",
    title: "Laser Treatments",
    tagline: "Precision laser technology for smooth, refined skin.",
    path: "/treatment/laser-treatments-in-gurugram",
    image: laserMenuImage,
    width: "w-[860px]",
    categories: laserCategoryLinks,
    services: laserNestedServiceLinks,
  },
  {
    key: "body-contouring",
    label: "Body Contouring",
    title: "Body Contouring",
    tagline: "Non-invasive sculpting and lifting, planned around your goals.",
    path: "/treatment/body-contouring-in-gurugram",
    image: bodyMenuImage,
    width: "w-[900px]",
    categories: bodyContouringCategoryLinks,
    services: bodyContouringNestedServiceLinks,
  },
  {
    key: "ayurveda",
    label: "Ayurveda",
    title: "Ayurveda",
    tagline: "Traditional rituals for deep relaxation and restorative balance.",
    path: "/treatment/ayurveda-treatments-in-gurugram",
    image: ayurvedaMenuImage,
    width: "w-[720px]",
    flat: ayurvedaServices,
  },
];

const menuSerif = { fontFamily: '"Playfair Display", Georgia, serif' };

const MegaMenu = ({ menu, onNavigate, onBook }) => {
  const [activeKey, setActiveKey] = useState(menu.categories?.[0]?.key);
  const activeCategory = menu.categories?.find((category) => category.key === activeKey);
  const services = menu.flat || menu.services?.[activeKey] || [];

  return (
    // Top padding (not margin) keeps the hover area continuous from the nav link.
    <div className={`${menu.width} pt-4`}>
      <div className="overflow-hidden rounded-[28px] border border-[#e9dccb] bg-[#fffdf9] shadow-[0_40px_90px_-24px_rgba(16,35,63,0.35)]">
        <div className="h-[3px] bg-gradient-to-r from-transparent via-[#d6b384] to-transparent" />

        <div
          className={`grid ${
            menu.flat ? "grid-cols-[240px_1fr]" : "grid-cols-[225px_245px_1fr]"
          }`}
        >
          {/* Feature panel */}
          <Link
            to={menu.path}
            onClick={onNavigate}
            className="group relative m-3 flex min-h-[340px] flex-col justify-end overflow-hidden rounded-[22px] p-6 !text-white"
          >
            <img
              src={menu.image}
              alt=""
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#10233f] via-[#10233f]/65 to-[#10233f]/5" />
            <div className="relative">
              <p className="whitespace-nowrap text-[10px] uppercase tracking-[0.24em] text-[#d6b384]">
                Elaria · Gurugram
              </p>
              <p className="mt-2 text-[1.6rem] leading-tight" style={menuSerif}>
                {menu.title}
              </p>
              <p className="mt-2 text-xs leading-5 text-white/75">{menu.tagline}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] text-[#efc98a]">
                Explore all
                <ArrowRightOutlined className="text-[10px] transition group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          {/* Categories */}
          {!menu.flat && (
            <div className="border-r border-[#f0e6d8] py-6 pl-3 pr-4">
              <p className="px-4 text-[10px] uppercase tracking-[0.32em] text-[#9a7b52]">
                Categories
              </p>
              <ul className="mt-3 space-y-0.5">
                {menu.categories.map((category) => {
                  const isActive = category.key === activeKey;
                  return (
                    <li key={category.key}>
                      <Link
                        to={category.path}
                        onClick={onNavigate}
                        onMouseEnter={() => setActiveKey(category.key)}
                        onFocus={() => setActiveKey(category.key)}
                        className={`relative flex items-center justify-between gap-3 rounded-[14px] px-4 py-2.5 text-[14px] transition-all duration-300 ${
                          isActive
                            ? "bg-[#f5ede1] !text-[#10233f]"
                            : "!text-slate-600 hover:!text-[#10233f]"
                        }`}
                      >
                        <span
                          className={`absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full bg-[#b8925f] transition-opacity duration-300 ${
                            isActive ? "opacity-100" : "opacity-0"
                          }`}
                        />
                        <span className="leading-snug">{category.label}</span>
                        <ArrowRightOutlined
                          className={`text-[10px] transition-all duration-300 ${
                            isActive
                              ? "translate-x-0 text-[#b8925f] opacity-100"
                              : "-translate-x-1 opacity-0"
                          }`}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {/* Services */}
          <div className="py-6 pl-6 pr-7">
            <div className="flex items-baseline justify-between gap-4 border-b border-[#f0e6d8] pb-3">
              <p className="text-lg text-[#10233f]" style={menuSerif}>
                {menu.flat ? "Rituals & Therapies" : activeCategory?.label}
              </p>
              {activeCategory && (
                <Link
                  to={activeCategory.path}
                  onClick={onNavigate}
                  className="shrink-0 text-[11px] uppercase tracking-[0.2em] !text-[#9a7b52] transition hover:!text-[#10233f]"
                >
                  View all
                </Link>
              )}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.ul
                key={activeKey || menu.key}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22 }}
                className="mt-2 grid max-h-[340px] grid-cols-2 gap-x-5 overflow-y-auto pr-1"
              >
                {services.map((service) => (
                  <li key={service.label}>
                    <Link
                      to={service.path}
                      onClick={onNavigate}
                      className="group flex items-start gap-3 border-b border-dashed border-[#efe4d4] py-3 text-[13.5px] leading-5 !text-slate-600 transition hover:!text-[#10233f]"
                    >
                      <span className="mt-[7px] h-1.5 w-1.5 flex-shrink-0 rotate-45 bg-[#d6b384] transition group-hover:bg-[#10233f]" />
                      <span className="transition group-hover:translate-x-0.5">{service.label}</span>
                    </Link>
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>
        </div>

        {/* Footer strip */}
        <div className="flex items-center justify-between gap-6 border-t border-[#f0e6d8] bg-[#f8f2e9] px-7 py-4">
          <p className="text-sm text-slate-600">
            <span className="italic text-[#10233f]" style={menuSerif}>
              Not sure what&apos;s right for you?
            </span>{" "}
            Our doctors will guide you.
          </p>
          <div className="flex items-center gap-5">
            <a
              href="tel:+919266511393"
              className="flex items-center gap-2 whitespace-nowrap text-xs font-medium tracking-[0.06em] !text-[#10233f] transition hover:!text-[#9a7b52]"
            >
              <PhoneOutlined /> +91 92665 11393
            </a>
            <button
              type="button"
              onClick={onBook}
              className="cursor-pointer whitespace-nowrap rounded-full bg-[#10233f] px-5 py-2.5 text-xs font-medium tracking-[0.08em] text-white transition hover:bg-[#1a3457]"
            >
              Book Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const navVariants = {
  hidden: { y: -16, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.45 } },
};

const Navbar = ({ onBookAppointment }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const navigate = useNavigate();

  const scrollToSection = (id) => {
    navigate("/");
    setTimeout(() => {
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (id === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 120);
  };

  const closeMenu = () => setOpenMenu(null);
  const bookFromMenu = () => {
    closeMenu();
    if (onBookAppointment) onBookAppointment();
  };

  return (
    <motion.header
      initial="hidden"
      animate="visible"
      variants={navVariants}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="bg-[#10233f] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-[11px] uppercase tracking-[0.28em] lg:px-8">
          <div className="flex items-center gap-2 text-white/80">
            <PhoneOutlined />
            <span>Call us: +91-92665 11393</span>
          </div>
          <div className="hidden md:flex items-center gap-2 text-white/70">
            <MailOutlined />
            <span>elariaesthetique@gmail.com            </span>
          </div>
        </div>
      </div>

      <motion.nav className="border-b border-[#eadfce] bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-3 text-left"
          >
            <img
              src={elariaLogo}
              alt="Elaria Esthetique"
              className="h-12 w-12 object-contain"
            />
            <div>
              <p className="text-base font-semibold tracking-[0.12em] text-slate-900">
                ELARIA
              </p>
              <p className="text-[10px] uppercase tracking-[0.35em] text-[#9a7b52]">
                Esthetique
              </p>
            </div>
          </button>

          <div className="hidden items-center gap-10 lg:flex">
            <button
              type="button"
              onClick={() => scrollToSection("home")}
              className="text-sm font-medium text-slate-700 transition-colors hover:text-[#9a7b52]"
            >
              Home
            </button>

            {MEGA_MENUS.map((menu) => (
              <Dropdown
                key={menu.key}
                open={openMenu === menu.key}
                onOpenChange={(isOpen) => setOpenMenu(isOpen ? menu.key : null)}
                trigger={["hover"]}
                placement="bottom"
                popupRender={() => (
                  <MegaMenu menu={menu} onNavigate={closeMenu} onBook={bookFromMenu} />
                )}
              >
                <button
                  type="button"
                  onClick={() => {
                    closeMenu();
                    navigate(menu.path);
                  }}
                  className={`flex items-center gap-2 text-sm font-medium transition-colors hover:text-[#9a7b52] ${
                    openMenu === menu.key ? "text-[#9a7b52]" : "text-slate-700"
                  }`}
                >
                  {menu.label}
                  <DownOutlined
                    className={`text-xs transition-transform duration-300 ${
                      openMenu === menu.key ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </Dropdown>
            ))}

            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="text-sm font-medium text-slate-700 transition-colors hover:text-[#9a7b52]"
            >
              Contact
            </button>
          </div>

          <div className="hidden lg:block">
            <Button
              type="primary"
              onClick={onBookAppointment}
              className="h-11 rounded-full border-none bg-[#b8925f] px-6 font-medium text-white shadow-none hover:!bg-[#a78454]"
            >
              Book Consultation
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(true)}
            className="rounded-full border border-[#eadfce] p-2 text-slate-700 lg:hidden"
          >
            <MenuOutlined />
          </button>
        </div>
      </motion.nav>

      <Drawer
        placement="right"
        onClose={() => setIsMobileMenuOpen(false)}
        open={isMobileMenuOpen}
        closeIcon={<CloseOutlined />}
        title={
          <div className="flex items-center gap-3">
            <img
              src={elariaLogo}
              alt="Elaria Esthetique"
              className="h-10 w-10 object-contain"
            />
            <div>
              <p className="text-base font-semibold tracking-[0.08em] text-slate-900">
                ELARIA
              </p>
              <p className="text-[10px] uppercase tracking-[0.35em] text-[#9a7b52]">
                Esthetique
              </p>
            </div>
          </div>
        }
      >
        <div className="flex flex-col gap-8">
          <div className="rounded-3xl bg-[#f7f1ea] p-5">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#9a7b52]">
              Contact
            </p>
            <p className="mt-2 text-sm text-slate-700">+91-92665 11393</p>
            <p className="mt-1 text-sm text-slate-600">elariaesthetique@gmail.com</p>
          </div>

          <div className="flex flex-col gap-4">
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                scrollToSection("home");
              }}
              className="text-left text-base font-medium text-slate-800"
            >
              Home
            </button>

            <div>
              <p className="mb-3 text-base font-medium text-slate-800">Categories</p>

              <div className="mb-4 rounded-3xl border border-[#eadfce] bg-[#fcfaf7] p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-800">Hair</p>
                </div>

                <div className="grid gap-4">
                  {hairCategoryLinks.map((category) => (
                    <div key={category.key} className="rounded-2xl border border-[#efe3d3] bg-white/70 p-3">
                      <Link
                        to={category.path}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block text-sm font-medium text-slate-800 transition-colors hover:text-[#9a7b52]"
                      >
                        {category.label}
                      </Link>

                      <div className="mt-3 grid gap-2">
                        {hairNestedServiceLinks[category.key].map((service) => (
                          <Link
                            key={service.label}
                            to={service.path}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="rounded-2xl px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-[#fcfaf7] hover:text-[#9a7b52]"
                          >
                            {service.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-4 rounded-3xl border border-[#eadfce] bg-[#fcfaf7] p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-800">Laser</p>
                </div>

                <div className="grid gap-4">
                  {laserCategoryLinks.map((category) => (
                    <div
                      key={category.key}
                      className="rounded-2xl border border-[#efe3d3] bg-white/70 p-3"
                    >
                      <Link
                        to={category.path}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block text-sm font-medium text-slate-800 transition-colors hover:text-[#9a7b52]"
                      >
                        {category.label}
                      </Link>

                      <div className="mt-3 grid gap-2">
                        {laserNestedServiceLinks[category.key].map((service) => (
                          <Link
                            key={service.label}
                            to={service.path}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="rounded-2xl px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-[#fcfaf7] hover:text-[#9a7b52]"
                          >
                            {service.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-4 rounded-3xl border border-[#eadfce] bg-[#fcfaf7] p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-800">
                    Body Contouring
                  </p>
                </div>

                <div className="grid gap-4">
                  {bodyContouringCategoryLinks.map((category) => (
                    <div
                      key={category.key}
                      className="rounded-2xl border border-[#efe3d3] bg-white/70 p-3"
                    >
                      <Link
                        to={category.path}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block text-sm font-medium text-slate-800 transition-colors hover:text-[#9a7b52]"
                      >
                        {category.label}
                      </Link>

                      <div className="mt-3 grid gap-2">
                        {bodyContouringNestedServiceLinks[category.key].map(
                          (service) => (
                            <Link
                              key={service.label}
                              to={service.path}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="rounded-2xl px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-[#fcfaf7] hover:text-[#9a7b52]"
                            >
                              {service.label}
                            </Link>
                          )
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-4 rounded-3xl border border-[#eadfce] bg-[#fcfaf7] p-4">
                <div className="mb-3 flex items-center justify-between">
                  <Link
                    to="/treatment/ayurveda-treatments-in-gurugram"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-sm font-medium text-slate-800 transition-colors hover:text-[#9a7b52]"
                  >
                    Ayurveda
                  </Link>
                </div>

                <div className="grid gap-2">
                  {ayurvedaServices.map((service) => (
                    <Link
                      key={service.label}
                      to={service.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="rounded-2xl px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-white hover:text-[#9a7b52]"
                    >
                      {service.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mb-4 rounded-3xl border border-[#eadfce] bg-[#fcfaf7] p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-800">Skin</p>
                </div>

                <div className="grid gap-2">
                  {skinCategoryLinks
                    .filter((category) => category.key !== "skin")
                    .map((category) => (
                      <Link
                        key={category.key}
                        to={category.path}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="rounded-2xl px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-white hover:text-[#9a7b52]"
                      >
                        {category.label}
                      </Link>
                    ))}
                </div>

                <div className="mt-4 grid gap-2">
                  {skinDirectServiceLinks.map((service) => (
                    <Link
                      key={service.label}
                      to={service.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="rounded-2xl px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-white hover:text-[#9a7b52]"
                    >
                      {service.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="grid gap-2">
                {mainCategoryLinks.map((category) => (
                  <Link
                    key={category.key}
                    to={category.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="rounded-2xl bg-[#fcfaf7] px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-[#f8f5f0] hover:text-[#9a7b52]"
                  >
                    {category.label}
                  </Link>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                scrollToSection("contact");
              }}
              className="text-left text-base font-medium text-slate-800"
            >
              Contact
            </button>
          </div>

          <Button
            type="primary"
            onClick={() => {
              setIsMobileMenuOpen(false);
              onBookAppointment();
            }}
            className="h-12 rounded-full border-none bg-[#b8925f] font-medium text-white hover:!bg-[#a78454]"
          >
            Book Consultation
          </Button>
        </div>
      </Drawer>
    </motion.header>
  );
};

export default Navbar;
