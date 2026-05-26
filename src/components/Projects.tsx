import Image from "next/image";

const projects = [
  {
    title: "TitikBatik",
    subtitle: "Generative AI for Batik Motif Creation & Fashion Visualization",
    description:
      "A Generative AI platform that creates authentic batik motifs using Stable Diffusion and applies them to digital fashion designs. Features motif generation, seamless patterns, clothing visualization, video simulation, and high-resolution upscaling.",
    image: "/titikbatik.png",
    tags: ["Python", "FastAPI", "Stable Diffusion", "PyTorch", "ComfyUI"],
    role: "Project Leader",
    period: "Aug 2025 – Present",
    link: "https://pbl.polibatam.ac.id/pamerin/detail.php?title=pembuatan-model-ai-generatif-untuk-sintesis-motif-batik-nusantara-menggunakan-diffusion-dan-low-rank-adaptation&id=NDE3MA==&ta=Nw==&id_tim=NTQxNw==",
  },
  {
    title: "MyLodies",
    subtitle: "Web-Based Musical Instrument Rental Platform",
    description:
      "A full-featured web application for musical instrument rental with automated webhook-driven notifications, payment processing, and an AI chatbot. Built with Laravel and MySQL.",
    image: "/mylodies.png",
    tags: ["PHP", "Laravel", "MySQL", "Tailwind CSS", "JavaScript"],
    role: "Project Leader",
    period: "Feb 2025 – Jul 2025",
    link: "https://pbl.polibatam.ac.id/pamerin/detail.php?title=proyek-pembuatan-prototype-2b-pagi&id=MzU1Nw==&ta=Ng==&id_tim=NDUwNw==",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-white border-t border-[rgba(0,0,0,0.06)]">
      {/* Section header */}
      <div className="max-w-[980px] mx-auto px-6 pt-20 md:pt-[80px] pb-10 text-center">
        <h2
          className="text-[40px] md:text-[48px] font-semibold text-[#1d1d1f] leading-[1.1]"
          style={{ letterSpacing: "-0.3px" }}
        >
          Projects.
        </h2>
        <p className="mt-4 text-[21px] leading-[1.38] text-[#6e6e73] max-w-[600px] mx-auto">
          Real-world solutions combining AI, backend systems, and modern web
          technologies.
        </p>
      </div>

      {/* Project tiles */}
      <div className="max-w-[980px] mx-auto px-6 pb-20 md:pb-[80px] space-y-12">
        {projects.map((project) => (
          <div
            key={project.title}
            className="border border-[rgba(0,0,0,0.08)] rounded-[18px] overflow-hidden"
          >
            {/* Project image */}
            <div className="relative">
              <Image
                src={project.image}
                alt={`${project.title} preview`}
                width={980}
                height={550}
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Text content */}
            <div className="p-8 md:p-10">
              <p className="text-[14px] font-semibold text-[#6e6e73] tracking-[-0.224px] mb-2">
                {project.role} · {project.period}
              </p>
              <h3
                className="text-[28px] md:text-[34px] font-semibold text-[#1d1d1f] leading-[1.1]"
                style={{ letterSpacing: "-0.3px" }}
              >
                {project.title}
              </h3>
              <p className="mt-1 text-[17px] leading-[1.47] text-[#6e6e73]">
                {project.subtitle}
              </p>
              <p className="mt-4 text-[17px] leading-[1.47] text-[#6e6e73] max-w-[640px]">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-[14px] py-[6px] text-[12px] rounded-full bg-[rgba(0,0,0,0.04)] text-[#1d1d1f]/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <div className="mt-6">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[17px] text-[#0066cc] hover:underline"
                >
                  Learn more
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
