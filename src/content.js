// All the words on the site live here. Edit this file to update the portfolio.

export const profile = {
  name: "Joy Aruku",
  role: "Backend Software Engineer (Java, Spring Boot)",
  description:
    "Backend engineer in Lagos building secure registration, approval and certificate systems in Java and Spring Boot, including Nigeria's drone registration platform.",
  headline: "I build the systems that register, approve and certify.",
  intro:
    "I’m Joy Aruku, a backend engineer working in Java and Spring Boot. At Axendit I build and maintain the platform the Nigerian Civil Aviation Authority uses to register drones. I also write and deploy Solidity smart contracts.",
  availability: "Based in Lagos, Nigeria. Open to remote roles and to relocating.",
  email: "joy.gold13@gmail.com",
  phone: "+234 806 235 6261",
  linkedin: "https://www.linkedin.com/in/joy-aruku-a23361195/",
  github: "https://github.com/Dev-JoyA",
  cv: "/Joy-Aruku-CV.pdf",
};

export const projects = [
  {
    name: "NCAA drone registration platform",
    context: "Axendit, for the Nigerian Civil Aviation Authority",
    stack: "Java, Spring Boot",
    summary:
      "The platform where drone owners register their aircraft, get approval, pay and receive a certificate. I build new features, maintain the backend and resolve production issues.",
    points: [
      "Added a NANO category for drones under 250 g, with its own response model and a zero-fee registration flow, leaving the rest of the journey unchanged.",
      "Tested it end to end in Postman, from sign-up and admin approval through invoicing, payment review and certificate download.",
    ],
    links: [{ label: "Visit the platform", href: "https://rpas.ncaa.gov.ng/" }],
  },
  {
    name: "School management system",
    context: "Schema design and service architecture",
    stack: "Java, Spring Boot, SQL Server, Kafka, OpenFeign, Eureka, Keycloak",
    summary:
      "A microservices system covering assessments, payments and results for schools.",
    points: [
      "Designed a 64-table schema across 11 services, covering assessment models, payment reconciliation and result approval.",
      "Contribute to the service architecture: messaging, service discovery, the API gateway and OAuth2 sign-in.",
    ],
  },
  {
    name: "Certificate infrastructure",
    context: "Axendit, for a client organisation",
    stack: "Java, C-View, Windows Server, Active Directory, IIS, SQL Server",
    summary:
      "Work on both sides of digital certificates: running the platform that manages them, and writing the code that checks them.",
    points: [
      "Led Axendit’s first deployment of C-View, a certificate management platform, from checking prerequisites to configuring HTTPS. I rehearsed it first in a local Hyper-V lab.",
      "Built a backend application that verifies certificates against revocation lists (CRLs).",
    ],
  },
  {
    name: "NCAA complaint management platform",
    context: "Axendit, for the NCAA Consumer Protection Department",
    stack: "Java, Spring Boot",
    summary:
      "The backend for handling consumer complaints in Nigerian aviation. I work on it as part of the backend team.",
    points: [
      "Reviewed the production workflow and recommended a longer resolution window, so staff have time to resolve complaints and deadlines are still tracked.",
    ],
  },
  {
    name: "Pick-n-Get",
    context: "Web3 recycling platform",
    stack: "Solidity, Next.js, TypeScript",
    summary:
      "A platform that rewards people with tokens for recycling their waste. I worked on the smart contracts, payment integration and APIs.",
    points: [],
    links: [{ label: "Visit Pick-n-Get", href: "https://pick-n-get-fe.vercel.app/" }],
  },
];

