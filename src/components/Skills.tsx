const skillCategories = [
  {
    title: "AI & Machine Learning",
    color: "#7c3aed",
    bgColor: "#f5f3ff",
    skills: [
      { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "PyTorch", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg" },
      { name: "TensorFlow", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
      { name: "FastAPI", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
    ],
  },
  {
    title: "Backend Development",
    color: "#059669",
    bgColor: "#ecfdf5",
    skills: [
      { name: "PHP", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
      { name: "Laravel", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg" },
      { name: "Go", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original-wordmark.svg" },
      { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    ],
  },
  {
    title: "Frontend & Web",
    color: "#0284c7",
    bgColor: "#f0f9ff",
    skills: [
      { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { name: "TypeScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
      { name: "Tailwind", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
      { name: "HTML/CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    ],
  },
  {
    title: "Database & DevOps",
    color: "#dc2626",
    bgColor: "#fef2f2",
    skills: [
      { name: "MySQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
      { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
      { name: "Linux", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" },
      { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="bg-white border-t border-[rgba(0,0,0,0.06)]">
      <div className="max-w-[980px] mx-auto px-6 py-20 md:py-[80px]">
        <div className="text-center mb-14">
          <h2
            className="text-[40px] md:text-[48px] font-semibold text-[#1d1d1f] leading-[1.1]"
            style={{ letterSpacing: "-0.3px" }}
          >
            Skills.
          </h2>
          <p className="mt-4 text-[21px] leading-[1.38] text-[#6e6e73] max-w-[600px] mx-auto">
            Technologies I work with every day.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="rounded-[18px] p-8"
              style={{ backgroundColor: category.bgColor }}
            >
              <h3
                className="text-[21px] font-semibold mb-6 leading-[1.19]"
                style={{ color: category.color }}
              >
                {category.title}
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-3 bg-white rounded-[12px] px-4 py-3"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={skill.logo}
                      alt={skill.name}
                      className="w-7 h-7"
                    />
                    <span className="text-[14px] font-medium text-[#1d1d1f]">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
