export const siteConfig = {
  name: "Gateway School Complex",
  tagline: "Building Foundations. Shaping Futures.",
  description:
    "Gateway School Complex and Trusted Gate High School provide a complete educational journey that nurtures academic excellence, leadership, character, and lifelong success.",
  phone: "+233 30 123 4567",
  phoneAlt: "+233 24 567 8901",
  email: "info@gatewayschool.edu.gh",
  admissionsEmail: "admissions@gatewayschool.edu.gh",
  location: "Kasoa Windyhill",
  address: "Kasoa Windyhill, Central Region, Ghana",
  social: {
    facebook: "#",
    instagram: "#",
    linkedin: "#",
  },
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/schools", label: "Schools" },
  { href: "/academics", label: "Academics" },
  { href: "/admissions", label: "Admissions" },
  { href: "/student-life", label: "Student Life" },
  { href: "/gallery", label: "Gallery" },
  { href: "/news", label: "News & Events" },
  { href: "/contact", label: "Contact" },
];

export const stats = [
  { label: "Years of Excellence", value: 25, suffix: "+" },
  { label: "Students Enrolled", value: 2400, suffix: "+" },
  { label: "Graduates", value: 3200, suffix: "+" },
  { label: "Dedicated Teachers", value: 180, suffix: "+" },
];

export const journeySteps = [
  {
    title: "Preschool",
    subtitle: "Gateway School Complex",
    description:
      "A nurturing foundation where curiosity, creativity, and confidence begin to flourish.",
    featured: false,
  },
  {
    title: "Primary",
    subtitle: "Gateway School Complex",
    description:
      "Strong literacy, numeracy, and character foundations built through engaging, structured learning.",
    featured: false,
  },
  {
    title: "Junior High School",
    subtitle: "Gateway School Complex",
    description:
      "Rigorous academics and personal growth prepare students for the demands of senior secondary education.",
    featured: false,
  },
  {
    title: "Trusted Gate High School",
    subtitle: "Senior High School",
    description:
      "Advanced programmes, leadership pathways, and university preparation for tomorrow's changemakers.",
    featured: true,
  },
];

export const whyChoose = [
  {
    title: "Academic Excellence",
    description:
      "A proven track record of strong examination results, critical thinking, and intellectual curiosity across every level.",
  },
  {
    title: "Character Development",
    description:
      "We cultivate integrity, respect, responsibility, and service. Qualities that define leaders in Ghana and beyond.",
  },
  {
    title: "Qualified Teachers",
    description:
      "Experienced educators who inspire, mentor, and invest in every child's potential with passion and professionalism.",
  },
  {
    title: "Safe Learning Environment",
    description:
      "Secure campuses, attentive supervision, and a culture of care where every student feels seen, valued, and protected.",
  },
];

export const academicsFeatures = [
  {
    title: "Modern Curriculum",
    description:
      "Aligned with Ghana Education Service standards while integrating global best practices in teaching and learning.",
  },
  {
    title: "STEM Education",
    description:
      "Hands-on science, technology, engineering, and mathematics programmes that prepare students for the future.",
  },
  {
    title: "ICT Training",
    description:
      "Digital literacy and computer skills embedded from early years through senior high school.",
  },
  {
    title: "Reading Culture",
    description:
      "Well-stocked libraries and dedicated reading programmes that build comprehension and a lifelong love of learning.",
  },
  {
    title: "Leadership Development",
    description:
      "Student councils, prefect systems, and mentorship programmes that develop confident, ethical leaders.",
  },
];

export const studentLifeItems = [
  { title: "Sports", image: "sports" as const },
  { title: "Debate", image: "debate" as const },
  { title: "Cultural Activities", image: "culture" as const },
  { title: "Clubs", image: "clubs" as const },
  { title: "Excursions", image: "excursion" as const },
];

export const testimonials = [
  {
    quote:
      "Gateway gave our daughter more than excellent grades. It gave her confidence, discipline, and a genuine love for learning. We knew from our first visit that this was the right place.",
    name: "Mrs. Adwoa Mensah",
    role: "Parent, Primary Division",
    type: "parent" as const,
  },
  {
    quote:
      "The transition from Junior High to Trusted Gate High School felt seamless. The teachers know each student by name and push us to reach our full potential every single day.",
    name: "Kwame Asante",
    role: "SHS Student, Form 3",
    type: "student" as const,
  },
  {
    quote:
      "As a parent of three children across different levels, I appreciate how Gateway maintains consistent standards of excellence from preschool through senior high.",
    name: "Mr. Emmanuel Osei",
    role: "Parent",
    type: "parent" as const,
  },
  {
    quote:
      "Trusted Gate prepared me not just for university, but for life. The leadership opportunities and academic rigour set me apart from my peers.",
    name: "Ama Darko",
    role: "Alumni, Class of 2023",
    type: "student" as const,
  },
];

