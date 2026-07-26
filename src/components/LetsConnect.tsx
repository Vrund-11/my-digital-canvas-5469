import { motion } from "framer-motion";
import { FiMail, FiLinkedin, FiGithub, FiPhone } from "react-icons/fi";
import avatar from "@/assets/avatar-big-smile.png";
import { CONTACT } from "@/lib/portfolio-data";

const links = [
  { icon: FiLinkedin, label: "LinkedIn", href: CONTACT.linkedin, color: "#0A66C2", pos: "top-6 left-2 sm:left-10" },
  { icon: FiGithub, label: "GitHub", href: CONTACT.github, color: "#181717", pos: "bottom-24 left-0 sm:left-4" },
  { icon: FiMail, label: "Email", href: `mailto:${CONTACT.email}`, color: "#EA4335", pos: "bottom-2 left-1/2 -translate-x-1/2" },
  { icon: FiPhone, label: "Call", href: `tel:${CONTACT.phone.replace(/\s/g, "")}`, color: "#22C55E", pos: "top-6 right-2 sm:right-10" },
];

export function LetsConnect() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24 text-center">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl sm:text-5xl font-extrabold text-gradient"
      >
        Let's Connect
      </motion.h2>
      <p className="mt-4 text-accent2 max-w-xl mx-auto">
        Have a project in mind, want to collab, or just chat about backends and LLMs? I'd love to hear from you.
      </p>

      <div className="mt-14 relative w-full max-w-xl mx-auto aspect-square">
        {/* Soft radial glow */}
        <div
          className="absolute inset-8 rounded-full opacity-70 blur-2xl"
          style={{
            background:
              "radial-gradient(circle at center, #a293ff 0%, #00f0ff 60%, transparent 80%)",
          }}
        />
        <img
          src={avatar}
          alt="Vrund big smile 3D avatar"
          width={520}
          height={520}
          loading="lazy"
          className="absolute inset-0 m-auto w-[70%] h-[70%] object-contain z-10"
        />

        {links.map((l, i) => {
          const Icon = l.icon;
          return (
            <motion.a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              aria-label={l.label}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.1 }}
              whileHover={{ y: -6, scale: 1.05 }}
              className={`absolute ${l.pos} z-20 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center text-white shadow-xl`}
              style={{ backgroundColor: l.color }}
            >
              <Icon size={30} />
            </motion.a>
          );
        })}
      </div>

      <p className="mt-12 text-accent2 max-w-2xl mx-auto italic">
        This portfolio was built with heart and soul — because your work should feel as good as it functions.
      </p>
      <p className="mt-3 text-primary font-semibold">— Vrund Upadhyay</p>
    </section>
  );
}
