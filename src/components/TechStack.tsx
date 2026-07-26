import { motion } from "framer-motion";
import { TECH_STACK } from "@/lib/portfolio-data";

export function TechStack() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24 text-center">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl sm:text-5xl font-extrabold text-gradient"
      >
        Technology Stack
      </motion.h2>
      <p className="mt-4 text-accent2 max-w-2xl mx-auto">
        Backend, frontend, databases, auth, payments, AI — the tools I ship with every day, chosen for reliability and speed.
      </p>

      <div className="mt-14 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 sm:gap-6">
        {TECH_STACK.map((t, i) => {
          const Icon = t.icon;
          return (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              className="card-3d p-4 sm:p-5 flex flex-col items-center justify-center gap-2 aspect-square"
            >
              <Icon size={36} style={{ color: t.color }} />
              <span className="text-xs sm:text-sm font-semibold text-accent text-center leading-tight">
                {t.name}
              </span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
