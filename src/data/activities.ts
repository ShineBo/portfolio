import { ausCredential, type Credential } from "@/data/credentials"

export type ActivitySource = {
  label: string
  url: string
}

export type Activity = {
  title: string
  organization: string
  category: string
  period: string
  location?: string
  description: string
  highlights: string[]
  sources?: ActivitySource[]
  featured?: boolean
  credential?: Credential
}

export const activityHours = { recorded: 230, required: 100 } as const

export const activityStats = [
  { value: activityHours.recorded, label: "Recorded PSU activity hours" },
  { value: activityHours.required, label: "Hours required for graduation" },
  { value: `${(activityHours.recorded / activityHours.required).toFixed(1)}×`, label: "The standard requirement" },
]

export const activities: Activity[] = [
  {
    title: "Committee Member, Media & Communication Department",
    organization: "AUS Fellows Society (AFS)",
    category: "International Committee",
    period: "2026 – Present",
    description:
      "After representing PSU Phuket at the Asian Undergraduate Symposium in Singapore, I joined the Media & Communication Department of the AUS Fellows Society.",
    highlights: [],
    featured: true,
  },
  {
    title: "PSU Delegate — Asian Undergraduate Symposium 2026",
    organization: "NUS College · ASEAN University Network Summer Camp",
    category: "International Program",
    period: "6–18 Jul 2026",
    location: "Singapore",
    description:
      "Represented Prince of Songkla University at NUS College’s two-week ‘Communities in Action’ symposium, joining undergraduates from across Asia for academic and intercultural exchange.",
    highlights: [
      "Practised group facilitation, communication, and collaborative problem-solving around community challenges",
      "Explored sustainability and innovation, heritage and culture, and inclusivity and resilience",
      "Represented PSU’s College of Computing in an international cohort",
    ],
    credential: ausCredential,
    sources: [
      {
        label: "Official PSU selection notice",
        url: "https://mobility.psu.ac.th/api/files/24/",
      },
      {
        label: "NUS College program",
        url: "https://nuscollege.nus.edu.sg/event/asian-undergraduate-symposium-2026/",
      },
    ],
    featured: true,
  },
  {
    title: "President",
    organization: "PSU Phuket International Student Club",
    category: "Student Leadership",
    period: "Jun 2026 – Present",
    location: "Phuket, Thailand",
    description:
      "Serving as club president is my main student-leadership commitment: helping international students connect, participate confidently, and feel represented while coordinating people and shared responsibilities across cultures.",
    highlights: [
      "Listen to and represent international-student perspectives while communicating across different backgrounds",
      "Plan and coordinate club activities with students and university stakeholders, keeping responsibilities and next steps clear",
      "Practise inclusive leadership, teamwork, prioritization, adaptability, and reliable follow-through while helping create a welcoming community",
    ],
    sources: [
      {
        label: "PSU Phuket International Student Club",
        url: "https://www.psu.ac.th/phuket/11694/",
      },
    ],
    featured: true,
  },
  {
    title: "JASSO-Supported Participant — Asia Design Global Workshop 2025",
    organization: "2025 SIT–PSU Student Exchange Program to Tokyo",
    category: "Global Project-Based Learning",
    period: "31 Jul – 7 Aug 2025",
    location: "Shibaura Institute of Technology · Tokyo, Japan",
    description:
      "Selected as one of PSU’s participating Digital Engineering students for a multinational design workshop and short-term exchange hosted by Shibaura Institute of Technology.",
    highlights: [
      "Collaborated in a multicultural team through ideation, field research, and proposal development",
      "Took part in interim review, model development, and final presentation work",
      "Received support through Japan’s JASSO short-term study scholarship program",
    ],
    sources: [
      {
        label: "Official PSU participant announcement",
        url: "https://computing.psu.ac.th/th/27878/",
      },
      {
        label: "SIT 2025 global PBL program",
        url: "https://www.shibaura-it.ac.jp/en/study/other/program_2025.html",
      },
    ],
    featured: true,
  },
  {
    title: "Cross-Cultural Data Analysis & Visualization Workshops",
    organization:
      "PSU Phuket with Shibaura Institute of Technology, Sojo University, Osaka Metropolitan University & Shunan University",
    category: "International Workshop",
    period: "2024 & 2025",
    location: "PSU Phuket · Thailand",
    description:
      "Participated in two short-term exchange workshops with students from Japanese partner universities, combining data work, English-language collaboration, and cultural exchange.",
    highlights: [
      "2024: SIT–SOJO–OMU workshop, 29 Oct–1 Nov",
      "2025: SIT–Sojo–OMU–Shunan workshop, 15–19 Sep",
      "Practised data analysis, visualization, presentation, and cross-cultural teamwork",
    ],
    sources: [
      {
        label: "2024 official workshop report",
        url: "https://www.computing.psu.ac.th/en/9467/coc-and-fte-psu-phuket-organized-the-student-exchange-program-on-data-science-and-digital-technology-collaborated-with-universities-from-japan/",
      },
      {
        label: "2025 official workshop page",
        url: "https://computing.psu.ac.th/th/27781/",
      },
    ],
    featured: true,
  },
  {
    title: "Supporting Actor & Video Editor",
    organization: "One Billion Rising · Myanmar Institute of Theology",
    category: "Creative Advocacy",
    period: "Undergraduate project",
    location: "Yangon, Myanmar",
    description:
      "Contributed on camera and in post-production to a campus creative campaign supporting gender equality and an end to gender-based violence.",
    highlights: [
      "Performed in a supporting role for the campaign video",
      "Edited the final video and supported the project’s visual storytelling",
      "Combined creative production with a social-impact message",
    ],
    sources: [
      {
        label: "One Billion Rising project page",
        url: "https://www.onebillionrising.org/65545/myanmar-institute-of-theology-rising/",
      },
    ],
  },
  {
    title: "Guest Speaker — ‘Youth & Mental Health’ Podcast",
    organization: "AIESEC in Myanmar · World Mental Health Day",
    category: "Public Speaking",
    period: "Oct 2023",
    location: "Myanmar",
    description:
      "Joined an AIESEC podcast as a guest speaker to share a youth perspective on mental health, awareness, and the importance of supportive conversations.",
    highlights: [
      "Prepared and communicated personal perspectives for a public audience",
      "Contributed to a youth-led World Mental Health Day conversation",
      "Strengthened empathetic communication and speaking confidence",
    ],
  },
  {
    title: "Youth Community Volunteer",
    organization: "Local youth community initiatives",
    category: "Community Service",
    period: "Ongoing",
    location: "Myanmar",
    description:
      "Volunteer support for local youth-led activities and community initiatives, including informal and unrecorded contributions outside formal university programs.",
    highlights: [
      "Supported community activities where practical help was needed",
      "Worked alongside other young volunteers and local participants",
      "Continued contributing beyond activities captured in formal records",
    ],
  },
]

export const featuredActivities = activities
  .filter((item) => item.featured)
  .sort((a, b) => Number(b.category === "Student Leadership") - Number(a.category === "Student Leadership"))
