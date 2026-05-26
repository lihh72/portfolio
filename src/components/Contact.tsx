const contactLinks = [
  {
    label: "Email",
    value: "faihilmy@gmail.com",
    href: "mailto:faihilmy@gmail.com",
  },
  {
    label: "Phone",
    value: "+62 878-8607-6715",
    href: "tel:+6287886076715",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/m-falih-hilmy",
    href: "https://linkedin.com/in/m-falih-hilmy",
  },
  {
    label: "GitHub",
    value: "github.com/lihh72",
    href: "https://github.com/lihh72",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-white border-t border-[rgba(0,0,0,0.06)]">
      <div className="max-w-[980px] mx-auto px-6 py-20 md:py-[80px]">
        <div className="text-center mb-14">
          <h2
            className="text-[40px] md:text-[48px] font-semibold text-[#1d1d1f] leading-[1.1]"
            style={{ letterSpacing: "-0.3px" }}
          >
            Get in touch.
          </h2>
          <p className="mt-4 text-[21px] leading-[1.38] text-[#6e6e73] max-w-[600px] mx-auto">
            Open to discussing new projects, creative ideas, or opportunities to
            be part of something great.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 max-w-[680px] mx-auto">
          {contactLinks.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              target={contact.href.startsWith("http") ? "_blank" : undefined}
              rel={
                contact.href.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              className="border border-[rgba(0,0,0,0.08)] rounded-[18px] p-6 hover:border-[rgba(0,0,0,0.2)] transition-colors group"
            >
              <div className="text-[12px] text-[#6e6e73] uppercase tracking-[0.5px] mb-1">
                {contact.label}
              </div>
              <div className="text-[17px] font-semibold text-[#1d1d1f] group-hover:text-[#0066cc] transition-colors truncate">
                {contact.value}
              </div>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <a
            href="mailto:faihilmy@gmail.com"
            className="inline-block px-[22px] py-[11px] bg-[#0066cc] text-white text-[17px] rounded-full transition-transform active:scale-95 hover:bg-[#0071e3]"
          >
            Send me an email
          </a>
        </div>
      </div>
    </section>
  );
}
