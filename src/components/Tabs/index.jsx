import { Children, useState } from "react";
import { motion } from "framer-motion";

const Tabs = ({ children, className = "" }) => {
  const items = Children.toArray(children);
  const initialIndex = Math.max(
    0,
    items.findIndex((item) => item.props && item.props.active)
  );
  const [active, setActive] = useState(initialIndex);

  return (
    <div className={className}>
      <div role="tablist" className="flex flex-wrap gap-2">
        {items.map((item, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActive(i)}
            className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              i === active ? "text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            {i === active && (
              <motion.span
                layoutId="tabs-active-bg"
                transition={{ type: "spring", stiffness: 350, damping: 32 }}
                className="absolute inset-0 rounded-full border border-white/15 bg-gradient-to-r from-violet-600/50 via-cyan-500/50 to-pink-600/50 shadow-[0_0_18px_rgba(139,92,246,0.35)]"
              />
            )}
            <span className="relative z-10">{item.props.title}</span>
          </button>
        ))}
      </div>
      <div className="mt-6">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {items[active]}
        </motion.div>
      </div>
    </div>
  );
};

Tabs.Item = ({ children }) => children;

export default Tabs;