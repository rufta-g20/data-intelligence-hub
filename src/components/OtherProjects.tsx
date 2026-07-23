import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FolderOpen, Github, ExternalLink, Star } from "lucide-react";
import { otherProjects } from "../data/projects";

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

function Stagger({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={{ visible: { transition: { staggerChildren: 0.06, delayChildren: delay } } }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function OtherProjects() {
  return (
    <section className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal delay={0.1}>
          <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
            <FolderOpen size={22} className="text-primary" />
            Other Notable Projects
          </h3>
          <p className="text-foreground/50 text-sm mb-10">
            A collection of side projects, experiments, and open-source contributions.
          </p>
        </Reveal>

        {/* 3-column grid — 1 col mobile, 2 col tablet, 3 col desktop */}
        <Stagger>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {otherProjects.map((project, i) => (
              <StaggerItem key={i}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="group glass rounded-2xl p-5 hover:border-primary/20 hover:shadow-[0_0_25px_rgba(139,92,246,0.06)] transition-all duration-400 h-full flex flex-col"
                >
                  {/* Top row: folder icon + star count */}
                  <div className="flex items-center justify-between mb-4">
                    <FolderOpen size={20} className="text-primary group-hover:text-primary/80 transition-colors" />
                    {project.stars && (
                      <div className="flex items-center gap-1 text-foreground/40 text-xs">
                        <Star size={12} className="text-amber-400/70" />
                        <span>{project.stars}</span>
                      </div>
                    )}
                  </div>

                  {/* Title */}
                  <h4 className="text-white font-semibold group-hover:text-primary transition-colors mb-2">
                    {project.title}
                  </h4>

                  {/* Description */}
                  <p className="text-foreground/50 text-sm leading-relaxed mb-4 flex-1">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full bg-primary/5 border border-primary/10 text-primary text-[11px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Bottom links */}
                  <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-foreground/40 hover:text-primary text-xs transition-colors"
                        aria-label={`${project.title} GitHub repository`}
                      >
                        <Github size={14} />
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-foreground/40 hover:text-primary text-xs transition-colors ml-auto"
                        aria-label={`${project.title} live demo`}
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                    {!project.demo && !project.github && (
                      <span className="text-foreground/30 text-[11px] italic">Private repo</span>
                    )}
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </div>
        </Stagger>
      </div>
    </section>
  );
}