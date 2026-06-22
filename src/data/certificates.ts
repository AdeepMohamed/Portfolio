export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  verifyUrl: string;
  description?: string;
}

export const certificates: Certificate[] = [
  {
    id: "intern-1",
    title: "Artificial Intelligence by using Microcontrollers",
    issuer: "CSIR-Central Electrochemical Research Institute (CSIR-CECRI)",
    date: "Jan 19 - 23, 2026",
    image: "/csir_cecri_certificate.jpg",
    verifyUrl: "https://www.linkedin.com/in/adeepmohamed/",
    description: "Completed a hands-on internship at CSIR-CECRI focused on integrating AI models with embedded microcontroller systems. Covered real-time inference, sensor data processing, and IoT-driven AI deployment."
  },
  {
    id: "intern-2",
    title: "Diving into World of Data",
    issuer: "I.T. Vedant",
    date: "Jun 4, 2026",
    image: "/diving_into_world_of_data_certificate.jpg",
    verifyUrl: "https://www.linkedin.com/in/adeepmohamed/",
    description: "Completed a structured learning program covering core Data Science concepts including data wrangling, exploratory data analysis, SQL, and data storytelling with Python-based visualization tools."
  },
  {
    id: "itv-excel",
    title: "Advanced Excel",
    issuer: "I.T. Vedant",
    date: "Jun 4, 2026",
    image: "/advanced_excel_certificate.jpg",
    verifyUrl: "https://www.linkedin.com/in/adeepmohamed/",
    description: "Mastered advanced spreadsheet capabilities including logical functions, complex data manipulation, pivot tables, data visualization, and automated dashboard layouts for business reporting."
  },
  {
    id: "itv-pb",
    title: "Profile Building",
    issuer: "I.T. Vedant",
    date: "Jun 4, 2026",
    image: "/profile_building_certificate.jpg",
    verifyUrl: "https://www.linkedin.com/in/adeepmohamed/",
    description: "Completed professional profile building training focusing on career optimization, professional networking, resume formulation, and industry-readiness strategies."
  },
  {
    id: "intern-3",
    title: "Full Stack Web Development",
    issuer: "Pantech eLearning Pvt. Ltd.",
    date: "May 24, 2025 - Jun 8, 2025",
    image: "/pantech_web_development.png",
    verifyUrl: "https://www.linkedin.com/in/adeepmohamed/",
    description: "Completed a 15-day intensive Internship on Full Stack Web Development at Pantech eLearning. Built responsive web interfaces, integrated server-side logic, and worked with databases to deliver production-ready applications."
  },
  {
    id: "aicte-uhv",
    title: "Universal Human Values",
    issuer: "All India Council for Technical Education (AICTE)",
    date: "Feb 3 - 8, 2025",
    image: "/universal_human_values_certificate.jpg",
    verifyUrl: "https://www.linkedin.com/in/adeepmohamed/",
    description: "Certificate of Participation for successfully completing the 6-day Online Students' Workshop on the theme \"Universal Human Values\" organized by AICTE. Covered value-based education, ethical frameworks, and holistic human development."
  }
];
