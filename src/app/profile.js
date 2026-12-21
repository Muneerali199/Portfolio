// Single place for profile data and links. Used by the UI and by SEO metadata.

export const siteConfig = {
  name: "Muneer Ali",
  // Live domain. Set NEXT_PUBLIC_SITE_URL to override it for preview deployments.
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://muneerali.com"
  ).replace(/\/$/, ""),
  title: "Muneer Ali | AI & Full-Stack Developer",
  shortTitle: "Muneer Ali",
  description:
    "Portfolio of Muneer Ali (Muneerali199) — AI and full-stack developer from Delhi, India, and content creator with 17.5K+ followers on Instagram. Open source contributor and builder of AI-first web apps.",
  keywords: [
    "Muneer Ali",
    "Muneerali199",
    "muneer.exec",
    "Muneer Ali portfolio",
    "AI developer Delhi",
    "full stack developer India",
    "Next.js developer",
    "React developer",
    "Three.js portfolio",
    "content creator",
    "open source contributor",
  ],
  location: "Delhi, India",
  jobTitle: "AI & Full-Stack Developer and Content Creator",
  avatar: "/muneer-ali.jpg",
  ogImage: "/og-image.jpg",
};

// Real numbers from the GitHub API (api.github.com/users/Muneerali199), read on Dec 21, 2026.
export const githubProfile = {
  username: "Muneerali199",
  name: "Muneer Ali",
  url: "https://github.com/Muneerali199",
  avatar: "https://avatars.githubusercontent.com/u/186174121?v=4",
  bio: "Open Source Contributor @google-deepmind @nvidia | Triageur @aossie-org | AI & Full-Stack",
  publicRepos: 283,
  originalRepos: 131,
  forkedRepos: 152,
  followers: 93,
  following: 54,
  stars: 226,
  joinedYear: 2024,
  statsUpdated: "December 2026",
};

// Details shared by the user. Instagram does not give a public follower count without login.
export const instagramProfile = {
  handle: "muneer.exec",
  url: "https://www.instagram.com/muneer.exec/",
  role: "Content Creator",
  followers: "17.5K",
  followersFull: "17,500+",
};

export const socialLinks = {
  github: githubProfile.url,
  instagram: instagramProfile.url,
  linkedin: "https://www.linkedin.com/in/muneer-ali",
  twitter: "https://www.x.com/Muneerali100",
  youtube: "https://www.youtube.com/@muneerali199",
};
