export default function Hero() {
  return (
    <section className="bg-white pt-[44px]">
      <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center">
        <h1
          className="text-[40px] md:text-[56px] font-semibold text-[#1d1d1f] tracking-[-0.5px] leading-[1.07] animate-fade-in-up opacity-0"
        >
          M. Falih Hilmy
        </h1>

        <p
          className="mt-4 text-[21px] md:text-[28px] font-normal leading-[1.14] text-[#1d1d1f] max-w-[680px] animate-fade-in-up opacity-0 delay-100"
          style={{ letterSpacing: "0.196px" }}
        >
          AI Engineer & Full-Stack Developer
        </p>

        <p className="mt-6 text-[17px] leading-[1.47] text-[#6e6e73] max-w-[600px] animate-fade-in-up opacity-0 delay-200">
          Building intelligent systems that bridge cutting-edge AI with
          real-world applications. Specializing in Generative AI, diffusion
          models, and scalable backend architectures.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 animate-fade-in-up opacity-0 delay-300">
          <a
            href="#projects"
            className="px-[22px] py-[11px] bg-[#0066cc] text-white text-[17px] rounded-full transition-transform active:scale-95 hover:bg-[#0071e3]"
          >
            View my work
          </a>
          <a
            href="#contact"
            className="px-[22px] py-[11px] text-[#0066cc] text-[17px] rounded-full border border-[#0066cc]/30 hover:border-[#0066cc] transition-colors"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
