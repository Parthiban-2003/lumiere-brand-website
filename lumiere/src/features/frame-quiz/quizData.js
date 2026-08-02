export const quizQuestions = [
  {
    id: 1,
    question: "What is the occasion for this frame?",
    options: ["Wedding / Anniversary", "Family Portrait", "Certificate / Award", "Art / Photography"]
  },
  {
    id: 2,
    question: "What is the primary color of your wall?",
    options: ["White / Cream", "Dark / Grey / Black", "Wood Texture / Beige", "Bold Color (Blue/Green)"]
  },
  {
    id: 3,
    question: "Which vibe matches your interior?",
    options: ["Classic & Royal (Gold)", "Modern & Minimal (Black/Silver)", "Rustic & Natural (Wood)", "Contemporary (Glass/LED)"]
  }
];

export const getRecommendation = (answers) => {
  const vibe = answers[2];
  if (vibe.includes("Classic")) return { finish: "24K Gold", mat: "Classic White", name: "The Royal Heritage" };
  if (vibe.includes("Modern")) return { finish: "Matte Black", mat: "Deep Black", name: "The Minimalist" };
  if (vibe.includes("Rustic")) return { finish: "Natural Walnut", mat: "Cream", name: "The Artisan" };
  return { finish: "Brushed Silver", mat: "Classic White", name: "The Contemporary" };
};