import { ExternalLink, Github, Download } from "lucide-react"

const projects = [

   {
      title: "MovieHub – AI Movie Discovery & Recommendation Hub",
      description:
        "MovieHub is a full-stack AI-powered movie discovery platform for exploring movies and TV series, getting personalized recommendations, and interacting with an AI movie assistant.",
      tags: ["JavaScript", "React js", "Node js", "Express js", "MongoDB"],
      githubUrl: "https://github.com/jeyagurubalaji/MovieHub-MovieRecommendationHub",
      liveUrl: "https://moviehub03.vercel.app",
   },
  {
    title: "FarukFashion-Web",
    description:
      "Full-stack e-commerce web platform for bags featuring product catalog filtering, search, shopping cart with GST calculation, and Razorpay. Provides an admin dashboard for managing products, stock, orders, customers, and promotional offers.",
    tags: ["JavaScript", "React js", "Node js", "Express js", "MongoDB"],
    githubUrl: "https://github.com/jeyagurubalaji/FarukFashion-E-Commerce-Web",
    liveUrl: "https://farukfashion01.vercel.app",
  },
  {
      title: "NewsNow – Worldwide News Aggregator",
      description:
        "Built and deployed a real-time global news aggregator featuring country-specific headlines, category filtering, search, and personalized article bookmarking. Implemented account registration, sign-in, Google sign-in, and OTP-based password recovery alongside multi-language translation. Added text-to-speech story playback, QR code sharing, and reliable cloud database connectivity for live access.",
      tags: ["React", "Express.js", "MongoDB", "Node.js"],
      githubUrl: "https://github.com/jeyagurubalaji/NewsNow-WorldWide-NewsAggregator",
      liveUrl: "https://newsnow-aggregator.vercel.app",
  },
  {
    title: "True Detective – FakeNewsDetector",
    description:
      "A multi-modal fact-checking engine supporting real-time news claim verification, live web search corroboration, automated OCR image and video frame analysis, clickbait sensationalism metering, Developed SHAP-style model explainability dashboards displaying top token weights alongside downloadable PDF audit reporting.",
    tags: ["Python", "Scikit-learn", "Streamlit", "PyTesseract"],
    githubUrl: "https://github.com/jeyagurubalaji/TrueDetective-FakeNewsDetector",
    liveUrlRender: "https://truedetective-kw11.onrender.com",
    liveUrlStreamlit: "https://truedetective.streamlit.app",
  },
]

export default function ProjectsSection() {
  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 text-sm font-mono tracking-widest uppercase text-primary">
          Projects
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
          Selected work
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Hands-on projects showcasing skills in full stack, machine learning,
          and software engineering.
        </p>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group flex flex-col rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
            >
              <h3 className="text-lg font-semibold text-foreground">
                {project.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-border pt-5">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
                    aria-label={`GitHub repository for ${project.title}`}
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                )}
                {project.liveUrlRender && (
                  <a
                    href={project.liveUrlRender}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
                    aria-label={`Render live app for ${project.title}`}
                  >
                    <ExternalLink className="h-4 w-4" />
                    Render
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
                    aria-label={`Live demo for ${project.title}`}
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                )}
                {project.liveUrlStreamlit && (
                  <a
                    href={project.liveUrlStreamlit}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
                    aria-label={`Streamlit app for ${project.title}`}
                  >
                    <ExternalLink className="h-4 w-4" />
                    Streamlit
                  </a>
                )}
                {project.apkUrl && (
                  <a
                    href={project.apkUrl}
                    download
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
                    aria-label={`Download APK for ${project.title}`}
                  >
                    <Download className="h-4 w-4" />
                    APK
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}