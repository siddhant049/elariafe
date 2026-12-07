import React, { useEffect } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRightOutlined,
  CheckOutlined,
  ClockCircleOutlined,
  EnvironmentOutlined,
  PhoneOutlined,
  StarFilled,
} from "@ant-design/icons";
import { resolveTreatmentParam, treatmentPath } from "../../treatmentRoutes";
import { servicePath } from "../../serviceRoutes";
import hairImg from "../../assets/images/treatments/hair.jpg";
import skinImg from "../../assets/images/treatments/skin.jpg";
import acneImg from "../../assets/images/treatments/acne.jpg";
import underEyeImg from "../../assets/images/treatments/under-eye.jpg";
import pigmentationImg from "../../assets/images/treatments/pigmentation.jpg";
import medifacialImg from "../../assets/images/treatments/medifacial.jpg";
import antiAgingImg from "../../assets/images/treatments/anti-aging.jpg";
import laserImg from "../../assets/images/treatments/laser.jpg";
import bodyImg from "../../assets/images/treatments/body.jpg";
import ayurvedaImg from "../../assets/images/treatments/ayurveda.jpg";

const ease = [0.16, 1, 0.3, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const TREATMENT_IMAGES = {
  hair: hairImg,
  "hair-thinning-hair-fall": hairImg,
  dandruff: hairImg,
  skin: skinImg,
  "acne-scars": acneImg,
  "under-eye": underEyeImg,
  pigmentation: pigmentationImg,
  medifacial: medifacialImg,
  "anti-aging": antiAgingImg,
  "mole-surgery": skinImg,
  "stretch-marks-removal": skinImg,
  "skin-infection-treatment": skinImg,
  laser: laserImg,
  ayurveda: ayurvedaImg,
  "body-contouring": bodyImg,
  "weight-loss-program": bodyImg,
  "body-shaping-and-targeted-weight-loss-program": bodyImg,
  "face-upliftment": antiAgingImg,
};

const CLINIC_PHONE_DISPLAY = "+91 92665 11393";
const CLINIC_PHONE_HREF = "tel:+919266511393";

const JOURNEY = [
  {
    title: "Consultation",
    text: "A doctor-led assessment of your concern, history and goals at our Sector 47 clinic.",
  },
  {
    title: "Personalised plan",
    text: "A clear plan with the right treatment, number of sessions and expected timeline.",
  },
  {
    title: "Treatment",
    text: "Sessions delivered with medical-grade technology in a calm, hygienic setting.",
  },
  {
    title: "Follow-up care",
    text: "Progress reviews and aftercare guidance so your results last.",
  },
];

// Mapping of treatment names to service IDs
const getServiceIdFromTreatment = (treatmentName) => {
  const treatmentToServiceMap = {
    // Hair treatments
    PRP: "prp-hair-treatment",
    GFC: "gfc-therapy",
    GSC: "gfc-therapy",
    QR678: "qr678-treatment",
    Exosome: "exosome-hair-treatment",
    Exosomes: "exosome-hair-treatment",
    "QR678 Treatment": "qr678-treatment",
    "PRP Hair Treatment": "prp-hair-treatment",
    "GFC Therapy": "gfc-therapy",
    "GSC Therapy": "gfc-therapy",
    "Exosome Therapy": "exosome-hair-treatment",
    "Exosome Hair Treatment": "exosome-hair-treatment",
    "Hair Growth Boosters": "hair-growth-boosters",
    "Specialized Hair Exams": "specialized-hair-exams",
    "Scalp Peel Treatment": "scalp-peel-treatment",

    // Skin treatments
    "Acne Scar Treatment": "acne-scar-treatment",
    "Xanthelasma Removal": "xanthelasma-removal",
    "Skin Infection Treatment": "skin-infections-treatment",
    "Melasma Therapy": "melasma-treatment",
    "Mole Surgery": "mole-surgery",
    "Skin Tag Removal": "skin-tag-removal",
    "Laser Mole Treatment": "laser-mole-treatment",
    "Wart Cautery": "wart-cautery",
    "Dermapen Treatment": "dermapen-skin-treatment",
    "Stretch Mark Reduction": "stretch-marks-treatment",
    "RF Microneedling for Stretch Marks":
      "microneedling-radiofrequency-stretch-marks",
    Allergies: "skin-infections-treatment",
    "Skin Infections Treatment": "skin-infections-treatment",

    // Acne and Scars treatments
    "Acne Chemical Peels": "acne-peels",
    "Acne Peels": "acne-peels",
    "Advanced Acne Therapy": "advanced-acne-treatments",
    "Advanced Acne Treatments": "advanced-acne-treatments",
    "Carbon Laser Peels": "carbon-peels",
    "Carbon Peels": "carbon-peels",
    "Professional Chemical Peels": "chemical-peels-acne",
    "Chemical Peels for Acne": "chemical-peels-acne",
    "Dermarolling Treatment": "derma-roller-acne",
    "Derma Roller for Acne": "derma-roller-acne",
    "Fractional CO2 Laser": "fractional-laser-acne",
    "Fractional Laser for Acne": "fractional-laser-acne",
    "RF Microneedling": "radiofrequency-microneedling",
    "Radiofrequency Microneedling": "radiofrequency-microneedling",
    "Acne Deep Cleansing Facial": "acne-cleanup-facial",
    "Acne Cleanup Facial": "acne-cleanup-facial",
    "Freckle Laser Treatment": "laser-freckles-treatment",
    "Laser for Freckles": "laser-freckles-treatment",
    "RF Microneedling for Scars": "microneedling-radiofrequency-stretch-marks",
    "Microneedling Radiofrequency for Stretch Marks":
      "microneedling-radiofrequency-stretch-marks",

    // Under Eyes treatments
    "Dark Circle Reduction": "dark-circles-removal",
    "Dark Circles Removal": "dark-circles-removal",
    "Under Eye Rejuvenation": "under-eye-rejuvenation",
    "Dermal Fillers for Eyes": "under-eye-boosters",
    "Under Eye Boosters": "under-eye-boosters",

    // Pigmentation treatments
    "Freckle Treatment": "freckle-treatment",
    "Depigmentation Peels": "depigmentation-peels",
    "Cosmelan Depigmentation": "cosmelan-depigmentation",
    "Glow Brightening Peel": "glow-brightening-peel",
    "Dermapen for Pigmentation": "dermapen-for-pigmentation",
    "PRP Vampire Facial": "prp-vampire-facial",
    "HydraFacial Basic": "hydrafacial-basic",
    "HydraFacial Elite": "hydrafacial-elite",
    "Skin Brightening Boosters": "skin-boosters-pigmentation",
    "Skin Boosters for Pigmentation": "skin-boosters-pigmentation",

    // Medifacial treatments
    "Diamond Microdermabrasion": "diamond-polishing",
    "Diamond Polishing": "diamond-polishing",
    "Oxygen Facials": "oxy-facials",
    OxyFacials: "oxy-facials",
    "Oxyglow Facial": "oxyglow-treatment",
    "Oxyglow Treatment": "oxyglow-treatment",
    "InstaBright Treatment": "instabright-rejuvenation",
    "InstaBright Rejuvenation": "instabright-rejuvenation",
    "Powerlift Medical Facial": "powerlift-medifacial",
    "Powerlift Medifacial": "powerlift-medifacial",
    "Power Glow Facial": "power-glow-facial",
    "IV Vitamin Infusions": "iv-infusions-glow",
    "IV Infusions for Glow": "iv-infusions-glow",

    // Anti Aging treatments
    "Wrinkle Reduction Therapy": "wrinkles-treatment",
    "Wrinkles Treatment": "wrinkles-treatment",
    "Anti-Aging Chemical Peels": "anti-aging-peels",
    "Anti-aging Peels": "anti-aging-peels",
    "Collagen Induction Therapy": "collagen-boosters",
    "Collagen Boosters": "collagen-boosters",
    "Skin Tightening Procedures": "skin-tightening-treatment",
    "Skin Tightening Treatment": "skin-tightening-treatment",

    // Laser treatments
    "Full Body Laser Hair Removal": "laser-hair-removal",
    "Female Hair Reduction": "laser-hair-reduction-females",
    "Male Hair Reduction": "laser-hair-reduction-males",
    "Targeted Hair Removal": "laser-hair-removal",
    "Arm Hair Laser Treatment": "laser-hair-removal",
    "Leg Hair Laser Treatment": "laser-hair-removal",
    "Excessive Hair Growth Treatment": "laser-hair-removal",
    "Bikini Area Laser": "laser-hair-removal",
    "Facial Hair Laser": "laser-hair-removal",
    "Underarm Laser Treatment": "laser-hair-removal",
    "Birthmark Laser Removal": "birthmark-removal",
    "Birthmark Removal": "birthmark-removal",
    "Professional Tattoo Removal": "tattoo-removal",
    "Tattoo Removal": "tattoo-removal",
    "Laser Mole Removal": "laser-mole-removal",
    "Wart Laser Treatment": "wart-removal-laser",

    // Ayurveda treatments
    "Potli Massage": "potli-massage",
    "Potili Massage": "potli-massage",
    Shirodhara: "shirodhara-treatment",
    Sherodhara: "shirodhara-treatment",
    "Full Body Massage": "full-body-massage",
    Udwarthanam: "udwarthanam-treatment",
    Urdhvardhanam: "udwarthanam-treatment",

    // Body Contouring treatments
    HIFU: "hifu-treatment",
    "HIFU Treatment": "hifu-treatment",
    FDS: "fds-treatment",
    NMS: "nms-treatment",
    "Lipo Laser": "lipo-laser-treatment",
    "Tummy Tuck": "tummy-tuck-treatment",
    "Muscle Sculpt": "muscle-sculpt-treatment",
    "Cryo Sculpt": "cryo-sculpt-treatment",
    "Medical Weight Loss Program": "weight-loss-treatments",
    "Cellulite Reduction Therapy": "cellulite-treatment",
    "Cryolipolysis (CoolSculpting)": "cryolipolysis-treatment",
    "Body Shaping Treatments": "body-shaping-treatment",
    "Targeted Fat Reduction": "fat-reduction-treatment",
  };

  return (
    treatmentToServiceMap[treatmentName] ||
    treatmentName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
  );
};

// Treatment data - same as in Services.jsx but expanded
export const TREATMENT_DATA = {
  hair: {
    title: "Hair Treatments",
    description:
      "Targeted hair care pathways designed around hair thinning, hair fall, and scalp-led dandruff concerns so you can move into the most relevant treatment journey faster.",
    icon: "hair",
    duration: "30-60 mins",
    benefits: [
      "Organizes care by concern",
      "Supports healthier scalp conditions",
      "Addresses visible hair fall early",
      "Improves treatment selection clarity",
      "Builds a stronger regrowth plan",
    ],
    subServices: [
      {
        name: "Hair Thinning / Hair Fall",
        description:
          "Regrowth-focused solutions for hair fall, thinning, reduced density, and weakened follicles.",
        path: "/treatment/hair-thinning-hair-fall-treatment-in-gurugram",
      },
      {
        name: "Dandruff",
        description:
          "Scalp-focused correction for buildup, flaking, irritation, and dandruff-linked imbalance.",
        path: "/treatment/dandruff-treatment-in-gurugram",
      },
    ],
    rating: 4.8,
    reviews: 245,
  },
  "hair-thinning-hair-fall": {
    title: "Hair Thinning / Hair Fall",
    description:
      "Advanced hair restoration options focused on reducing shedding, improving follicle support, and building healthier, fuller-looking hair over time.",
    icon: "hair",
    duration: "45-75 mins",
    benefits: [
      "Targets visible hair thinning",
      "Supports stronger follicles",
      "Helps reduce ongoing shedding",
      "Improves density and root strength",
      "Builds a customized regrowth plan",
    ],
    subServices: [
      {
        name: "PRP Hair Treatment",
        description:
          "Platelet-rich plasma therapy designed to stimulate follicles and support stronger regrowth.",
      },
      {
        name: "GFC Therapy",
        description:
          "Growth-factor concentrate therapy aimed at improving follicle activity and root resilience.",
      },
      {
        name: "QR678 Treatment",
        description:
          "Peptide-based hair restoration protocol for improving density and reducing progressive thinning.",
      },
      {
        name: "Exosome Hair Treatment",
        description:
          "Next-generation regenerative support to encourage scalp recovery and stronger hair growth cycles.",
      },
    ],
    rating: 4.8,
    reviews: 214,
  },
  dandruff: {
    title: "Dandruff",
    description:
      "Scalp purification and balance-focused care for dandruff, buildup, flaking, and irritation that can affect comfort and overall hair health.",
    icon: "hair",
    duration: "30-50 mins",
    benefits: [
      "Reduces visible flaking",
      "Targets scalp buildup",
      "Refreshes the scalp environment",
      "Supports healthier follicle function",
      "Improves comfort and cleanliness",
    ],
    subServices: [
      {
        name: "Scalp Peel Treatment",
        description:
          "Professional scalp exfoliation that clears buildup and helps rebalance dandruff-prone scalp conditions.",
      },
    ],
    rating: 4.7,
    reviews: 132,
  },
  skin: {
    title: "Skin Treatments",
    description:
      "Advanced solutions for acne scars, xanthelasma, skin infections, melasma, mole surgery, skin tags, and comprehensive skin rejuvenation.",
    icon: "skin",
    duration: "45-90 mins",
    benefits: [
      "Treats skin imperfections",
      "Reduces scars and marks",
      "Improves skin texture",
      "Enhances skin health",
      "Restores natural glow",
    ],
    subServices: [
      {
        name: "Acne Scar Treatment",
        description:
          "Advanced scar revision techniques including laser therapy, chemical peels, and microneedling to reduce acne scarring.",
      },
      {
        name: "Xanthelasma Removal",
        description:
          "Safe and effective removal of cholesterol deposits around the eyes using advanced surgical techniques.",
      },
      {
        name: "Skin Infection Treatment",
        description:
          "Comprehensive treatment for bacterial, fungal, and viral skin infections with appropriate medical interventions.",
      },
      {
        name: "Melasma Therapy",
        description:
          "Targeted treatment for hormonal pigmentation using combination therapies including peels and laser treatments.",
      },
      {
        name: "Mole Surgery",
        description:
          "Precise surgical removal of moles with minimal scarring using advanced excision techniques.",
      },
      {
        name: "Skin Tag Removal",
        description:
          "Quick and painless removal of skin tags using cryotherapy, electrocautery, or surgical excision.",
      },
      {
        name: "Laser Mole Treatment",
        description:
          "Non-surgical laser treatment for mole removal with precise targeting and minimal downtime.",
      },
      {
        name: "Wart Cautery",
        description:
          "Electrocautery treatment for wart removal ensuring complete eradication and preventing recurrence.",
      },
      {
        name: "Dermapen Treatment",
        description:
          "Microneedling therapy that stimulates collagen production and improves skin texture and tone.",
      },
      {
        name: "Stretch Mark Reduction",
        description:
          "Advanced treatments including laser therapy and topical solutions to minimize the appearance of stretch marks.",
      },
    ],
    rating: 4.9,
    reviews: 312,
  },
  "acne-scars": {
    title: "Acne & Scars",
    description:
      "Specialized treatments for acne and scar reduction including peels, lasers, microneedling, and advanced therapies.",
    icon: "skin",
    duration: "45-90 mins",
    benefits: [
      "Reduces acne breakouts",
      "Minimizes scar appearance",
      "Controls oil production",
      "Improves skin clarity",
      "Prevents future acne",
    ],
    subServices: [
      {
        name: "Acne Chemical Peels",
        description:
          "Medical-grade chemical exfoliation that unclogs pores, reduces inflammation, and prevents future breakouts.",
      },
      {
        name: "Advanced Acne Therapy",
        description:
          "Comprehensive acne treatment combining topical medications, oral antibiotics, and advanced procedures.",
      },
      {
        name: "Carbon Laser Peels",
        description:
          "Q-switched laser treatment combined with carbon mask for deep cleansing and pore reduction.",
      },
      {
        name: "Professional Chemical Peels",
        description:
          "Customized acid peels (salicylic, glycolic, TCA) for acne control and skin renewal.",
      },
      {
        name: "Dermarolling Treatment",
        description:
          "Microneedling procedure that creates micro-channels to enhance product absorption and collagen production.",
      },
      {
        name: "Fractional CO2 Laser",
        description:
          "Advanced laser resurfacing that targets acne scars and promotes new collagen formation.",
      },
      {
        name: "RF Microneedling",
        description:
          "Radiofrequency energy combined with microneedling for scar reduction and skin tightening.",
      },
      {
        name: "Acne Deep Cleansing Facial",
        description:
          "Therapeutic facial treatment focusing on extraction, anti-inflammatory products, and calming masks.",
      },
      {
        name: "Freckle Laser Treatment",
        description:
          "Precision laser therapy to reduce or eliminate freckles and pigmentation spots.",
      },
      {
        name: "RF Microneedling for Scars",
        description:
          "Specialized treatment combining radiofrequency and microneedling specifically for stretch mark reduction.",
      },
    ],
    rating: 4.7,
    reviews: 198,
  },
  "under-eye": {
    title: "Under Eye Services",
    description:
      "Targeted treatments to reduce dark circles, rejuvenate delicate under-eye area, and restore youthful appearance.",
    icon: "skin",
    duration: "30-45 mins",
    benefits: [
      "Reduces dark circles",
      "Minimizes puffiness",
      "Hydrates delicate skin",
      "Brightens under-eye area",
      "Restores youthful look",
    ],
    subServices: [
      {
        name: "Dark Circle Reduction",
        description:
          "Comprehensive treatment addressing pigmentation, vascular issues, and volume loss around the eyes.",
      },
      {
        name: "Under Eye Rejuvenation",
        description:
          "Complete eye area treatment including skin tightening, wrinkle reduction, and brightness enhancement.",
      },
      {
        name: "Dermal Fillers for Eyes",
        description:
          "Hyaluronic acid fillers to restore volume, reduce hollowing, and smooth fine lines around the eyes.",
      },
    ],
    rating: 4.6,
    reviews: 156,
  },
  pigmentation: {
    title: "Pigmentation Solutions",
    description:
      "Comprehensive pigmentation treatments including freckles, depigmentation, and advanced facial therapies.",
    icon: "skin",
    duration: "45-75 mins",
    benefits: [
      "Reduces pigmentation",
      "Evens skin tone",
      "Treats freckles and spots",
      "Improves skin brightness",
      "Restores natural complexion",
    ],
    subServices: [
      {
        name: "Freckle Treatment",
        description:
          "Advanced laser and chemical treatments to reduce or eliminate freckles and sun spots.",
      },
      {
        name: "Depigmentation Peels",
        description:
          "Medical-grade chemical peels designed to lighten pigmentation and even out skin tone.",
      },
      {
        name: "Cosmelan Depigmentation",
        description:
          "Professional depigmentation treatment that inhibits melanin production and brightens the skin.",
      },
      {
        name: "Glow Brightening Peel",
        description:
          "Gentle exfoliating treatment that removes dead skin cells and reveals brighter, more radiant skin.",
      },
      {
        name: "Dermapen for Pigmentation",
        description:
          "Microneedling treatment with targeted serums to address localized pigmentation issues.",
      },
      {
        name: "PRP Vampire Facial",
        description:
          "Platelet-rich plasma facial that rejuvenates skin and improves overall complexion.",
      },
      {
        name: "HydraFacial Basic",
        description:
          "Multi-step hydrating facial that cleanses, exfoliates, and nourishes the skin.",
      },
      {
        name: "HydraFacial Elite",
        description:
          "Advanced hydrafacial with additional serums and boosters for enhanced skin transformation.",
      },
      {
        name: "Skin Brightening Boosters",
        description:
          "Vitamin C and antioxidant infusions that brighten skin and protect against environmental damage.",
      },
    ],
    rating: 4.8,
    reviews: 223,
  },
  medifacial: {
    title: "MediFacials",
    description:
      "Advanced medical-grade facials for deep cleansing, rejuvenation, and radiant skin transformation.",
    icon: "skin",
    duration: "60-90 mins",
    benefits: [
      "Deep skin cleansing",
      "Stimulates collagen production",
      "Improves skin elasticity",
      "Reduces fine lines",
      "Achieves radiant complexion",
    ],
    subServices: [
      {
        name: "Diamond Microdermabrasion",
        description:
          "Crystal-free exfoliation using diamond tips to gently remove dead skin cells and improve texture.",
      },
      {
        name: "Oxygen Facials",
        description:
          "Oxygen-infused treatment that delivers nutrients deep into the skin for hydration and brightness.",
      },
      {
        name: "Oxyglow Facial",
        description:
          "Advanced oxygen therapy combined with LED light for maximum skin rejuvenation and glow.",
      },
      {
        name: "InstaBright Treatment",
        description:
          "Instant skin brightening treatment using vitamin C derivatives and gentle exfoliation.",
      },
      {
        name: "Powerlift Medical Facial",
        description:
          "Anti-aging facial with lifting peptides, collagen stimulation, and skin tightening elements.",
      },
      {
        name: "Power Glow Facial",
        description:
          "Intensive brightening treatment combining multiple technologies for dramatic skin improvement.",
      },
      {
        name: "IV Vitamin Infusions",
        description:
          "Intravenous delivery of vitamins and antioxidants for systemic skin health and radiance.",
      },
    ],
    rating: 4.9,
    reviews: 287,
  },
  "anti-aging": {
    title: "Anti-Aging",
    description:
      "Comprehensive wrinkle reduction and anti-aging treatments to restore youthful skin texture and appearance.",
    icon: "skin",
    duration: "45-75 mins",
    benefits: [
      "Reduces wrinkles and fine lines",
      "Improves skin firmness",
      "Boosts collagen production",
      "Restores youthful appearance",
      "Enhances skin elasticity",
    ],
    subServices: [
      {
        name: "Wrinkle Reduction Therapy",
        description:
          "Comprehensive treatment combining neuromodulators, dermal fillers, and skin resurfacing for wrinkle reduction.",
      },
      {
        name: "Anti-Aging Chemical Peels",
        description:
          "Medical-grade peels that stimulate collagen production and reduce the appearance of fine lines and wrinkles.",
      },
      {
        name: "Collagen Induction Therapy",
        description:
          "Microneedling and radiofrequency treatments that boost natural collagen production for firmer skin.",
      },
      {
        name: "Skin Tightening Procedures",
        description:
          "Advanced technologies including ultrasound and radiofrequency for non-surgical skin tightening.",
      },
    ],
    rating: 4.7,
    reviews: 189,
  },
  "mole-surgery": {
    title: "Mole Removal",
    description:
      "Expert-led solutions for mole removal and related skin growth concerns, designed to deliver precise correction with a strong cosmetic focus.",
    icon: "skin",
    duration: "30-75 mins",
    benefits: [
      "Targets visible skin growth concerns",
      "Supports a cleaner cosmetic finish",
      "Offers precise, focused correction",
      "Minimizes disruption to surrounding skin",
      "Provides expert evaluation before treatment",
    ],
    subServices: [
      {
        name: "Skin Tag Removal",
        description:
          "Quick and effective clinic-based removal of skin tags with minimal downtime and a clean finish.",
      },
      {
        name: "Wart Cautery",
        description:
          "Controlled cautery treatment for targeted wart removal and smoother healing support.",
      },
      {
        name: "Xanthelasma Removal",
        description:
          "Refined treatment approach for cholesterol deposits around the eyes with cosmetic precision.",
      },
      {
        name: "Laser Mole Treatment",
        description:
          "Laser-based treatment for selected mole concerns with accurate targeting and minimal surface trauma.",
      },
    ],
    rating: 4.8,
    reviews: 174,
  },
  "stretch-marks-removal": {
    title: "Stretch Marks Removal",
    description:
      "Technology-led stretch mark treatments focused on improving skin texture, tone, and overall smoothness through collagen-supportive correction.",
    icon: "skin",
    duration: "45-75 mins",
    benefits: [
      "Improves the appearance of stretch marks",
      "Supports smoother skin texture",
      "Boosts collagen remodeling",
      "Helps refine tone and surface irregularity",
      "Builds confidence in visible skin areas",
    ],
    subServices: [
      {
        name: "RF Microneedling for Stretch Marks",
        description:
          "Radiofrequency microneedling designed to remodel collagen and visibly improve the depth, texture, and appearance of stretch marks.",
      },
    ],
    rating: 4.7,
    reviews: 142,
  },
  "skin-infection-treatment": {
    title: "Skin Infection Treatment",
    description:
      "Expert skin assessment and treatment guidance for infection-related skin concerns, irritation, and allergy-linked flare-ups that need timely care.",
    icon: "skin",
    duration: "30-60 mins",
    benefits: [
      "Addresses active skin irritation early",
      "Supports clearer diagnosis-led treatment",
      "Helps calm redness and discomfort",
      "Improves skin safety and recovery planning",
      "Provides expert care for sensitive flare-ups",
    ],
    subServices: [
      {
        name: "Allergies",
        description:
          "Focused consultation and treatment guidance for allergy-related skin reactions, sensitivity, irritation, and visible flare-ups.",
      },
    ],
    rating: 4.6,
    reviews: 118,
  },
  laser: {
    title: "Laser Treatments",
    description:
      "Precision laser technology for hair removal, tattoo removal, birthmark removal, and various skin concerns.",
    icon: "laser",
    duration: "30-60 mins",
    benefits: [
      "Permanent hair reduction",
      "Safe tattoo removal",
      "Precise treatment",
      "Minimal discomfort",
      "Long-lasting results",
    ],
    subServices: [
      {
        name: "Full Body Laser Hair Removal",
        description:
          "Comprehensive hair removal treatment covering all desired areas for long-term hair reduction.",
      },
      {
        name: "Female Hair Reduction",
        description:
          "Specialized laser treatments designed for female hair patterns and hormonal considerations.",
      },
      {
        name: "Male Hair Reduction",
        description:
          "Advanced laser treatments for male pattern hair growth, including back and chest areas.",
      },
      {
        name: "Targeted Hair Removal",
        description:
          "Precision laser treatment for specific unwanted hair areas like upper lip, chin, or sides.",
      },
      {
        name: "Arm Hair Laser Treatment",
        description:
          "Complete hair removal from forearms, upper arms, and underarms for smooth, hair-free arms.",
      },
      {
        name: "Leg Hair Laser Treatment",
        description:
          "Full leg hair removal including thighs, calves, and knees for completely smooth legs.",
      },
      {
        name: "Excessive Hair Growth Treatment",
        description:
          "Medical treatment for hirsutism and excessive hair growth caused by hormonal imbalances.",
      },
      {
        name: "Bikini Area Laser",
        description:
          "Sensitive area hair removal with specialized techniques for comfort and precision.",
      },
      {
        name: "Facial Hair Laser",
        description:
          "Precision laser treatment for unwanted facial hair including upper lip, sideburns, and chin.",
      },
      {
        name: "Underarm Laser Treatment",
        description:
          "Quick and effective hair removal from underarm areas with minimal discomfort.",
      },
      {
        name: "Birthmark Laser Removal",
        description:
          "Advanced laser treatment for safe and effective removal of congenital birthmarks.",
      },
      {
        name: "Professional Tattoo Removal",
        description:
          "Q-switched laser technology for safe tattoo removal with minimal scarring.",
      },
      {
        name: "Laser Mole Removal",
        description:
          "Precision laser treatment for mole removal with superior cosmetic results.",
      },
      {
        name: "Wart Laser Treatment",
        description:
          "Advanced laser therapy for complete wart removal and prevention of recurrence.",
      },
    ],
    rating: 4.8,
    reviews: 334,
  },
  ayurveda: {
    title: "Ayurveda",
    description:
      "Traditional Ayurveda-inspired wellness rituals designed to support deep relaxation, body balance, and a calmer, more restorative care experience.",
    icon: "skin",
    duration: "45-90 mins",
    benefits: [
      "Supports mind-body relaxation",
      "Encourages a calmer routine",
      "Helps ease body fatigue",
      "Promotes traditional wellness care",
      "Builds a restorative treatment experience",
    ],
    subServices: [
      {
        name: "Potli Massage",
        description:
          "A warm herbal pouch massage designed to soothe the body, ease stiffness, and create a deeply comforting wellness experience.",
      },
      {
        name: "Shirodhara",
        description:
          "A traditional forehead oil-flow ritual intended to calm the senses and support deep relaxation.",
      },
      {
        name: "Full Body Massage",
        description:
          "A restorative full-body massage experience focused on relaxation, circulation support, and overall body ease.",
      },
      {
        name: "Udwarthanam",
        description:
          "A herbal powder massage ritual traditionally used to refresh the body and support a lighter, energized feel.",
      },
    ],
    rating: 4.8,
    reviews: 158,
  },
  "body-contouring": {
    title: "Body Contouring",
    description:
      "Personalized body contouring pathways that separate structured weight-loss support from shaping-focused sculpting so you can explore the right treatment journey faster.",
    icon: "slimming",
    duration: "45-120 mins",
    benefits: [
      "Organizes body goals more clearly",
      "Supports weight-management planning",
      "Targets shaping and sculpting needs",
      "Improves treatment selection clarity",
      "Builds confidence-focused body plans",
    ],
    subServices: [
      {
        name: "Weight Loss Program",
        description:
          "Structured body contouring support for clients focused on reduction-led treatments and guided weight-management plans.",
        path: "/treatment/weight-loss-program-in-gurugram",
      },
      {
        name: "Body Shaping and Targeted Weight Loss Program",
        description:
          "Contour-focused treatments designed for sculpting, definition, and targeted reshaping in selected body areas.",
        path: "/treatment/body-shaping-and-targeted-weight-loss-program-in-gurugram",
      },
      {
        name: "Face Upliftment",
        description:
          "Lifting-focused facial contour care designed for clients seeking firmer, more defined, and refined facial support.",
        path: "/treatment/face-upliftment-in-gurugram",
      },
    ],
    rating: 4.6,
    reviews: 167,
  },
  "weight-loss-program": {
    title: "Weight Loss Program",
    description:
      "A curated set of reduction-focused treatments designed to support inch loss, contour improvement, and more structured body-management plans.",
    icon: "slimming",
    duration: "45-90 mins",
    benefits: [
      "Supports reduction-focused planning",
      "Targets stubborn body areas",
      "Helps improve contour balance",
      "Combines multiple treatment options",
      "Builds a guided slimming pathway",
    ],
    subServices: [
      {
        name: "FDS",
        description:
          "A focused slimming treatment designed to support fat reduction and visible contour refinement.",
      },
      {
        name: "NMS",
        description:
          "A body-management treatment approach intended to support targeted reduction and contour planning.",
      },
      {
        name: "Lipo Laser",
        description:
          "Laser-led inch-loss support for clients looking for non-surgical contour refinement in localized areas.",
      },
      {
        name: "Tummy Tuck",
        description:
          "Abdomen-focused contour correction designed for clients seeking a more refined midsection appearance.",
      },
    ],
    rating: 4.7,
    reviews: 176,
  },
  "body-shaping-and-targeted-weight-loss-program": {
    title: "Body Shaping and Targeted Weight Loss Program",
    description:
      "Definition-led body sculpting options created for clients who want more shape, selective contouring, and visible refinement in targeted areas.",
    icon: "slimming",
    duration: "45-90 mins",
    benefits: [
      "Improves shape definition",
      "Targets selected contour zones",
      "Supports a more sculpted look",
      "Helps refine body proportions",
      "Builds confidence-focused results",
    ],
    subServices: [
      {
        name: "Muscle Sculpt",
        description:
          "Definition-focused body sculpting support for clients seeking a firmer, more athletic contour look.",
      },
      {
        name: "Cryo Sculpt",
        description:
          "Cooling-based contour support designed to refine targeted pockets and improve body shape.",
      },
    ],
    rating: 4.7,
    reviews: 154,
  },
  "face-upliftment": {
    title: "Face Upliftment",
    description:
      "Focused facial lifting and contour-support options created for clients who want a firmer, more sculpted, and more defined facial appearance.",
    icon: "slimming",
    duration: "45-75 mins",
    benefits: [
      "Supports a lifted facial look",
      "Improves contour definition",
      "Targets facial firmness concerns",
      "Encourages a more refined profile",
      "Builds confidence-focused facial care",
    ],
    subServices: [
      {
        name: "HIFU",
        description:
          "High-intensity focused ultrasound treatment designed to support facial lifting, firmness, and contour refinement.",
      },
    ],
    rating: 4.8,
    reviews: 142,
  },
};

const TreatmentDetailPage = ({ onBookAppointment }) => {
  const { treatmentSlug } = useParams();
  const { id: treatmentId, legacy } = resolveTreatmentParam(treatmentSlug);
  const treatment = treatmentId ? TREATMENT_DATA[treatmentId] : null;

  useEffect(() => {
    if (treatment) {
      document.title = `${treatment.title} in Gurugram | Elaria Esthetique`;
    }
  }, [treatment]);

  const handleBookAppointment = () => {
    if (onBookAppointment) {
      onBookAppointment();
    }
  };

  // Old URLs like /treatment/skin move to /treatment/skin-treatments-in-gurugram.
  if (treatment && legacy) {
    return <Navigate to={treatmentPath(treatmentId)} replace />;
  }

  if (!treatment) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fbf8f4] px-6 pt-32">
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.35em] text-[#9a7b52]">
            Page not found
          </p>
          <h2 className="mt-4 text-3xl font-light text-[#10233f]">
            We couldn&apos;t find that treatment
          </h2>
          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#10233f] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#1b3558]"
          >
            Go to homepage <ArrowRightOutlined />
          </Link>
        </div>
      </div>
    );
  }

  const heroImage = TREATMENT_IMAGES[treatmentId] || skinImg;
  const options = treatment.subServices.map((service) => ({
    ...service,
    to: service.path || servicePath(getServiceIdFromTreatment(service.name)),
    isCategory: Boolean(service.path),
  }));

  return (
    <div className="bg-[#fbf8f4]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#10233f] px-6 pb-20 pt-40 lg:pb-24 lg:pt-44">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "110px 110px",
          }}
        />
        <div className="absolute -right-40 top-10 h-[28rem] w-[28rem] rounded-full bg-[#d6b384]/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="text-white"
          >
            <motion.nav
              variants={fadeUp}
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs text-white/55"
            >
              <Link to="/" className="transition hover:text-[#d6b384]">
                Home
              </Link>
              <span>/</span>
              <span>Treatments</span>
              <span>/</span>
              <span className="text-[#d6b384]">{treatment.title}</span>
            </motion.nav>

            <motion.p
              variants={fadeUp}
              className="mt-8 text-[11px] uppercase tracking-[0.35em] text-[#d6b384]"
            >
              Elaria Esthetique · Sector 47, Gurugram
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="mt-4 text-4xl font-light leading-[1.08] tracking-[-0.03em] md:text-5xl lg:text-6xl"
            >
              {treatment.title}{" "}
              <span className="text-[#d6b384]">in Gurugram</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl text-base leading-7 text-white/72 md:text-lg md:leading-8"
            >
              {treatment.description}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleBookAppointment}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#efae4c] px-7 py-3.5 text-sm font-semibold text-[#10233f] shadow-[0_14px_30px_rgba(239,174,76,0.25)] transition hover:bg-[#f3bd69]"
              >
                Book Consultation <ArrowRightOutlined />
              </button>
              <a
                href={CLINIC_PHONE_HREF}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-medium text-white transition hover:border-[#d6b384] hover:text-[#d6b384]"
              >
                <PhoneOutlined /> {CLINIC_PHONE_DISPLAY}
              </a>
            </motion.div>

            <motion.dl
              variants={fadeUp}
              className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-8"
            >
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-white/45">
                  Session
                </dt>
                <dd className="mt-2 flex items-center gap-2 text-sm text-white md:text-base">
                  <ClockCircleOutlined className="text-[#d6b384]" />
                  {treatment.duration}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-white/45">
                  Rating
                </dt>
                <dd className="mt-2 flex items-center gap-2 text-sm text-white md:text-base">
                  <StarFilled className="text-[#efae4c]" />
                  {treatment.rating}
                  <span className="text-white/50">({treatment.reviews})</span>
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-white/45">
                  Options
                </dt>
                <dd className="mt-2 text-sm text-white md:text-base">
                  {options.length} {options.length === 1 ? "treatment" : "treatments"}
                </dd>
              </div>
            </motion.dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease, delay: 0.15 }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div className="absolute -inset-3 rounded-[36px] border border-[#d6b384]/25" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[30px] bg-white/5 shadow-[0_40px_80px_rgba(0,0,0,0.35)]">
              <img
                src={heroImage}
                alt={`${treatment.title} at Elaria Esthetique, Gurugram`}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#10233f]/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl bg-white/12 p-4 text-white backdrop-blur-md">
                <EnvironmentOutlined className="text-lg text-[#d6b384]" />
                <div className="text-sm leading-5">
                  <div className="font-medium">Doctor-led care</div>
                  <div className="text-white/70">Malibu Town, Sector 47, Gurugram</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Treatment options */}
      <section className="px-6 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.35em] text-[#9a7b52]">
                {options.some((o) => o.isCategory) ? "Choose your concern" : "Treatments we offer"}
              </p>
              <h2 className="mt-4 max-w-2xl text-3xl font-light leading-tight tracking-[-0.03em] text-[#10233f] md:text-4xl">
                Explore {treatment.title.toLowerCase()} at our Gurugram clinic
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-slate-500">
              Select a treatment to see how it works, who it suits and what to
              expect. Not sure which is right for you? Our doctors will guide you.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
            className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {options.map((service, index) => (
              <motion.div key={service.name} variants={fadeUp}>
                <Link
                  to={service.to}
                  className="group flex h-full flex-col rounded-[26px] border border-[#ece3d6] bg-white p-7 shadow-[0_10px_30px_rgba(16,35,63,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#d6b384] hover:shadow-[0_24px_50px_rgba(16,35,63,0.10)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium tracking-[0.2em] text-[#d6b384]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ece3d6] text-[#10233f] transition duration-300 group-hover:border-[#10233f] group-hover:bg-[#10233f] group-hover:text-white">
                      <ArrowRightOutlined className="-rotate-45 transition duration-300 group-hover:rotate-0" />
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-medium leading-snug text-[#10233f]">
                    {service.name}
                  </h3>
                  {service.description && (
                    <p className="mt-3 flex-1 text-sm leading-6 text-slate-500">
                      {service.description}
                    </p>
                  )}
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#9a7b52] transition group-hover:text-[#10233f]">
                    {service.isCategory ? "View treatments" : "Explore treatment"}
                    <ArrowRightOutlined className="text-xs transition group-hover:translate-x-1" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="px-6 pb-20 lg:pb-24">
        <div className="mx-auto grid max-w-7xl gap-10 rounded-[34px] bg-white p-8 shadow-[0_20px_60px_rgba(16,35,63,0.06)] md:p-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={fadeUp}
          >
            <p className="text-[11px] uppercase tracking-[0.35em] text-[#9a7b52]">
              Benefits
            </p>
            <h2 className="mt-4 text-3xl font-light leading-tight tracking-[-0.03em] text-[#10233f] md:text-4xl">
              What {treatment.title.toLowerCase()} can do for you
            </h2>
            <p className="mt-5 text-sm leading-6 text-slate-500">
              Every plan at Elaria Esthetique is built around your skin, hair or
              body goals, after a consultation with our doctors in Gurugram.
            </p>
          </motion.div>

          <motion.ul
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="grid gap-4 sm:grid-cols-2"
          >
            {treatment.benefits.map((benefit) => (
              <motion.li
                key={benefit}
                variants={fadeUp}
                className="flex items-start gap-4 rounded-2xl border border-[#f0e8dc] bg-[#fbf8f4] p-5"
              >
                <span className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#10233f] text-xs text-[#d6b384]">
                  <CheckOutlined />
                </span>
                <span className="text-[15px] leading-6 text-[#10233f]">{benefit}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* Journey */}
      <section className="px-6 pb-20 lg:pb-24">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="text-center"
          >
            <p className="text-[11px] uppercase tracking-[0.35em] text-[#9a7b52]">
              Your journey
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-light leading-tight tracking-[-0.03em] text-[#10233f] md:text-4xl">
              How treatment works at Elaria Esthetique
            </h2>
          </motion.div>

          <motion.ol
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {JOURNEY.map((step, index) => (
              <motion.li
                key={step.title}
                variants={fadeUp}
                className="relative rounded-[26px] border border-[#ece3d6] bg-white p-7"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#10233f] text-sm font-medium text-[#d6b384]">
                  {index + 1}
                </span>
                <h3 className="mt-5 text-lg font-medium text-[#10233f]">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{step.text}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="px-6 pb-24">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-[34px] bg-[#10233f] px-8 py-14 text-white md:px-14"
        >
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#d6b384]/15 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-[11px] uppercase tracking-[0.35em] text-[#d6b384]">
                Book a consultation
              </p>
              <h2 className="mt-4 text-3xl font-light leading-tight tracking-[-0.03em] md:text-4xl">
                Start your {treatment.title.toLowerCase()} journey in Gurugram
              </h2>
              <p className="mt-4 text-sm leading-6 text-white/70">
                1st Floor, Malibu Shopping Arcade, Malibu Town, Sector 47, Gurugram ·
                Open daily, 10:30 AM – 8:00 PM
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleBookAppointment}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#efae4c] px-7 py-3.5 text-sm font-semibold text-[#10233f] transition hover:bg-[#f3bd69]"
              >
                Book Consultation <ArrowRightOutlined />
              </button>
              <a
                href={CLINIC_PHONE_HREF}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-medium text-white transition hover:border-[#d6b384] hover:text-[#d6b384]"
              >
                <PhoneOutlined /> Call us
              </a>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default TreatmentDetailPage;
