const SectionTitle = ({ children }) => {
  return (
    <div className="flex items-center gap-3">
      <h2 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
        {children}
      </h2>
      <div className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
    </div>
  );
};

export default SectionTitle;
