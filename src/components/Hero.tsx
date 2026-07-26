import { motion } from "framer-motion";
import avatar from "@/assets/avatar-smile.png";
import { FloatingShapes } from "./FloatingShapes";
import { CONTACT } from "@/lib/portfolio-data";

export function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-6 pt-14 pb-24 grid md:grid-cols-2 gap-10 items-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-accent">
          Welcome to Vrund's Portfolio
        </h2>
        <h1 className="mt-4 text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight">
          <span className="text-gradient">Full-Stack</span>
          <br />
          <span className="text-gradient">Developer</span>
        </h1>
        <p className="mt-6 text-lg text-accent2 max-w-lg leading-relaxed">
          I'm Vrund Upadhyay. Building production apps across Node.js, React, PostgreSQL, and LLM integrations — from architecture to delivery. Based in Ahmedabad, IN.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="btn-gradient rounded-full px-6 py-3 font-semibold"
          >
            See my work
          </a>
          <a
            href={CONTACT.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-full px-6 py-3 font-semibold border-2 border-accent text-accent hover:bg-accent hover:text-white transition-colors"
          >
            GitHub
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        className="relative"
      >
        <div className="relative aspect-square max-w-[520px] mx-auto rounded-3xl bg-gray-soft flex items-center justify-center overflow-visible">
          <FloatingShapes />
          <img
            src={avatar}
            alt="Vrund Upadhyay 3D avatar"
            width={520}
            height={520}
            className="relative z-20 w-[86%] h-[86%] object-contain drop-shadow-2xl"
          />
        </div>
      </motion.div>
    </section>
  );
}
