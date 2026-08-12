import { motion } from "framer-motion";

function CardComponent({
  photoCard,
  titleCard,
  descriptionCard,
  stacks,
  linkRepository,
  linkDeployment,
  additionaComponent,
  className = "",
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -6 }}
      className={`glass group overflow-hidden rounded-2xl border border-white/10 shadow-xl shadow-black/30 ${className}`}
    >
      {photoCard && (
        <div className="relative h-44 overflow-hidden">
          <img
            src={photoCard}
            alt={`${titleCard}-photo`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06070f]/70 via-transparent to-transparent" />
        </div>
      )}
      <div className="p-5">
        <h5 className="font-display text-lg font-bold tracking-tight text-white">
          {titleCard}
        </h5>
        <div className="mt-3 text-sm leading-relaxed text-slate-400">
          {descriptionCard}
        </div>
        {stacks && (
          <div className="mt-4 flex items-center gap-2">
            <div className="flex flex-1 flex-wrap gap-2">{stacks}</div>
            {(linkRepository || linkDeployment) && (
              <div className="flex items-center justify-end gap-2">
                {linkRepository}
                {linkDeployment}
              </div>
            )}
          </div>
        )}
        {additionaComponent}
      </div>
    </motion.article>
  );
}

export default CardComponent;