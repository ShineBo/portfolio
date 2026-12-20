export type AcademicGroup = {
  title: string
  items: string[]
}

export type Education = {
  degree: string
  school: string
  faculty?: string
  program?: string
  location: string
  status: string
  period: string
  completionNote?: string
  gpa?: string
  gpaPeriod?: string
  description: string
  highlights: string[]
  courseworkLabel: string
  courseworkGroups: AcademicGroup[]
  source: {
    label: string
    url: string
  }
  project?: { slug: string; label: string }
  distinction?: {
    title: string
    detail: string
    url: string
    linkLabel?: string
  }
}

export const education: Education[] = [
  {
    degree: "Bachelor of Science in Computer Science",
    school: "Myanmar Institute of Theology",
    program: "Liberal Arts Program",
    location: "Yangon, Myanmar",
    status: "Graduated",
    period: "2021 – 2025",
    completionNote: "Degree awarded November 2025 · 123-credit programme",
    gpa: "3.74/4.00",
    description:
      "A Computer Science degree shaped by a broad liberal-arts education. Alongside software and computing foundations, the program developed my awareness of people, society, ethics, culture, and the contexts in which technology is used.",
    highlights: [
      "Completed software engineering, data structures and algorithms, system analysis and design, and ICT project management",
      "Interdisciplinary study across society, rights, ethics, religion, communication, and wellbeing",
      "Graded academic internship and final project, alongside a human-centred liberal-arts foundation",
    ],
    courseworkLabel: "Selected coursework completed",
    courseworkGroups: [
      {
        title: "Software & application development",
        items: [
          "Software Engineering",
          "Data Structures and Algorithms",
          "System Analysis and Design",
          "ICT Project Management",
          "Python and Java Programming",
          "Web System Development",
          "Mobile Development",
          "Artificial Intelligence",
        ],
      },
      {
        title: "Systems, databases & networks",
        items: [
          "System Administration",
          "Operating Systems",
          "Database Theory",
          "Database Management Systems",
          "Introduction to Networking",
          "Advanced Networking",
          "ICT Security",
        ],
      },
      {
        title: "Language, communication & wellbeing",
        items: ["Korean 1 and 2", "English", "Introduction to Counselling", "Individual Difference and Personality", "Wellbeing"],
      },
      {
        title: "Society, rights & civic life",
        items: [
          "Civic Education",
          "Gender Studies",
          "Social Studies",
          "Human Rights",
          "Peace Education",
          "You and Your World",
          "Environmental Pollutions and Community Solutions",
        ],
      },
      {
        title: "Religion, ethics & culture",
        items: [
          "World Religion",
          "Ethics",
          "Religion and Society",
          "Introduction to Christianity",
          "Music Appreciation",
        ],
      },
      {
        title: "Business & foundations",
        items: ["Management", "Introduction to Economics", "Introduction to IT"],
      },
    ],
    source: {
      label: "MIT Bachelor of Arts / Science curriculum",
      url: "https://www.mit.edu.mm/bachelor-of-arts-science/",
    },
  },
  {
    degree: "Bachelor of Engineering (Digital Engineering), International Program",
    school: "Prince of Songkla University, Phuket Campus",
    faculty: "College of Computing",
    location: "Phuket, Thailand",
    status: "Year 3 · Semester 1 completed",
    period: "2024 – Present",
    completionNote: "Expected graduation 2028 · Full-year curriculum internship in Year 4 after Year 3 ends around May 2027",
    gpa: "4.00/4.00",
    gpaPeriod: "2024 & 2025",
    description:
      "I completed the Software Engineering module in the first semester of Year 3. For my final project, I took a file-sharing system from requirements and interface design through implementation and recovery testing. The 120-credit degree also covers automation, connected systems and cybersecurity.",
    highlights: [
      "Modelled access rules, designed service boundaries and verified how the system handles conflicting edits",
      "Project-based study across software, networks, security, computer architecture, electronics, and IoT",
      "International collaboration, English-language presentations, and student leadership",
    ],
    courseworkLabel: "Relevant study and project areas",
    courseworkGroups: [
      {
        title: "Year 3, Semester 1 · Software Engineering module completed",
        items: ["Software Requirements and Modeling", "Software Architecture and Design", "Software Verification and Validation"],
      },
      {
        title: "Year 3, Semester 1 · Other courses completed",
        items: ["Project Management", "Seminar", "Art Creation Using Touch Typing", "Living in a Diverse Society", "English 4 Skills"],
      },
      {
        title: "Software & product",
        items: [
          "Computer Programming",
          "Website Design and Development",
          "Design Thinking and UI/UX",
          "Software Engineering",
          "Project Management and Quality Assurance",
        ],
      },
      {
        title: "Systems & connected technology",
        items: [
          "Computer Architecture and Operating Systems",
          "Electronics and Internet of Things",
          "Digital Engineering project work",
        ],
      },
      {
        title: "Networks & security",
        items: [
          "Data Communications and Networking",
          "Network and Security",
          "Cybersecurity Fundamentals",
          "Cryptography Fundamentals",
        ],
      },
    ],
    source: {
      label: "Current Digital Engineering curriculum",
      url: "https://www.computing.psu.ac.th/en/b-eng-digital-engineer-international-program/",
    },
    project: { slug: "cloud-storage", label: "Explore my Software Engineering final project" },
    distinction: {
      title: "Outstanding Academic Performance Awards",
      detail: "Academic years 2024 and 2025 · GPA 4.00/4.00 in both years",
      url: "https://computing.psu.ac.th/th/27931/",
      linkLabel: "Official 2024 award announcement",
    },
  },
]
