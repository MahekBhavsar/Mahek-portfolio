// ─────────────────────────────────────────────────────────────
// Single source of truth for all portfolio text content.
// Edit the values here — components just read from this file.
// ─────────────────────────────────────────────────────────────

export const personal = {
  name: "Mahek Bhavsar",
  fullName: "Mahek Sandeep Bhavsar",
  initials: "MB",
  roles: [
    "Frontend Developer",
    "Backend Developer",
    "React Developer",
    "Angular Developer",
  ],
  tagline:
    "I create digital experiences through creative thinking and full-stack development. From polished React and Angular interfaces to reliable Java, Node.js and MongoDB-powered services, I build applications that solve real problems.",
  bioParagraphs: [
    "Hi, I'm Mahek Bhavsar, a passionate software developer and BCA graduate with a strong interest in frontend development, modern web technologies, and creating intuitive digital experiences.",
    "I have professional experience as an Associate Programmer at Uffizio Technology Pvt. Ltd., and hands-on frontend development experience through my Angular internship at TAG97, where I worked with Angular, TypeScript, reusable components, routing, responsive interfaces, and collaborative development workflows.",
    "My technical skill set includes React.js, Angular, JavaScript, HTML, CSS, Java, PHP, MongoDB, MySQL, and foundational MERN stack concepts. I enjoy transforming ideas into responsive, user-friendly applications while continuously improving my problem-solving, design, and development skills.",
    "Beyond development, I have maintained a strong academic record, securing first rank in my college across all six completed BCA semesters with an SGPA above 9.0. I also co-contributed to an international research paper on AI-driven consumer behavior prediction, strengthening my analytical thinking, teamwork, and research skills.",
    "I believe great software combines thoughtful design, clean code, and meaningful functionality. My goal is to keep learning, take on challenging problems, and build digital solutions that create real value.",
  ],
  email: "mahek.bhavsar29@gmail.com",
  linkedin: "https://linkedin.com/in/mahek-bhavsar",
  github: "https://github.com/MahekBhavsar",
  resumeUrl: "/resume.pdf",
};

export const stats = [
  { label: "Months of Professional Experience", value: 7, suffix: "+" },
  { label: "CGPA (out of 10)", value: 9.3, suffix: "" },
  { label: "Major Projects Built", value: 3, suffix: "" },
  { label: "Internship Completed", value: 1, suffix: "" },
];

export const skills = {
  frontend: ["React", "Angular", "JavaScript", "HTML5", "CSS3"],
  backend: ["Java", "Node.js / Express", "PHP"],
  database: ["SQL / MySQL", "MongoDB"],
  tools: ["Git & GitHub", "VS Code", "Power BI"],
  soft: [
    "Communication",
    "Team Leadership",
    "Problem Solving",
    "Adaptability",
    "Time Management",
    "Quick Learner",
    "UI/UX Design",
  ],
};

export const experience = [
  {
    role: "Associate Programmer",
    company: "Uffizio Technology Pvt. Ltd.",
    period: "March 2026 — Present",
    duration: "~7 months",
    current: true,
    tech: ["JavaScript", "Java"],
    points: [
      "Developing and maintaining live tracking and live streaming features for a GPS fleet-management platform.",
      "Building real-time, data-heavy UI in JavaScript backed by Java services.",
      "Collaborating with the team using agile workflows to ship reliable, maintainable code.",
    ],
  },
  {
    role: "Angular Frontend Intern",
    company: "TAG97",
    period: "Dec 2025 — Jan 2026",
    duration: "120 hours",
    current: false,
    tech: ["Angular", "Git & GitHub"],
    points: [
      "Developed and maintained frontend modules using Angular, covering components, data binding, services, routing and reusable, responsive UI.",
      "Built the complete frontend for an Online Internship Management System, focusing on usability and performance.",
      "Led a small frontend team — coordinated task distribution and reviewed code for quality and consistency.",
      "Collaborated in an Agile environment using Git for version control and team collaboration.",
    ],
  },
];

export const achievements = [
  {
    type: "Research",
    title:
      "Published & presented an international research paper — \"From Data to Decisions: AI's Role in Predicting Consumer Behavior\"",
    meta: "Pathway of Progress — AFTBIS-2025 Conference, Valsad (pp. 410–422), under the guidance of Dr. Snehal K. Joshi",
  },
  {
    type: "Certification",
    title: "Certifications (Great Learning)",
    meta: "Object-Oriented Programming (OOP) Concepts · SQL · AI in Digital Marketing",
  },
  {
    type: "School",
    title: "Ranked 1st in School — HSC (12th Grade)",
    meta: "Gujarat Board · 89%",
  },
  {
    type: "School",
    title: "SSC (10th Grade)",
    meta: "Gujarat Board · 88%",
  },
];

export const education = {
  degree: "Bachelor of Computer Applications (BCA)",
  institute:
    "Dolat Usha Institute of Applied Sciences & Dhiru-Sarla Institute of Management & Commerce, Valsad",
  university: "Veer Narmad South Gujarat University",
  cgpa: 9.3,
  percentage: 93,
  classObtained: "First Class with Distinction",
  highlight: "Topper — 1st Rank in all 3 years",
  semesters: [
    { sem: "Sem 1", sgpa: 9.0 },
    { sem: "Sem 2", sgpa: 9.0 },
    { sem: "Sem 3", sgpa: 9.45 },
    { sem: "Sem 4", sgpa: 9.27 },
    { sem: "Sem 5", sgpa: 9.45 },
    { sem: "Sem 6", sgpa: 9.64 },
  ],
};

export const projects = [
  {
    kind: "Full-stack system",
    title: "Nagar Palika Property Tax Payment System",
    description:
      "A full-stack system for a Municipal Authority (Nagarpalika) to automate property tax assessment, calculation and bill generation — built in two parallel stacks: MERN (React, Node.js/Express, MongoDB) and PHP/MySQL.",
    tech: ["React", "Node.js", "MongoDB", "PHP", "MySQL"],
  },
  {
    kind: "Full-stack system",
    title: "Employee Leave Management System",
    description:
      "A full-stack system for employees to apply for leave and track approval status, with manager-side views for approving/rejecting requests and monitoring leave balances.",
    tech: ["Angular", "Java", "MongoDB"],
  },
  {
    kind: "Web application",
    title: "College Timetable Management System",
    description:
      "An application to generate and manage class timetables for departments and faculty, reducing scheduling conflicts and giving students a clear, up-to-date view of their schedule.",
    tech: ["React", "SQL"],
  },
];
