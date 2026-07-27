import { motion } from "framer-motion";
import { EXPERIENCE, EDUCATION } from "@/lib/portfolio-data";

export function Experience() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24">
      <div className="text-center">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-gradient">
          Experience & Education
        </h2>
        <p className="mt-4 text-accent2 max-w-2xl mx-auto">
          Two active internships, one freelance studio co-founded, one AI/ML degree in progress.
        </p>
      </div>

      {/* Work Experience — full bullets */}
      <div className="mt-14 space-y-8">
        <h3 className="text-xl font-bold text-accent">Work</h3>
        {EXPERIENCE.map((e, i) => (
          <motion.div
            key={e.company}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="card-3d p-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <div className="font-bold text-accent text-lg">{e.role}</div>
                <div className="text-primary font-semibold mt-0.5">{e.company}</div>
              </div>
              <span className="text-xs font-semibold text-accent2 whitespace-nowrap">
                {e.period} · {e.location}
              </span>
            </div>
            {"points" in e && Array.isArray(e.points) && (
              <ul className="mt-4 space-y-2">
                {(e.points as string[]).map((pt, idx) => (
                  <li key={idx} className="flex gap-3 text-sm leading-relaxed text-accent2">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        ))}
      </div>

      {/* Education */}
      <div className="mt-14">
        <h3 className="text-xl font-bold text-accent mb-4">Education</h3>
        <div className="space-y-4">
          {EDUCATION.map((e, i) => (
            <motion.div
              key={e.title}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="card-3d p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-bold text-accent">{e.title}</div>
                  <div className="text-primary font-semibold mt-0.5">{e.org}</div>
                </div>
                <span className="text-xs font-semibold text-accent2 whitespace-nowrap">
                  {e.period}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
