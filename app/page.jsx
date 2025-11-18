"use client";
import React, { useState, useEffect } from "react";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Download,
  Menu,
  X,
  Code2,
  Database,
  Server,
  Wrench,
  ChevronDown,
  MapPin,
  Languages,
  GraduationCap,
} from "lucide-react";

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.2 }
    );

    document.querySelectorAll("section[id]").forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const skills = {
    languages: ["Java", "Python", "JavaScript", "TypeScript", "C#", "C", "PHP"],
    frameworks: [
      "React",
      "Next.js",
      "Angular",
      "Spring Boot",
      ".NET",
      "FastAPI",
      "Flask",
      "Django",
    ],
    databases: ["MySQL", "PostgreSQL", "Oracle", "SQLite"],
    tools: [
      "Git",
      "Docker",
      "NGINX",
      "Jenkins",
      "Kafka",
      "Playwright",
      "Linux",
      "Odoo",
    ],
  };

  const projects = [
    {
      title: "DevCruiter",
      description:
        "Full-stack e-recruitment platform connecting recruiters and developers with job posting and candidate management.",
      tech: ["Spring Boot", "Next.js", "MySQL", "Java"],
      date: "Jul 2024",
      featured: true,
    },
    {
      title: "Face Recognition Attendance",
      description:
        "Real-time attendance system using AI face recognition from video streams with automatic logging.",
      tech: ["FastAPI", "React", "OpenCV", "Python"],
      date: "Jan 2025",
    },
    {
      title: "Notin",
      description:
        "Real-time note-taking platform with markdown editor, Supabase backend, and responsive UI.",
      tech: ["Next.js", "Supabase", "PostgreSQL", "shadcn/ui"],
      date: "Aug 2025",
    },
  ];

  const education = [
    {
      degree: "Master of Computer Science Engineering",
      institution: "University of Abdelmalik Essaadi",
      period: "Oct 2024 - Present",
      icon: "🎓",
    },
    {
      degree: "Bachelor of Computer Science and Mathematics",
      institution: "University of Abdelmalik Essaadi",
      period: "Sep 2021 - Aug 2024",
      icon: "📚",
    },
    {
      degree: "Baccalaureate of Physical Science",
      institution: "Charif El Idrissi High school",
      period: "Sep 2020 - Jul 2021",
      icon: "🔬",
    },
  ];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  return (
    <div className="bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100 min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-lg border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-linear-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            AR
          </div>

          <div className="hidden md:flex gap-8">
            {["home", "about", "skills", "projects", "contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`capitalize transition-colors ${
                  activeSection === item
                    ? "text-cyan-400"
                    : "text-slate-300 hover:text-cyan-400"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <button
            className="md:hidden text-cyan-400"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-slate-900 border-t border-cyan-500/20">
            {["home", "about", "skills", "projects", "contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="block w-full text-left px-6 py-3 capitalize hover:bg-slate-800 transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
      >
        <div className="absolute inset-0 bg-linear-to-br from-cyan-500/10 via-transparent to-purple-500/10"></div>

        <div className="max-w-7xl mx-auto px-6 text-center z-10">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-400 text-sm mb-4">
              Available for Opportunities
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-linear-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent animate-pulse">
            ABDELBARIE RAISSOUNI
          </h1>

          <div className="text-2xl md:text-4xl mb-4 text-slate-300">
            <span className="text-cyan-400">Full Stack Developer</span> |
            Backend | Frontend
          </div>

          <p className="text-lg text-slate-400 mb-8 max-w-2xl mx-auto">
            Final-year CS engineering student crafting innovative web solutions
            with modern technologies
          </p>

          <div className="flex flex-wrap gap-4 justify-center mb-8">
            <button
              onClick={() => scrollToSection("projects")}
              className="px-8 py-3 bg-linear-to-r from-cyan-500 to-blue-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
            >
              View Projects
            </button>
            <a
              href="mailto:raissouni.maroc@gmail.com"
              className="px-8 py-3 border-2 border-cyan-500 rounded-lg font-semibold hover:bg-cyan-500/10 transition-all flex items-center gap-2"
            >
              <Download size={20} />
              Contact Me
            </a>
          </div>

          <div className="flex gap-6 justify-center">
            <a
              href="https://github.com/rabdlbari"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <Github size={28} />
            </a>
            <a
              href="https://linkedin.com/in/abdelbarie-raissouni-403305250"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <Linkedin size={28} />
            </a>
            <a
              href="mailto:raissouni.maroc@gmail.com"
              className="text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <Mail size={28} />
            </a>
          </div>

          <button
            onClick={() => scrollToSection("about")}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-cyan-400"
          >
            <ChevronDown size={32} />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-linear-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            About Me
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div
              className={`bg-slate-900/50 backdrop-blur border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-500/50 transition-all transform ${
                isVisible.about
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: "0ms" }}
            >
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="text-cyan-400" size={24} />
                <h3 className="text-xl font-semibold">Location</h3>
              </div>
              <p className="text-slate-400">Tétouan, Morocco</p>
              <p className="text-slate-500 text-sm mt-2">
                Open to remote opportunities worldwide
              </p>
            </div>

            <div
              className={`bg-slate-900/50 backdrop-blur border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-500/50 transition-all transform ${
                isVisible.about
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: "100ms" }}
            >
              <div className="flex items-center gap-3 mb-4">
                <Languages className="text-purple-400" size={24} />
                <h3 className="text-xl font-semibold">Languages</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Arabic", "English", "French"].map((lang) => (
                  <span
                    key={lang}
                    className="px-3 py-1 bg-purple-500/10 border border-purple-500/30 rounded-full text-sm"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            <div
              className={`bg-slate-900/50 backdrop-blur border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-500/50 transition-all transform ${
                isVisible.about
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: "200ms" }}
            >
              <div className="flex items-center gap-3 mb-4">
                <GraduationCap className="text-blue-400" size={24} />
                <h3 className="text-xl font-semibold">Focus</h3>
              </div>
              <p className="text-slate-400">
                Backend, Frontend, Full Stack, DevOps
              </p>
              <p className="text-slate-500 text-sm mt-2">
                Versatile developer with comprehensive expertise
              </p>
            </div>
          </div>

          <div className="mt-12">
            <h3 className="text-2xl font-semibold mb-6 text-cyan-400">
              Education Timeline
            </h3>
            <div className="space-y-6">
              {education.map((edu, idx) => (
                <div
                  key={idx}
                  className={`flex gap-4 items-start transform transition-all ${
                    isVisible.about
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-10 opacity-0"
                  }`}
                  style={{ transitionDelay: `${idx * 100}ms` }}
                >
                  <div className="text-4xl">{edu.icon}</div>
                  <div className="flex-1 bg-slate-900/50 backdrop-blur border border-slate-700 rounded-lg p-4 hover:border-cyan-500/50 transition-all">
                    <h4 className="text-lg font-semibold text-cyan-400">
                      {edu.degree}
                    </h4>
                    <p className="text-slate-300">{edu.institution}</p>
                    <p className="text-slate-500 text-sm">{edu.period}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 bg-slate-950/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-linear-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Tech Arsenal
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div
              className={`transform transition-all ${
                isVisible.skills
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: "0ms" }}
            >
              <div className="flex items-center gap-3 mb-4">
                <Code2 className="text-cyan-400" size={28} />
                <h3 className="text-xl font-semibold">Languages</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.languages.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-lg text-sm hover:bg-cyan-500/20 transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div
              className={`transform transition-all ${
                isVisible.skills
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: "100ms" }}
            >
              <div className="flex items-center gap-3 mb-4">
                <Server className="text-purple-400" size={28} />
                <h3 className="text-xl font-semibold">Frameworks</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.frameworks.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-2 bg-purple-500/10 border border-purple-500/30 rounded-lg text-sm hover:bg-purple-500/20 transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div
              className={`transform transition-all ${
                isVisible.skills
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: "200ms" }}
            >
              <div className="flex items-center gap-3 mb-4">
                <Database className="text-blue-400" size={28} />
                <h3 className="text-xl font-semibold">Databases</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.databases.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-2 bg-blue-500/10 border border-blue-500/30 rounded-lg text-sm hover:bg-blue-500/20 transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div
              className={`transform transition-all ${
                isVisible.skills
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: "300ms" }}
            >
              <div className="flex items-center gap-3 mb-4">
                <Wrench className="text-green-400" size={28} />
                <h3 className="text-xl font-semibold">Tools & DevOps</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.tools.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-2 bg-green-500/10 border border-green-500/30 rounded-lg text-sm hover:bg-green-500/20 transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-linear-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className={`bg-slate-900/50 backdrop-blur border border-slate-700 rounded-xl p-6 hover:border-cyan-500/50 transition-all transform hover:-translate-y-2 ${
                  isVisible.projects
                    ? "translate-y-0 opacity-100"
                    : "translate-y-10 opacity-0"
                } ${project.featured ? "md:col-span-2 lg:col-span-2" : ""}`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                {project.featured && (
                  <span className="inline-block px-3 py-1 bg-linear-to-r from-cyan-500 to-purple-500 rounded-full text-xs font-semibold mb-3">
                    FEATURED
                  </span>
                )}

                <h3 className="text-2xl font-bold mb-3 text-cyan-400">
                  {project.title}
                </h3>
                <p className="text-slate-400 mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-slate-800 border border-slate-700 rounded text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-slate-500 text-sm">{project.date}</span>
                  <div className="flex gap-3">
                    <button className="text-cyan-400 hover:text-cyan-300 transition-colors">
                      <Github size={20} />
                    </button>
                    <button className="text-cyan-400 hover:text-cyan-300 transition-colors">
                      <ExternalLink size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-slate-950/50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 bg-linear-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Let's Connect
          </h2>
          <p className="text-slate-400 mb-12">
            Interested in working together or have a question? Feel free to
            reach out!
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <a
              href="mailto:raissouni.maroc@gmail.com"
              className="bg-slate-900/50 backdrop-blur border border-slate-700 rounded-xl p-6 hover:border-cyan-500/50 transition-all group"
            >
              <Mail
                className="mx-auto mb-3 text-cyan-400 group-hover:scale-110 transition-transform"
                size={32}
              />
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-slate-400 text-sm break-all">
                raissouni.maroc@gmail.com
              </p>
            </a>

            <a
              href="https://linkedin.com/in/abdelbarie-raissouni-403305250"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-900/50 backdrop-blur border border-slate-700 rounded-xl p-6 hover:border-cyan-500/50 transition-all group"
            >
              <Linkedin
                className="mx-auto mb-3 text-cyan-400 group-hover:scale-110 transition-transform"
                size={32}
              />
              <h3 className="font-semibold mb-2">LinkedIn</h3>
              <p className="text-slate-400 text-sm">Connect with me</p>
            </a>

            <a
              href="https://github.com/rabdlbari"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-900/50 backdrop-blur border border-slate-700 rounded-xl p-6 hover:border-cyan-500/50 transition-all group"
            >
              <Github
                className="mx-auto mb-3 text-cyan-400 group-hover:scale-110 transition-transform"
                size={32}
              />
              <h3 className="font-semibold mb-2">GitHub</h3>
              <p className="text-slate-400 text-sm">Check out my code</p>
            </a>
          </div>

          <div className="text-slate-500 text-sm">
            <p>Phone: +212 6-39092189</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-slate-500 mb-2">
            © 2025 Abdelbarie Raissouni. Built with React & Tailwind CSS
          </p>
          <button
            onClick={() => scrollToSection("home")}
            className="text-cyan-400 hover:text-cyan-300 transition-colors text-sm"
          >
            Back to top ↑
          </button>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
