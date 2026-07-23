import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Github, ArrowRight, Code } from "lucide-react";
import { featuredProjects } from "../data/projects";

function SectionHeading({ num, title }: { num: string; title: string }) {
  return (
    <div className="flex items-center gap-4 mb-12">
      <span className="text-primary text-sm font-mono font-semibold tracking-widest">{num}</span>
      <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">{title}</h2>
      <div className="flex-1 h-px bg-gradient-to-r from-primary/40 to-transparent" />
    </div>
  );
}

function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading num="02" title="Projects" />
        </Reveal>

        {/* Featured projects — horizontal card layout */}
        <div className="grid md:grid-cols-3 gap-6">
          {featuredProjects.map((project, i) => (
            <Reveal key={project.title} delay={i * 0.12}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="group glass rounded-2xl p-6 sm:p-7 hover:border-primary/20 hover:shadow-[0_0_30px_rgba(139,92,246,0.08)] transition-all duration-500 h-full flex flex-col"
              >
                {/* Icon */}
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                  <Code size={20} />
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors mb-3">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-foreground/60 text-sm leading-relaxed mb-5 flex-1">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.slice(0, 5).map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-primary text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 5 && (
                    <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-foreground/50 text-xs font-medium">
                      +{project.tags.length - 5}
                    </span>
                  )}
                </div>

                {/* Links */}
                <div className="flex items-center gap-3 pt-3 border-t border-white/5">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-foreground/50 hover:text-primary text-xs font-medium transition-colors"
                    >
                      <Github size={14} />
                      Source
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-foreground/50 hover:text-primary text-xs font-medium transition-colors ml-auto"
                    >
                      <ExternalLink size={14} />
                      Live Demo
                      <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                    </a>
                  )}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}