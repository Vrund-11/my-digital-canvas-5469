import { Link } from "@tanstack/react-router";

export function Nav() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/70 border-b border-border">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl btn-gradient flex items-center justify-center font-bold text-white shadow-lg">
            VU
          </div>
          <span className="hidden sm:inline font-semibold text-accent">Vrund</span>
        </Link>
        <div className="flex items-center gap-2 sm:gap-8">
          <Link
            to="/"
            className="text-sm sm:text-base font-semibold text-accent2 hover:text-accent transition-colors [&.active]:text-accent"
            activeOptions={{ exact: true }}
          >
            Home
          </Link>
          <Link
            to="/projects"
            className="text-sm sm:text-base font-semibold text-accent2 hover:text-accent transition-colors [&.active]:text-accent"
          >
            Projects
          </Link>
          <a
            href="mailto:vrundupadhyay1103@gmail.com"
            className="btn-gradient rounded-full px-5 sm:px-6 py-2 sm:py-2.5 text-sm sm:text-base font-semibold"
          >
            Resume
          </a>
        </div>
      </nav>
    </header>
  );
}
