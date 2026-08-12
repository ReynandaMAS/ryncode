import { FaCode } from "react-icons/fa6";

const year = new Date().getFullYear();

const Footer = () => (
  <footer className="relative z-10 mt-auto border-t border-white/5 py-6">
    <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-center gap-1.5 px-6 text-center text-sm text-slate-400">
      <div className="flex items-center gap-2 font-medium">
        <span>Built with</span>
        <FaCode className="text-violet-400" size="16" />
        <span>
          &amp; <span className="text-gradient font-bold">passion</span> by{" "}
          <span className="text-gradient font-bold">Reynanda Mayuda Atila Surya</span>
        </span>
      </div>
      <p className="text-xs text-slate-500">&copy; {year} · Software Engineer</p>
    </div>
  </footer>
);

export default Footer;