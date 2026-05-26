export default function About() {
  return (
    <section id="about" className="bg-white border-t border-[rgba(0,0,0,0.06)]">
      <div className="max-w-[980px] mx-auto px-6 py-20 md:py-[80px]">
        <div className="text-center mb-12">
          <h2
            className="text-[40px] md:text-[48px] font-semibold text-[#1d1d1f] leading-[1.1]"
            style={{ letterSpacing: "-0.3px" }}
          >
            About me.
          </h2>
        </div>

        <div className="max-w-[720px] mx-auto">
          <p className="text-[21px] leading-[1.38] text-[#1d1d1f] font-normal text-center mb-8">
            Information Technology student at Politeknik Negeri Batam,
            specializing in Artificial Intelligence. Passionate about building
            intelligent systems that solve real problems.
          </p>

          <div className="space-y-5 text-[17px] leading-[1.47] text-[#6e6e73]">
            <p>
              My focus lies in AI automation systems — from Generative AI and
              diffusion models to intelligent backend workflows that power
              real-world applications. I build scalable systems that integrate
              AI-driven automation to improve efficiency and enhance user
              experience.
            </p>
            <p>
              As a Project Leader in multiple Project-Based Learning initiatives,
              I&apos;ve led teams through the full development lifecycle:
              requirement analysis, system design, implementation, testing, and
              deployment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