export const coreValues = [
  {
    title: "Excellence",
    description: "We pursue the highest standards in everything we do.",
  },
  {
    title: "Integrity",
    description: "Honesty and ethical conduct guide our community.",
  },
  {
    title: "Respect",
    description: "We honour every individual's dignity and worth.",
  },
  {
    title: "Innovation",
    description: "We embrace new ideas and forward-thinking approaches.",
  },
  {
    title: "Community",
    description: "We grow together as a family of learners and leaders.",
  },
];

export const leadership = [
  {
    name: "Dr. Grace Akuffo",
    role: "Director",
    bio: "Over 20 years of educational leadership across Ghana's top institutions.",
  },
  {
    name: "Mr. Samuel Boateng",
    role: "Head of Gateway School Complex",
    bio: "Passionate advocate for foundational education and child development.",
  },
  {
    name: "Mrs. Efua Nyarko",
    role: "Principal, Trusted Gate High School",
    bio: "Dedicated to academic rigour and university placement success.",
  },
];

export const timeline = [
  { year: "1999", event: "Gateway School Complex founded with Preschool and Primary." },
  { year: "2005", event: "Junior High School division established." },
  { year: "2010", event: "Trusted Gate High School launched as the senior division." },
  { year: "2015", event: "New science laboratories and ICT centre completed." },
  { year: "2020", event: "Expanded campus facilities and sports complex." },
  { year: "2024", event: "2,400+ students across all divisions." },
];

export const galleryCategories = [
  "All",
  "Campus",
  "Academics",
  "Sports",
  "Events",
  "Graduation",
  "Culture",
] as const;

export const galleryItems = [
  { src: "gallery", index: 0, category: "Graduation", title: "Valedictorian Address" },
  { src: "gallery", index: 1, category: "Graduation", title: "Awards Ceremony" },
  { src: "gallery", index: 2, category: "Academics", title: "Classroom Learning" },
  { src: "gallery", index: 3, category: "Graduation", title: "Graduation Day" },
  { src: "gallery", index: 4, category: "Culture", title: "Cultural Fashion Show" },
  { src: "gallery", index: 5, category: "Graduation", title: "Proud Graduates" },
  { src: "gallery", index: 6, category: "Campus", title: "School Grounds" },
  { src: "gallery", index: 7, category: "Campus", title: "Campus Courtyard" },
  { src: "gallery", index: 8, category: "Sports", title: "Table Tennis" },
];

export const newsArticles = [
  {
    id: 1,
    title: "Trusted Gate High School Achieves Outstanding WASSCE Results",
    excerpt:
      "Our senior students continue to set the standard with exceptional performance in the 2025 West African Senior School Certificate Examination.",
    date: "March 15, 2026",
    category: "Academics",
    featured: true,
  },
  {
    id: 2,
    title: "Gateway Opens New STEM Innovation Lab",
    excerpt:
      "State-of-the-art facilities now available for hands-on science and technology learning across all divisions.",
    date: "February 28, 2026",
    category: "Facilities",
    featured: false,
  },
  {
    id: 3,
    title: "Annual Inter-House Sports Competition",
    excerpt:
      "Students showcased athletic excellence and team spirit during our most competitive sports week yet.",
    date: "February 10, 2026",
    category: "Sports",
    featured: false,
  },
  {
    id: 4,
    title: "Admissions Open for 2026/2027 Academic Year",
    excerpt:
      "Limited places available across Preschool, Primary, JHS, and SHS. Book your school visit today.",
    date: "January 20, 2026",
    category: "Admissions",
    featured: false,
  },
];

export const upcomingEvents = [
  { title: "Open Day & Campus Tour", date: "June 21, 2026", time: "9:00 AM" },
  { title: "Parent-Teacher Conference", date: "July 5, 2026", time: "2:00 PM" },
  { title: "Cultural Heritage Week", date: "August 12, 2026", time: "All Day" },
];

export const adminNav = [
  { href: "/admin", label: "Dashboard", icon: "LayoutDashboard" },
  { href: "/admin/students", label: "Students", icon: "Users" },
  { href: "/admin/admissions", label: "Admissions", icon: "ClipboardList" },
  { href: "/admin/gallery", label: "Gallery", icon: "Image" },
  { href: "/admin/news", label: "News", icon: "Newspaper" },
  { href: "/admin/events", label: "Events", icon: "Calendar" },
  { href: "/admin/teachers", label: "Teachers", icon: "GraduationCap" },
  { href: "/admin/programs", label: "Programs", icon: "BookOpen" },
  { href: "/admin/testimonials", label: "Testimonials", icon: "MessageSquare" },
  { href: "/admin/content", label: "Website Content", icon: "FileText" },
  { href: "/admin/media", label: "Media Library", icon: "FolderOpen" },
  { href: "/admin/settings", label: "Settings", icon: "Settings" },
];
