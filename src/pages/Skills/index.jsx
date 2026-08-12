import { motion } from "framer-motion";
import ContentLayout from "../../components/ContentLayout";
import SectionTitle from "../../components/SectionTitle";
import TabLayout, { Tabs } from "../../components/TabLayout";
import {
  dbmsSkill,
  frameworkSkill,
  languageSkill,
  toolsSkill,
} from "../../response/skills";

const SkillCard = ({ title, icon }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.92 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4 }}
    whileHover={{ y: -4 }}
    className="glass flex flex-col items-center justify-center gap-2 rounded-xl border border-white/10 p-4 text-center transition-colors duration-300 hover:border-cyan-400/40"
  >
    <img
      src={icon}
      alt={`${title}-logo`}
      loading="lazy"
      className="h-10 w-10 rounded-lg bg-white/90 p-1.5 transition-transform duration-300 hover:scale-110"
    />
    <span className="text-xs font-medium text-slate-300">{title}</span>
  </motion.div>
);

const grid = "grid grid-cols-3 gap-3 text-sm font-medium lg:grid-cols-5 lg:gap-4";

const Skills = () => {
  return (
    <ContentLayout>
      <div className="flex flex-col gap-10">
        <section className="flex flex-col gap-6">
          <SectionTitle>Skills</SectionTitle>
          <TabLayout>
            <Tabs.Item active title="Language">
              <div className={grid}>
                {languageSkill.map((skill, idx) => (
                  <SkillCard key={idx} {...skill} />
                ))}
              </div>
            </Tabs.Item>

            <Tabs.Item title="Framework & Library">
              <div className={grid}>
                {frameworkSkill.map((skill, idx) => (
                  <SkillCard key={idx} {...skill} />
                ))}
              </div>
            </Tabs.Item>

            <Tabs.Item title="Tools">
              <div className={grid}>
                {toolsSkill.map((skill, idx) => (
                  <SkillCard key={idx} {...skill} />
                ))}
              </div>
            </Tabs.Item>

            <Tabs.Item title="DBMS, ORM & ODM">
              <div className={grid}>
                {dbmsSkill.map((skill, idx) => (
                  <SkillCard key={idx} {...skill} />
                ))}
              </div>
            </Tabs.Item>
          </TabLayout>
        </section>
      </div>
    </ContentLayout>
  );
};

export default Skills;