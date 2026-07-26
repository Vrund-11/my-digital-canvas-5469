import { motion } from "framer-motion";

const stats = [
  { value: "3+", label: "Years shipping code" },
  { value: "2", label: "Active internships" },
  { value: "6+", label: "Production apps" },
  { value: "170K+", label: "Lines of code owned" },
];

export function About() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24">
      <div className="text-center">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-gradient">About Me</h2>
      </div>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-8 text-lg text-accent2 leading-relaxed max-w-3xl mx-auto text-center"
      >
        Full-Stack Developer with two active internships and a production-ready personal project.
        Currently building <span className="text-accent font-semibold">Canovet</span> (pet-care platform, 5-package monorepo)
        and <span className="text-accent font-semibold">Hubbl</span> (pan-India tech community platform) — both from
        architecture to delivery. Co-founded <span className="text-accent font-semibold">EaseTech4</span>, a
        freelance studio shipping revenue-generating AI apps and client websites.
      </motion.p>

      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
            className="card-3d p-6 text-center"
          >
            <div className="text-3xl sm:text-4xl font-extrabold text-gradient">{s.value}</div>
            <div className="text-xs sm:text-sm font-semibold text-accent2 mt-2">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
