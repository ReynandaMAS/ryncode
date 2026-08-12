import { motion } from "framer-motion";
import ContentLayout from "../../components/ContentLayout";
import SectionTitle from "../../components/SectionTitle";
import TimelineSection from "../../components/Timeline";
import { HiBriefcase, HiAcademicCap, HiPuzzle } from "react-icons/hi";
import {
  educationExperience,
  trainingExperience,
  workExperience,
} from "../../response/about";

const roles = ["Backend Engineer", "Software Engineer", "Cloud Engineer"];

const About = () => {
  return (
    <ContentLayout>
      <div className="flex flex-col gap-14">
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center gap-6 text-center"
        >
          <div className="relative">
            <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-violet-500 via-cyan-400 to-pink-500 opacity-70 blur-lg" />
            <img
              src="https://res.cloudinary.com/dyqjckfhh/image/upload/w_1000,c_fill,ar_1:1,g_auto,r_max,b_rgb:262c35/v1719664870/assets/profiles/reynanda_mas.png"
              alt="Reynanda Mayuda Atila Surya"
              className="relative h-40 w-40 rounded-full border-4 border-white/10 object-cover"
              loading="lazy"
            />
          </div>
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              <span className="text-gradient">Reynanda Mayuda Atila Surya</span>
            </h1>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              {roles.map((role) => (
                <span
                  key={role}
                  className="glass rounded-full border border-white/10 px-3 py-1 text-xs font-semibold text-slate-300"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>
        </motion.section>

        <section className="flex flex-col gap-4">
          <SectionTitle>About</SectionTitle>
          <p className="glass rounded-2xl border border-white/10 p-6 text-justify text-sm leading-relaxed tracking-wide text-slate-300">
            Graduated from the Telkom Purwokerto Institute of Technology with a
            major in Bachelor of Software Engineering in 2020-2024. Has finished
            college in 4 years with a GPA of 3.75. Do an internship experience
            at PT Dicoding for 6 months with Backend The developer position is
            tasked with creating algorithms and providing them REST API and Ruang
            Guru services for 6 months with Frontend Developer position in charge
            of visual conversion design into HTML, CSS and JavaScript code and
            create websites interactive displays. <br /> I have a strong
            understanding of software development through the Software
            Development Life Cycle (SDLC) with stages of planning, analysis,
            design, development, testing, and system maintenance, to achieve good
            software quality and meet user needs.
          </p>
        </section>

        <section className="flex flex-col gap-4">
          <SectionTitle>Work Experience</SectionTitle>
          <div>
            {workExperience.map((work, idx) => (
              <TimelineSection
                key={idx}
                iconTimeline={HiBriefcase}
                titleText={work.institution}
                subTitleText={work.position}
                dateText={work.date}
                descriptionText={work.description}
              />
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <SectionTitle>Training & Organization</SectionTitle>
          <div>
            {trainingExperience.map((training, idx) => (
              <TimelineSection
                key={idx}
                iconTimeline={HiPuzzle}
                titleText={training.institution}
                subTitleText={training.position}
                dateText={training.date}
                descriptionText={training.description}
              />
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <SectionTitle>Education</SectionTitle>
          <div>
            {educationExperience.map((education, idx) => (
              <TimelineSection
                key={idx}
                iconTimeline={HiAcademicCap}
                titleText={education.institution}
                subTitleText={education.position}
                dateText={education.date}
                descriptionText={education.description}
              />
            ))}
          </div>
        </section>
      </div>
    </ContentLayout>
  );
};

export default About;