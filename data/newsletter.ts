export interface NewsletterIssue
{
  id: number
  issue: string
  subtitle: string
  excerpt: string
}

export const newsletterIssues: NewsletterIssue[] =
[
  {
    id: 1,
    issue: "Issue 01",
    subtitle: "Our First Issue",
    excerpt: "The inaugural edition of the Cosmos Newsletter — science, discovery, and everything in between. Coming your way soon.",
  },
  {
    id: 2,
    issue: "Issue 02",
    subtitle: "Uncharted Territory",
    excerpt: "From black holes to quantum leaps — our second issue will take you deeper into the frontiers of modern science.",
  },
  {
    id: 3,
    issue: "Issue 03",
    subtitle: "Beyond the Horizon",
    excerpt: "Life at the extremes, the quantum frontier, and breakthroughs you haven't heard about yet. Stay tuned.",
  },
  {
    id: 4,
    issue: "Issue 04",
    subtitle: "The Next Chapter",
    excerpt: "More stories, more science, more Cosmos. Issue 04 is in the making — subscribe so you don't miss it.",
  },
]
