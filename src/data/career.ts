// Keep recruitment timing here so the homepage, About, and Contact stay aligned.
export const careerAvailability = {
  status: "Seeking a 2027 co-op in Thailand",
  introduction:
    "I’m based in Phuket and applying now for a PSU Cooperative Education placement anywhere in Thailand.",
  opportunities:
    "I’m interested in software engineering placements across Thailand, especially in full-stack and backend development. I’m also open to related Digital Engineering roles.",
  milestones: [
    {
      id: "early",
      timing: "May 2027",
      title: "Possible early start",
      shortDescription: "Once Year 3 ends, if possible",
      description:
        "I finish Year 3 in May. If your team can accommodate an early start, I’d like to join as soon as the semester ends.",
    },
    {
      id: "curriculum",
      timing: "August 2027",
      title: "Cooperative Education",
      shortDescription: "Year 4, Semesters 1 and 2",
      description:
        "Year 4 begins in August. My study plan includes Cooperative Education 1 in Semester 1 and Cooperative Education 2 in Semester 2.",
    },
    {
      id: "graduation",
      timing: "2028",
      title: "Expected graduation",
      shortDescription: "B.Eng. · Digital Engineering",
      description:
        "I expect to complete my Digital Engineering degree at Prince of Songkla University, Phuket Campus.",
    },
  ],
} as const
