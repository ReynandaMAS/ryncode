/* eslint-disable react/no-unescaped-entities */
import { motion } from "framer-motion";
import ContentLayout from "../../components/ContentLayout";
import SectionTitle from "../../components/SectionTitle";
import { MdOutlineMail } from "react-icons/md";
import { FaLinkedin, FaGithub, FaInstagram, FaFileCode } from "react-icons/fa";

const contacts = [
  {
    icon: <MdOutlineMail size="22" />,
    name: "reynandamas28@gmail.com",
    link: "mailto:reynandamas28@gmail.com",
  },
  {
    icon: <FaLinkedin size="22" />,
    name: "Reynanda Mayuda Atila Surya",
    link: "https://www.linkedin.com/in/reynandamas/",
  },
  {
    icon: <FaGithub size="22" />,
    name: "@ReynandaMAS",
    link: "https://github.com/ReynandaMAS",
  },
  {
    icon: <FaInstagram size="22" />,
    name: "@reynanda_ztq28",
    link: "https://www.instagram.com/reynanda_ztq28/",
  },
  {
    icon: <FaFileCode size="22" />,
    name: "Open Joki Website",
    link: "https://ryncode.my.id/jokiweb/",
  },
];

const Contact = () => {
  return (
    <ContentLayout>
      <div className="flex flex-col items-center gap-10">
        <div className="w-full">
          <SectionTitle>Contact</SectionTitle>
        </div>
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex max-w-xl flex-col items-center gap-6 text-center"
        >
          <div className="relative">
            <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-violet-500 via-cyan-400 to-pink-500 opacity-70 blur-lg" />
            <img
              src="https://res.cloudinary.com/dyqjckfhh/image/upload/w_1000,c_fill,ar_1:1,g_auto,r_max,b_rgb:262c35/v1719664870/assets/profiles/reynanda_mas.png"
              alt="Reynanda Mayuda Atila Surya"
              className="relative h-32 w-32 rounded-full border-4 border-white/10 object-cover"
              loading="lazy"
            />
          </div>
          <h4 className="font-display text-2xl font-bold">
            <span className="text-gradient">Let's Connect</span>
          </h4>
          <p className="text-sm leading-relaxed text-slate-400">
            Connection Is the Key to Personal and Career Success. Sometimes,
            Reaching Out and Taking Someone's Hand Is the Beginning of A Journey
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {contacts.map((contact, idx) => (
              <a
                key={idx}
                href={contact.link}
                target="_blank"
                rel="noreferrer"
                className="glass group flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 transition-colors duration-300 hover:border-cyan-400/50 hover:shadow-[0_0_18px_rgba(34,211,238,0.35)]"
              >
                <span className="text-violet-300 transition-colors duration-300 group-hover:text-cyan-300">
                  {contact.icon}
                </span>
                <span className="text-sm font-semibold text-slate-200">
                  {contact.name}
                </span>
              </a>
            ))}
          </div>
        </motion.section>
      </div>
    </ContentLayout>
  );
};

export default Contact;