export type NavItem = {
  href: string;
  label: string;
};

export type ClinicInfo = {
  name: string;
  address: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappHref: string;
  hours: string;
  googleMapsUrl: string;
  googleMapEmbedUrl: string;
  googleReviewsUrl: string;
  instagramUrl: string;
  facebookUrl: string;
  logo: string;
};

export type ServiceItem = {
  id: number;
  title: string;
  pricePkr: string;
  description: string;
  category: "General" | "Aesthetic" | "Surgical" | "Diagnostics";
  image: string;
};

export type Qualification = {
  title: string;
  abbreviation: string;
  description: string;
};

export type TeamMember = {
  name: string;
  role: string;
  qualifications?: Qualification[];
  bio: string;
  image: string;
  socials?: {
    label: string;
    href: string;
  }[];
};

export type ReviewItem = {
  author: string;
  rating: number;
  text: string;
  dateLabel: string;
  source: "Google";
};

export const clinicInfo: ClinicInfo = {
  name: "Arwa Dental Surgery",
  address:
    "Commercial and Residential Plaza, Zubair Shah Rd, near NUST University, opposite Golden Era Hostel in JK, H-13, Islamabad, 45000",
  phoneDisplay: "0304 7666558",
  phoneHref: "tel:03047666558",
  whatsappHref: "https://wa.me/923047666558",
  hours: "Open 11:00 AM - Closes 11:00 PM",
  googleMapsUrl: "https://share.google/m83MZUZDQUMHRSmLU",
  googleMapEmbedUrl:
    "https://maps.google.com/maps?q=Arwa%20Dental%20Surgery%20Islamabad&t=&z=15&ie=UTF8&iwloc=&output=embed",
  googleReviewsUrl: "https://share.google/S6OC4HjDTCO16XnFF",
  instagramUrl: "https://www.instagram.com/drhafeez514/",
  facebookUrl: "https://www.facebook.com/p/Arwa-Dental-Surgery-100087508868604",
  logo: "/logo/logo.jpeg",
};

export const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/#about", label: "About Us" },
  { href: "/#team", label: "Team" },
  { href: "/#testimonials", label: "Testimonials" },
  { href: "/contact-us", label: "Contact Us" },
];

export const services: ServiceItem[] = [
  {
    id: 1,
    title: "Dental Braces",
    pricePkr: "PKR 200,000.00",
    description:
      "Metal and ceramic options available. Listed price is for conventional metal braces.",
    category: "General",
    image: "/images/gallery3.jpg",
  },
  {
    id: 2,
    title: "Scaling and Polishing",
    pricePkr: "PKR 6,000.00",
    description:
      "Helps with tooth stains, calculus buildup, bleeding gums, and general gum concerns.",
    category: "General",
    image: "/images/gallery4.jpg",
  },
  {
    id: 3,
    title: "Dental Implants",
    pricePkr: "PKR 100,000.00",
    description:
      "Implant treatment with different brands; listed amount is the standard starting price.",
    category: "Surgical",
    image: "/images/gallery5.jpg",
  },
  {
    id: 4,
    title: "Laser Dental Filling",
    pricePkr: "PKR 5,000.00",
    description:
      "Aesthetic composite (tooth-colored) fillings with shade matching for a natural look.",
    category: "Aesthetic",
    image: "/images/gallery6.jpg",
  },
  {
    id: 5,
    title: "Gums Depigmentation",
    pricePkr: "PKR 10,000.00",
    description:
      "Treatment for dark gum pigmentation with personalized diagnosis and care.",
    category: "Aesthetic",
    image: "/images/gallery3.jpg",
  },
  {
    id: 6,
    title: "Dental Extraction",
    pricePkr: "PKR 3,000.00",
    description:
      "Simple and surgical tooth removals. Surgical extraction price varies by tooth case.",
    category: "Surgical",
    image: "/images/gallery4.jpg",
  },
  {
    id: 7,
    title: "Removable Teeth",
    pricePkr: "PKR 2,000.00",
    description:
      "Single-unit and complete upper/lower sets available. Listed price is per unit.",
    category: "General",
    image: "/images/gallery5.jpg",
  },
  {
    id: 8,
    title: "Snap-On Smile",
    pricePkr: "PKR 65,000.00",
    description:
      "Temporary smile enhancement for discolored or missing teeth.",
    category: "Aesthetic",
    image: "/images/gallery6.jpg",
  },
  {
    id: 9,
    title: "Root Canal Treatment",
    pricePkr: "PKR 10,000.00",
    description:
      "Infection is removed from canals and roots are sealed to preserve the tooth.",
    category: "General",
    image: "/images/gallery3.jpg",
  },
  {
    id: 10,
    title: "Teeth Whitening",
    pricePkr: "PKR 25,000.00",
    description:
      "Professional whitening package that includes complimentary scaling and polishing.",
    category: "Aesthetic",
    image: "/images/gallery4.jpg",
  },
  {
    id: 11,
    title: "Complete Oral Examination",
    pricePkr: "PKR 1,000.00",
    description:
      "Comprehensive oral evaluation with personalized oral hygiene guidance.",
    category: "Diagnostics",
    image: "/images/gallery5.jpg",
  },
  {
    id: 12,
    title: "Zirconium Crown",
    pricePkr: "PKR 25,000.00",
    description:
      "Strong, aesthetic crown option often recommended for anterior teeth.",
    category: "Aesthetic",
    image: "/images/gallery6.jpg",
  },
  {
    id: 13,
    title: "Dental Pearls (Jewelry)",
    pricePkr: "PKR 4,000.00",
    description: "Decorative dental jewelry treatment for smile enhancement.",
    category: "Aesthetic",
    image: "/images/gallery3.jpg",
  },
  {
    id: 14,
    title: "Dental Crowns (PFM)",
    pricePkr: "PKR 10,000.00",
    description:
      "Dual-layer porcelain-fused-to-metal crowns recommended for posterior teeth.",
    category: "General",
    image: "/images/gallery4.jpg",
  },
  {
    id: 15,
    title: "Dental Bridge (PFM)",
    pricePkr: "PKR 8,000.00",
    description:
      "Multiple-unit bridge treatment available. Listed amount is per unit.",
    category: "General",
    image: "/images/gallery5.jpg",
  },
  {
    id: 16,
    title: "Digital Dental X-Rays",
    pricePkr: "PKR 500.00",
    description:
      "Instant digital imaging with sensor technology, including soft-copy support.",
    category: "Diagnostics",
    image: "/images/gallery6.jpg",
  },
];

