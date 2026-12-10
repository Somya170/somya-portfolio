import { Briefcase } from "lucide-react";
import companyKsolves from "@/assets/company-ksolves.png";
import companyYash from "@/assets/company-yash.png";
import yipsilionit from "@/assets/imagee.png";
import companyigtr from "@/assets/igtr.png";

const experiences = [
  {
    company: "Ksolves India Limited",
    role: "Junior Software Engineer",
    duration: "Sept 2026 – Present",
    skills: ["Python", "LangChain", "LangGraph", "Chainlit", "Agentic AI", "LLMs"],
    description: "Working on agentic AI systems and AI automation solutions. Designing real-world agent workflows using LangChain and LangGraph, with multi-step, stateful flows and tool orchestration. Developing end-to-end applications, including conversational interfaces in Chainlit, to automate business processes for the client.",
    logo: companyKsolves,
    wideLogo: true,
  },
  {
    company: "YASH Technologies",
    role: "AI Solutions Intern",
    duration: "Feb 2026 – Aug 2026",
    skills: ["Python", "Computer Vision", "Machine Learning", "Anomaly Detection", "NVIDIA Jetson"],
    description: "Researched and developed AI-integrated Visual Inspection Systems and predictive maintenance techniques for industrial IoT. Applied Machine Learning models (Regression, Anomaly Detection) and Computer Vision to analyze real-time sensor data for early fault detection. Exploring NVIDIA Jetson edge computing for industrial safety and automated pattern recognition.",
    logo: companyYash,
    wideLogo: true,
  },
  {
    company: "Elektraboost Technologies Pvt. Ltd.",
    role: "AI/ML Intern",
    duration: "May 2025 – July 2025",
    skills: ["Python", "PyTorch", "Transformers", "OpenCV", "Pandas"],
    description: "Applied Python and deep learning (Transformers) to optimize Battery Management Systems. Built robust ETL pipelines and improved model accuracy for time-series sensor data. Explored computer vision and LLMs to solve real-world engineering challenges.",
    logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-b9F1jUjXN9XBlDbzcjYMfLHo4C4wwe.png",
    logoAlt: "Elektraboost Technologies logo",
    wideLogo: true,
    zoomLogo: true,
  },

  {
    company: "Ypsilon IT Solutions",
    role: "Software Engineer Intern (Java)",
    duration: "Dec 2023 – Feb 2024",
    skills: ["Java", "MVC", "CRUD", "JDBC", "REST API"],
    description: "Developed a Java-based Bus Booking System, strengthening backend and database integration skills using Java, JDBC, MySQL, HTML, and CSS.",
    logo: yipsilionit,
  },
  {
    company: "Indo-German Tool Room",
    role: "Software Engineer Intern (Java)",
    duration: "July 2023 – Aug 2023",
    skills: ["Java", "JDBC", "MySQL", "HTML5", "CSS"],
    description: "Acquired core Java skills with hands-on experience in OOP principles and built basic applications using control structures, arrays, and exception handling.",
    logo: companyigtr,
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-4 md:px-8 border-b border-border/50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <div className="inline-block bg-card border border-primary/30 rounded-lg px-6 py-3 mb-4">
            <h2 className="text-3xl md:text-4xl font-bold font-mono">
              <span className="text-primary">$</span> <span className="text-foreground">ls</span> <span className="text-accent">-la /experience/</span>
            </h2>
          </div>
          <p className="text-muted-foreground font-mono ml-2"><span className="text-accent">→</span> Building expertise through hands-on industry experience</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="group bg-card border border-border rounded-lg p-6 hover:border-primary hover:bg-card/80 transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Company Logo */}
              <div className="flex items-center justify-center mb-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-lg blur opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                  {exp.logo ? (
                    <div className={`relative h-20 overflow-hidden rounded-lg border border-border ${exp.wideLogo ? "w-32" : "w-20"}`}>
                      <img
                        src={exp.logo}
                        alt={exp.logoAlt || `${exp.company} logo`}
                        className={`h-full w-full ${exp.wideLogo ? "object-contain bg-background" : "object-cover"} ${exp.zoomLogo ? "scale-[1.7]" : ""}`}
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div className="relative w-20 h-20 rounded-lg border border-border bg-background flex items-center justify-center" aria-hidden="true">
                      <Briefcase className="w-8 h-8 text-primary" />
                    </div>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <Briefcase className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-lg text-foreground">{exp.role}</h3>
                    <p className="text-sm text-muted-foreground">{exp.company}</p>
                  </div>
                </div>

                <p className="text-sm text-accent font-medium">{exp.duration}</p>
                
                <p className="text-sm text-muted-foreground leading-relaxed">{exp.description}</p>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {exp.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-2 py-1 bg-primary/10 text-primary text-xs rounded border border-primary/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
