import { motion } from "framer-motion";

const TimelineSection = ({
  iconTimeline: Icon,
  titleText,
  subTitleText,
  dateText,
  descriptionText,
}) => (
  <motion.div
    initial={{ opacity: 0, x: -24 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="relative pb-9 pl-14 last:pb-0"
  >
    <span className="absolute left-[19px] top-0 h-full w-px bg-gradient-to-b from-violet-500 via-cyan-400 to-transparent" />
    <span className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 shadow-[0_0_18px_rgba(139,92,246,0.45)]">
      <Icon className="h-4 w-4 text-cyan-300" />
    </span>
    <div className="glass rounded-xl border border-white/10 p-4 transition-colors duration-300 hover:border-violet-500/40">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h6 className="font-display text-base font-bold text-white">{titleText}</h6>
        <time className="text-xs font-semibold tracking-wide text-slate-400">{dateText}</time>
      </div>
      <p className="mt-0.5 text-sm font-semibold text-cyan-300">{subTitleText}</p>
      {descriptionText && (
        <p className="mt-2 text-sm leading-relaxed text-slate-400">{descriptionText}</p>
      )}
    </div>
  </motion.div>
);

export default TimelineSection;