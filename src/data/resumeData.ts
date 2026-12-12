import type { ResumeData } from "../Components/Resume";

export const resumeDataMap: Record<string, ResumeData> = {
  "marvin-mosico": {
    name: "Marvin Mosico",
    title: "Full Stack Web Developer",
    avatarUrl: "/img/image-logo.jpeg",
    contact: {
      email: "marvinmosicoo@gmail.com",
      phone: "09517567826",
      address: "Caloocan City",
      website: "marvinmosico.vercel.app",
      linkedin: "linkedin.com/in/marvin-mosico-0b1467210",
    },
    profile:
      "Full Stack Web Developer with hands-on experience in designing, developing, and maintaining scalable web applications. Proficient in modern frontend and backend technologies, with a strong focus on performance, usability, and clean code practices. Skilled in provisioning and hardening Linux servers and deploying applications to production. Adept at collaborating with cross-functional teams to deliver high-quality solutions aligned with business objectives.",
    skills: {
      frontend: [
        "React",
        "React Native(Expo)",
        "Next.js / TypeScript",
        "JavaScript",
        "HTML / CSS / Tailwind",
        "jQuery",
      ],
      backend: ["PHP (Laravel), CodeIgniter", "Python (FastAPI)", "PostgreSQL","MySQL","Node.js","Express.js"],
      devops: [
        "Linux Server Setup and Administration",
        "Linux Command Line",
        "Server Hardening (Basic and Advanced)",
        "Application Deployment",
        "Docker",
        "CloudPanel",
        "cPanel",
      ],
      tools: [
        "Adobe Photoshop",
        "REST APIs",
        "Responsive Design",
        "Version Control (Git)",
        "N8N Automation",
        "Claude Code / ChatGPT"
      ],
    },
    experience: [
      {
        company: "Digits Trading Corp",
        role: "Full Stack Web Developer",
        time: "2022 - Present",
        bullets: [
          "Developed and maintained full-stack web applications, improving system performance and scalability.",
          "Collaborated with designers and developers to deliver functional and visually appealing applications.",
          "Built strong working relationships across teams, enhancing collaboration and project delivery.",
          "Mentored junior team members and contributed to improving team productivity.",
          "Followed best practices in coding standards and framework usage.",
        ],
      },
      {
        company: "Rex Group of Companies",
        role: "Full Stack Web Developer",
        time: "2021 - 2022",
        bullets: [
          "Developed dynamic web applications using PHP, JavaScript, and jQuery.",
          "Implemented responsive and user-friendly UI components using HTML, CSS, and JavaScript.",
          "Collaborated with designers and developers to deliver functional and visually appealing applications.",
          "Ensured application performance, scalability, and reliability through efficient coding practices.",
        ],
      },
    ],
    education: [
      {
        degree: "Bachelor of Science in Information Technology (BSIT)",
        school: "City of Malabon University",
        time: "2017 - 2020",
      },
      {
        degree: "Vocational Course in Computer Science",
        school: "Access Computer College",
        time: "2016 - 2017",
      },
    ],
    awards: [],
    languages: [],
  },
};
