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

      <div className="mt-14 grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-xl font-bold text-accent mb-4">Work</h3>
          <div className="space-y-4">
            {EXPERIENCE.map((e, i) => (
              <motion.div
                key={e.company}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="card-3d p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="font-bold text-accent">{e.role}</div>
                    <div className="text-primary font-semibold mt-0.5">{e.company}</div>
                  </div>
                  <span className="text-xs font-semibold text-accent2 whitespace-nowrap">
                    {e.period}
                  </span>
                </div>
                <div className="text-sm text-accent2 mt-2">{e.location}</div>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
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
      </div>
    </section>
  );
}
