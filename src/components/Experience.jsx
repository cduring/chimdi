import FadeSection from "./FadeSection";

const experiences = [
  {
    company: "Bentley Systems",
    role: "Software Developer Intern",
    period: "Jun 2026 – Aug 2026",
    location: "Toronto, ON",
    bullets: [
      "Expanded automated test coverage for Substation+, a cloud-based 2D/3D application for designing electrical substations, authoring TypeScript unit tests that brought eight core design classes to 97% coverage",
      "Diagnosed and resolved defects across the design application, tracing failures surfaced by new tests and QA back through the TypeScript codebase and shipping fixes ahead of release builds",
    ],
    tags: ["TypeScript", "Unit Testing", "Debugging"],
    current: false,
  },
  {
    company: "Hudson River Trading",
    role: "Inside HRT Software Engineering Participant",
    period: "May 2026",
    location: "New York City, NY",
    bullets: [
      "Selected as 1 of 16 second-year students for Inside HRT, Hudson River Trading's competitive three-day immersive program (Software Engineering track) exploring software engineering and quantitative research at a leading algorithmic trading firm",
    ],
    tags: ["Software Engineering", "Quantitative Research"],
    current: false,
  },
  {
    company: "Canonical Labs",
    link: "https://www.gocanonical.com/blog/shield-stripe-integration-guide",
    role: "Full Stack Software Engineer Co-op",
    period: "Jan 2026 – May 2026",
    location: "Toronto, ON",
    bullets: [
      "Built a full-stack Hosted Checkout Page end-to-end, developing a merchant configuration dashboard and Stripe-integrated UI in TypeScript and SvelteKit, and implementing FastAPI endpoints, SQLAlchemy queries, Alembic migrations, and a PostgreSQL backend in Python",
      "Engineered secure, enterprise-grade FinTech workflows by integrating the Stripe API with Canonical's Shield SDK, surfacing device and session-level metadata to Stripe Radar to improve fraud detection accuracy without impacting conversion rates",
    ],
    tags: [
      "TypeScript",
      "SvelteKit",
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "Stripe API",
    ],
    current: false,
  },
  {
    company: "Generis Group",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7368613675445784576/",
    role: "Web Developer Intern",
    period: "May 2025 – Aug 2025",
    location: "Toronto, ON",
    bullets: [
      "Developed and deployed an LLM-powered customer service chatbot – Genie – using Python, FastAPI, JavaScript, and OpenAI's API, improving user engagement on event websites and contributing to a 10% increase in access requests and a 5% rise in inbound sales",
      "Automated routine updates for 18+ event websites and microsites with scheduled scripts, and collaborated with team members to improve user experience and enhance SEO performance",
    ],
    tags: ["Python", "FastAPI", "JavaScript", "OpenAI", "SEO"],
    current: false,
  },
  {
    company: "Black Boys Code",
    role: "Lead STEM Instructor",
    period: "Nov 2024 – Present",
    location: "Waterloo, ON",
    bullets: [
      "Design and facilitate engaging STEM workshops inspiring curiosity and a passion for technology among 100+ students",
      "Collaborate with volunteers and coordinators to plan and execute events ensuring a seamless experience for all participants",
    ],
    tags: ["STEM Education", "Leadership", "Community"],
    current: true,
  },
];

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-28">
      <div className="mx-auto max-w-4xl">
        <FadeSection>
          <p className="mb-2 text-xs font-semibold tracking-widest text-blue-400 uppercase">
            Career
          </p>
          <h2 className="section-heading">Experience</h2>
          <div className="section-subline" />
        </FadeSection>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden absolute top-0 bottom-0 left-0 ml-3 w-px bg-gradient-to-b to-transparent from-blue-500/60 via-blue-500/20 md:block" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <FadeSection key={i}>
                <div className="relative md:pl-12">
                  {/* Timeline dot */}
                  <div className="hidden absolute left-3 top-2 justify-center items-center w-7 h-7 rounded-full border-2 border-blue-500 -translate-x-1/2 md:flex bg-navy-950">
                    <div
                      className={`w-2.5 h-2.5 rounded-full ${exp.current ? "bg-blue-400 animate-pulse" : "bg-blue-700"}`}
                    />
                  </div>

                  <div className="card">
                    <div className="flex flex-wrap gap-2 justify-between items-start mb-3">
                      <div>
                        <h3 className="text-lg font-bold text-white">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-medium text-blue-400">
                          {exp.link ? (
                            <a
                              href={exp.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:underline"
                            >
                              {exp.company}
                            </a>
                          ) : (
                            exp.company
                          )}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="font-mono text-xs text-gray-400">
                          {exp.period}
                        </span>
                        <p className="text-xs text-gray-500">{exp.location}</p>
                      </div>
                    </div>
                    <ul className="mb-4 space-y-2">
                      {exp.bullets.map((b, j) => (
                        <li
                          key={j}
                          className="flex gap-3 text-sm leading-relaxed text-gray-400"
                        >
                          <span className="flex-shrink-0 mt-1 text-blue-500">
                            ›
                          </span>
                          {b}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((t) => (
                        <span key={t} className="tag">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
