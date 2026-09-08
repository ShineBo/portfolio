export type Experience = {
  role: string
  organization: string
  type: string
  period: string
  description: string
  highlights: string[]
}

export const experiences: Experience[] = [
  {
    role: "Student Researcher — Flower Classification Project",
    organization: "Myanmar Institute of Theology · Liberal Arts Program",
    type: "Credit-bearing Academic Internship",
    period: "Jan – Jul 2025",
    description:
      "Completed a supervised machine-learning project as a graded internship subject in the Computer Science degree, earning academic internship credit. The work covered image-data preparation, transfer-learning model development, evaluation, documentation, and a small interface for testing predictions.",
    highlights: [
      "Prepared and organized image data across five flower categories using a repeatable workflow",
      "Trained, evaluated, and compared a MobileNetV2 transfer-learning workflow",
      "Documented results and built a Streamlit interface to validate predictions with test inputs",
    ],
  },
  {
    role: "Family Business Assistant | Freelance PC Builder & PC/Camera Reseller",
    organization: "Family business support and self-employed work",
    type: "Operations, Freelance & Customer Experience",
    period: "Jan 2022 – Jul 2024",
    description:
      "Combined two concurrent responsibilities: supporting daily family-business operations and independently buying, building, and reselling PCs alongside cameras and lenses.",
    highlights: [
      "Listened to customer needs, clarified budgets and constraints, and coordinated orders, deliveries, prices, cash handling, and expense tracking",
      "Independently sourced and resold PCs, components, cameras, and lenses while evaluating product condition, suitability, and compatibility where applicable",
      "Built and tested custom PCs, diagnosed faults systematically, communicated trade-offs, and followed through with delivery and basic after-sales support",
    ],
  },
  {
    role: "Logistics & Delegate Servicing Team Member",
    organization: "AIESEC in Myanmar",
    type: "Volunteer Experience",
    period: "Feb 2022 – Jan 2023",
    description:
      "Supported youth-led events connected to the UN Sustainable Development Goals through logistics, delegate servicing, coordination, and on-site problem-solving.",
    highlights: [
      "Helped plan and deliver participant-facing operations with clear hand-offs across functions",
      "Listened to delegate needs and communicated updates before and during activities",
      "Adapted priorities when on-site requirements changed while supporting the wider team",
    ],
  },
]
