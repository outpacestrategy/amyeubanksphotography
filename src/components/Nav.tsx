import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const links = [
  { to: "/boudoir", label: "Boudoir" },
  { to: "/wedding", label: "Wedding" },
  { to: "/investment", label: "Investment" },
  { to: "/about", label: "About" },
  { to: "/faq", label: "FAQ" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close drawer when a link is clicked. Avoids the "setState in
  // effect on pathname change" anti-pattern lint flags in React 19.
  const closeDrawer = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ink-900/85 backdrop-blur-md border-b border-cream-300/10"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-10 h-20">
        <Link
          to="/"
          className="font-serif text-2xl text-cream-50 italic tracking-tight"
          aria-label="Amy Eubanks Photography — home"
        >
          Amy Eubanks
        </Link>

        <nav className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-[12px] tracking-[0.22em] uppercase font-medium transition-colors ${
                  isActive
                    ? "text-blush-300"
                    : "text-cream-200 hover:text-cream-50"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/contact" className="hidden md:inline-flex btn-primary">
          Inquire
        </Link>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((s) => !s)}
          className="md:hidden text-cream-100 p-2"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.25, 0.4, 0.25, 1] }}
            className="md:hidden overflow-hidden bg-ink-900/95 backdrop-blur-md border-t border-cream-300/10"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {links.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 + 0.05, duration: 0.4 }}
                >
                  <NavLink
                    to={l.to}
                    onClick={closeDrawer}
                    className={({ isActive }) =>
                      `block font-serif text-3xl ${
                        isActive ? "text-blush-300" : "text-cream-100"
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                </motion.div>
              ))}
              <Link
                to="/contact"
                onClick={closeDrawer}
                className="btn-primary mt-3 self-start"
              >
                Inquire
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
