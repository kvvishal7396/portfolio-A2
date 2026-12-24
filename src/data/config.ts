const config = {
  title:
    "Venkata Vishaleswar Reddy Kandula | WorldQuant Explorer & Developer",
  description: {
    long: "Portfolio of Venkata Vishaleswar Reddy Kandula — undergraduate student at Newton School of Technology, Bangalore, building quantitative research engines for WorldQuant BRAIN, AI developer tools like CodeLens, and interactive CS visualizations.",
    short:
      "Venkata Vishaleswar Reddy Kandula — CS undergraduate at NST Bangalore exploring quantitative finance, WorldQuant BRAIN, and AI tools.",
  },
  keywords: [
    "Venkata Vishaleswar Reddy Kandula",
    "Vishal",
    "portfolio",
    "WorldQuant",
    "WorldQuant BRAIN",
    "quantitative finance",
    "alpha research",
    "Newton School of Technology",
    "Bangalore",
    "CodeLens",
    "LLM Pipeline Explorer",
    "AlgoScope",
    "Digital Detective",
    "Python",
    "TypeScript",
    "Next.js",
    "3D portfolio",
  ],
  author: "Venkata Vishaleswar Reddy Kandula",
  // hero line; reused as Person.description + llms.txt summary
  tagline: "CS Undergrad @ NST Bangalore · WorldQuant Explorer & Builder",
  email: "kvvishal7396@gmail.com",
  site: "https://portfolio-a2-hazel.vercel.app",

  // for github stars button
  githubUsername: "kvvishal7396",
  githubRepo: "codelens",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  portfoliosHere: "",
  social: {
    twitter: "",
    linkedin: "https://www.linkedin.com/in/kv-vishaleswar-reddy-8b683a432/",
    instagram: "",
    facebook: "",
    github: "https://github.com/kvvishal7396",
  },
};
export { config };
