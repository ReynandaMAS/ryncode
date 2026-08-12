import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";
import ScrollDirection from "../../helpers/ScrollDirection";

const links = [
  { link: "/", label: "About" },
  { link: "/skills", label: "Skills" },
  { link: "/portofolio", label: "Portofolio" },
  { link: "/certification", label: "Certification" },
  { link: "/blogs", label: "Blogs" },
  { link: "/contact", label: "Contact" },
];

function Nav() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const scrollDirection = ScrollDirection();

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 flex justify-center px-4 transition-transform duration-300 ${
          scrollDirection === "down" ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <nav className="glass-strong mt-3 flex w-full max-w-5xl items-center justify-between rounded-2xl border border-white/10 px-5 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
          <Link to="/" className="font-display text-lg font-bold tracking-tight">
            <span className="text-gradient">RynCode</span>
            <span className="text-slate-400">.dev</span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {links.map((item) => {
              const active = location.pathname === item.link;
              return (
                <Link
                  key={item.label}
                  to={item.link}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    active ? "text-white" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      className="absolute inset-0 rounded-full border border-white/10 bg-white/10"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-200 md:hidden"
          >
            {open ? <HiX className="h-5 w-5" /> : <HiMenu className="h-5 w-5" />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-[72px] z-40 md:hidden"
          >
            <div className="glass-strong rounded-2xl border border-white/10 p-2 shadow-2xl">
              {links.map((item) => {
                const active = location.pathname === item.link;
                return (
                  <Link
                    key={item.label}
                    to={item.link}
                    className={`block rounded-xl px-4 py-2.5 text-sm font-medium ${
                      active
                        ? "text-gradient bg-white/5"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Nav;