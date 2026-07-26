import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import type { ProjectItem } from "@/lib/portfolio-data";

export function ProjectCard({ p, index = 0, showAll = false }: { p: ProjectItem; index?: number; showAll?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06 }}
      className="card-3d p-6 flex flex-col"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-[11px] font-bold uppercase tracking-widest text-primary">
          {p.tag}
        </span>
        <span className="text-xs text-accent2 font-semibold">{p.period}</span>
      </div>
      <h3 className="mt-3 text-xl font-bold text-accent">{p.title}</h3>
      <p className="mt-2 text-sm text-accent2 leading-relaxed">{p.description}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {p.tech.map((t) => (
          <span
            key={t}
            className="px-2.5 py-1 rounded-full bg-white text-[11px] font-semibold text-accent border border-border"
          >
            {t}
          </span>
        ))}
      </div>

      {showAll && (
        <ul className="mt-4 space-y-1.5 text-sm text-accent2">
          {p.highlights.map((h) => (
            <li key={h} className="flex gap-2">
              <span className="text-primary font-bold">›</span>
              <span>{h}</span>
            </li>
          ))}
        </ul>
      )}

      {(p.github || p.demo) && (
        <div className="mt-5 flex gap-2 pt-2">
          {p.demo && (
            <a
              href={p.demo}
              target="_blank"
              rel="noreferrer"
              className="btn-gradient rounded-full px-4 py-2 text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <FiExternalLink /> Demo
            </a>
          )}
          {p.github && (
            <a
              href={p.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full px-4 py-2 text-xs font-semibold bg-accent text-white inline-flex items-center gap-1.5"
            >
              <FiGithub /> GitHub
            </a>
          )}
        </div>
      )}
    </motion.div>
  );
}
