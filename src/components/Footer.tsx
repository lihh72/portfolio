export default function Footer() {
  return (
    <footer className="bg-white border-t border-[rgba(0,0,0,0.08)]">
      <div className="max-w-[980px] mx-auto px-6 py-5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-[12px] text-[#6e6e73] leading-[1.0] tracking-[-0.12px]">
            Copyright © {new Date().getFullYear()} M. Falih Hilmy. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/lihh72"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] text-[#6e6e73] hover:text-[#1d1d1f] transition-colors tracking-[-0.12px]"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/m-falih-hilmy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] text-[#6e6e73] hover:text-[#1d1d1f] transition-colors tracking-[-0.12px]"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