export const earlierProjects = [
  {
    name: "Food truck ordering",
    text: "Spring Boot backend with Google Cloud and Paystack, and a React frontend built from Figma designs.",
    links: [
      { label: "Backend code", href: "https://github.com/Dev-JoyA/live-project-backend-foodtruck" },
      { label: "Frontend code", href: "https://github.com/Dev-JoyA/live-project-frontend-foodtruck-frontend" },
    ],
  },
  {
    name: "Skool LMS",
    text: "Learning management system built with a team in JavaScript and Express.js.",
    links: [{ label: "Visit Skool LMS", href: "https://skool-lms-client.onrender.com/" }],
  },
  {
    name: "CleanHub",
    text: "Booking platform connecting cleaners with clients, built with a team in JavaScript and Express.js.",
    links: [{ label: "Visit CleanHub", href: "https://cleanhub-khzq.onrender.com/" }],
  },
];

export const openSource = [
  {
    name: "Creative Commons",
    text: "Improved the dashboard across Creative Commons websites, with code merged on three sites. The work included accessibility fixes and moving LegalDB to the current design system.",
    links: [
      { label: "Accessibility fixes", href: "https://github.com/creativecommons/ccos-website-source/pull/822" },
      { label: "LegalDB header", href: "https://github.com/creativecommons/legaldb/pull/222" },
    ],
  },
  {
    name: "Wikimedia Commons",
    text: "Built an “export selected files” feature for Cat-a-lot, a tool editors use to organise files, and worked through the maintainers’ review.",
    links: [{ label: "Task T388123", href: "https://phabricator.wikimedia.org/T388123" }],
  },
  {
    name: "YOCaml",
    text: "Wrote a plugin that adds Liquid templates to this OCaml static site generator, with end-to-end tests.",
    links: [{ label: "Liquid plugin", href: "https://github.com/xhtmlboi/yocaml/pull/101" }],
  },
  {
    name: "Wikipedia claim verifier",
    text: "Built an app that checks the claims made in Wikipedia articles.",
    links: [],
  },
];

export const experience = [
  {
    role: "Software Developer",
    company: "Axendit Nigeria",
    dates: "May 2024 to present",
    points: [
      "Build, maintain and extend the NCAA drone registration platform across registration, approval, invoicing and certificate issuance.",
      "Sole backend developer for Axendit Academy, an internal learning and certification platform.",
      "Developed SOAP APIs that connect enterprise applications.",
      "Mentored teams at the French Tech Summit NGN 2026 AI × Web3 Developers Challenge as one of three Axendit mentors. Helped prepare the starter project and unblocked teams on wallet integration.",
    ],
  },
  {
    role: "Full-Stack Software Engineer",
    company: "Decagon Institute",
    dates: "October 2023 to May 2024",
    points: [
      "Integrated Google Cloud services and payment gateways, sustaining 99.9% uptime across payment processing and authentication.",
      "Turned Figma designs into responsive React interfaces and shipped regular updates that improved application performance and scalability by 30%.",
    ],
  },
];

export const education = [
  { name: "Web3Bridge", text: "Solidity and smart contract development", dates: "2025" },
  { name: "Decagon Institute", text: "Backend development and software engineering leadership", dates: "2023" },
  { name: "Moshood Abiola Polytechnic", text: "Higher National Diploma", dates: "2015" },
  { name: "SCRUMstudy", text: "Scrum Fundamentals Certified" },
];

export const skills = [
  { name: "Languages", items: "Java, JavaScript, TypeScript, PHP, Solidity, SQL" },
  { name: "Backend", items: "Spring Boot, Laravel, Node.js, Express.js, NestJS, REST and SOAP APIs" },
  { name: "Microservices", items: "Kafka, OpenFeign, Eureka, API Gateway" },
  { name: "Databases", items: "PostgreSQL, MySQL, SQL Server, MongoDB, Redis, schema design" },
  { name: "Security", items: "PKI, certificate lifecycle management, HTTPS certificates, OAuth2, JWT" },
  { name: "Infrastructure", items: "Windows Server, Active Directory, DNS, IIS, Hyper-V" },
  { name: "Web3", items: "Smart contract development and deployment, token standards, governance contracts, wallet integration" },
  { name: "Frontend", items: "React, Next.js, HTML, CSS" },
];