export const teamMembers: TeamMember[] = [
  {
    name: "Dr. Hafeez",
    role: "Lead Dentist, Arwa Dental Surgery",
    qualifications: [
      {
        title: "Dental Surgeon",
        abbreviation: "DDS",
        description: "Expert in comprehensive dental surgeries including extractions, gum surgeries, and complex oral procedures with precision and patient comfort."
      },
      {
        title: "Certified Implantologist",
        abbreviation: "C. Implantologist",
        description: "Specialized in dental implant procedures, providing permanent tooth replacement solutions with advanced implant technology and techniques."
      },
      {
        title: "Certified Orthodontist",
        abbreviation: "C. Ortho",
        description: "Specialist in teeth alignment and bite correction, offering braces and modern orthodontic treatments for beautiful, straight smiles."
      }
    ],
    bio: "Dr. Hafeez provides patient-focused dental care with strong experience in restorative, aesthetic, and alignment treatments. He emphasizes clear consultation and practical treatment planning for long-term oral health.",
    image: "/images/doctor.jpg",
    socials: [{ label: "Instagram", href: clinicInfo.instagramUrl }],
  },
];

export const reviews: ReviewItem[] = [
  {
    author: "Hammad Moin",
    rating: 5,
    text: "Pain struck bad during work in my pre molar and canine. Went to a few other clinics but wasn't satisfied with the inexperienced staff. Arwa dental had 5 stars so visited there and truthfully it is worth it. Though the clinic is located a a bit congested place but still the service by the females dentist was very professional, clean and quick. She removed my cavity and without the need of root canal fixed my teeth and pain gone. Charges are very reasonable as well. Highly recommend!",
    dateLabel: "Google Review",
    source: "Google",
  },
  {
    author: "Akhtar Shah",
    rating: 5,
    text: "I've been visiting Arwa Dental clinic for 6 months now, and I'm thoroughly impressed. The clinic is well-equipped with modern facilities, and the staff are friendly, well-mannered, and highly trained. The cleanliness and hygiene standards are top-notch. The team has done an excellent job with our dental treatment, and I highly recommend them to anyone looking for quality dental services in Islamabad. Keep up the great work!",
    dateLabel: "Google Review",
    source: "Google",
  },
  {
    author: "MJR",
    rating: 5,
    text: "Had an amazing experience with Dr. Hafeezullah, They did crowns for two of my teeth, and the results are perfect. The process was smooth, painless, and professionally handled. Highly recommend for anyone needing dental work!",
    dateLabel: "Google Review",
    source: "Google",
  },
  {
    author: "Rizwan Malik",
    rating: 5,
    text: "I highly recommend this dental clinic, I had a great experience with Dr Hafeez ullah. He is friendly and make patient so comfortable while treating. Proper sanitization protocol is being followed, highly skilled doctor who did the treatment with utmost care and empathy. The doctor and other staff members are very attentive and professional. The service is very good and efficient. Highly Recommend.",
    dateLabel: "Google Review",
    source: "Google",
  },
  {
    author: "Aqsa Zahid",
    rating: 5,
    text: "I have been visiting Arwa Clinic for the past six months, and I am thoroughly impressed by their exceptional care and professionalism. From the warm greetings at the reception to the detailed explanations provided by the dentist, every visit has been a positive experience. The staff is attentive, ensuring that I feel comfortable and well-informed about my treatments. Their commitment to patient care and attention to detail is truly commendable. I highly recommend Arwa Clinic to anyone seeking top-notch dental care in a friendly and welcoming environment.",
    dateLabel: "Google Review",
    source: "Google",
  },
  {
    author: "Maimoona Abid",
    rating: 5,
    text: "I recently had a root canal and fillings done at Arwa Dental Surgery and the experience was excellent. The clinic is clean, well-equipped, and the staff is professional and friendly. Doctor and his team provided great treatment at an affordable price. Highly recommend!",
    dateLabel: "Google Review",
    source: "Google",
  },
];
