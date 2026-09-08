export type Credential = {
  id: string
  title: string
  issuer: string
  issuedOn: string
  issuedLabel: string
  url: string
  description: string
  skills: readonly string[]
}

export const ausCredential: Credential = {
  id: "aus-2026-credential",
  title: "Asian Undergraduate Symposium 2026",
  issuer: "National University of Singapore",
  issuedOn: "2026-09-01",
  issuedLabel: "1 September 2026",
  url: "https://credentials.nus.edu.sg/abec7249-cd93-444a-92df-8703576fa241#acc.XyK1EqRP",
  description:
    "Completed NUS College’s Communities in Action programme as a PSU delegate. The credential records learning in collaboration, leadership, communication, and responding to community challenges.",
  skills: [
    "Group Facilitation",
    "Leadership and Mentorship",
    "Team Dynamics Understanding",
    "Effective Communication",
    "Networking and Relationship Building",
    "Global Citizenship",
    "Cultural Competence and Sensitivity",
    "Critical Thinking and Problem Solving",
    "Event Planning and Execution",
    "Adaptability and Flexibility",
  ],
}
