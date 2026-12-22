export type AcademicGroup = {
  title: string
  items: string[]
}

export const psuProgress = {
  cumulativeGpa: "4.00/4.00",
  credits: 91,
  semesters: 5,
  latest: {
    period: "Year 3, Semester 1",
    term: "1/2569",
    gpa: "4.00/4.00",
    credits: 21,
  },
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
  progress?: typeof psuProgress
  description: string
  highlights: string[]
  courseworkLabel: string
  courseworkGroups: AcademicGroup[]
  source: {
    label: string
    url: string
  }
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
    status: "Year 3",
    period: "2024 – Present",
    completionNote: "Cooperative Education in both semesters of Year 4, beginning August 2027 · Expected graduation in 2028",
    gpa: psuProgress.cumulativeGpa,
    progress: psuProgress,
    description:
      "I chose the Software Engineering track within this 120-credit program. Alongside software development, I study how networks, hardware and security affect the systems we build.",
    highlights: [
      "Turning software requirements into designs and tests, with coursework in project planning and quality assurance",
      "Practical work with electronics, automation and connected devices",
      "Presenting technical ideas in English and working with people from different cultural backgrounds",
    ],
    courseworkLabel: "Selected coursework completed",
    courseworkGroups: [
      {
        title: "Software engineering",
        items: ["Software Requirements and Modeling", "Software Architecture and Design", "Software Verification and Validation", "Project Management and Quality Assurance"],
      },
      {
        title: "Programming & design",
        items: [
          "Computer Programming",
          "Website Design and Development",
          "Design Thinking and UI/UX",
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
      {
        title: "Communication & presentations",
        items: ["Seminar", "English for Intermediate Listening and Speaking", "English for Intermediate Reading and Writing"],
      },
      {
        title: "Arts & society",
        items: ["Art Creation Using Touch Typing", "Living in a Diverse Society", "Computer Ethics and Laws", "Sustainable Future"],
      },
    ],
    source: {
      label: "Current Digital Engineering curriculum",
      url: "https://www.computing.psu.ac.th/en/b-eng-digital-engineer-international-program/",
    },
    distinction: {
      title: "Outstanding Academic Performance Awards",
      detail: "Academic years 2024 and 2025 · GPA 4.00/4.00 in both years",
      url: "https://computing.psu.ac.th/th/27931/",
      linkLabel: "Official 2024 award announcement",
    },
  },
]
