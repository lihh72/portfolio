const experiences = [
  {
    period: "Aug 2025 – Present",
    title: "Project Leader — TitikBatik",
    organization: "Politeknik Negeri Batam · Project-Based Learning",
    description:
      "Leading a Generative AI initiative focused on batik motif creation and digital fashion visualization using Stable Diffusion and FastAPI.",
    color: "#7c3aed",
    bgColor: "#f5f3ff",
  },
  {
    period: "Feb 2025 – Jul 2025",
    title: "Project Leader — MyLodies",
    organization: "Politeknik Negeri Batam · Project-Based Learning",
    description:
      "Led the development of a web-based musical instrument rental platform with webhook-driven automation and notification management.",
    color: "#0284c7",
    bgColor: "#f0f9ff",
  },
  {
    period: "Sept 2024 – Present",
    title: "Student — D3 Information Technology",
    organization: "Politeknik Negeri Batam · AI Specialization",
    description:
      "Pursuing a Diploma 3 in Information Technology with specialization in Artificial Intelligence.",
    color: "#059669",
    bgColor: "#ecfdf5",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="bg-white border-t border-[rgba(0,0,0,0.06)]">
      <div className="max-w-[980px] mx-auto px-6 py-20 md:py-[80px]">
        <div className="text-center mb-14">
          <h2
            className="text-[40px] md:text-[48px] font-semibold text-[#1d1d1f] leading-[1.1]"
            style={{ letterSpacing: "-0.3px" }}
          >
            Experience.
          </h2>
          <p className="mt-4 text-[21px] leading-[1.38] text-[#6e6e73] max-w-[600px] mx-auto">
            My journey in technology and leadership.
          </p>
        </div>

        <div className="space-y-5 max-w-[720px] mx-auto">
          {experiences.map((exp) => (
            <div
              key={exp.title}
              className="rounded-[18px] p-8"
              style={{ backgroundColor: exp.bgColor }}
            >
              <span
                className="text-[12px] font-semibold uppercase tracking-[0.5px]"
                style={{ color: exp.color }}
              >
                {exp.period}
              </span>

              <h3 className="text-[21px] font-semibold text-[#1d1d1f] leading-[1.19] mt-2">
                {exp.title}
              </h3>
              <p className="text-[14px] text-[#6e6e73] mt-1 leading-[1.43]">
                {exp.organization}
              </p>
              <p className="text-[17px] text-[#6e6e73] mt-4 leading-[1.47]">
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
