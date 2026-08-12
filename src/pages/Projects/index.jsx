import ContentLayout from "../../components/ContentLayout";
import SectionTitle from "../../components/SectionTitle";
import TabLayout, { Tabs } from "../../components/TabLayout";
import CardComponent from "../../components/Card";
import { webProjects, apiProjects } from "../../response/projects";
import { HiLink, HiCode } from "react-icons/hi";

const stackImg = (stack, idx) => (
  <img
    key={idx}
    src={stack}
    alt={stack}
    loading="lazy"
    className="h-7 w-7 rounded-lg bg-white/90 p-1"
  />
);

const iconLink = (href, children) =>
  href ? (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-slate-300 transition-colors duration-300 hover:border-cyan-400/60 hover:text-cyan-300 hover:shadow-[0_0_14px_rgba(34,211,238,0.45)]"
    >
      {children}
    </a>
  ) : null;

const cardGrid = "grid grid-cols-1 gap-6 lg:grid-cols-2";

const Projects = () => {
  return (
    <ContentLayout>
      <div className="flex flex-col gap-10">
        <section className="flex flex-col gap-6">
          <SectionTitle>Portofolio</SectionTitle>
          <TabLayout>
            <Tabs.Item active title="Web">
              <div className={cardGrid}>
                {webProjects.map((project, id) => (
                  <CardComponent
                    key={id}
                    photoCard={project.image}
                    titleCard={project.title}
                    descriptionCard={project.description}
                    linkRepository={iconLink(
                      project.repo,
                      <HiCode className="h-5 w-5" />
                    )}
                    linkDeployment={iconLink(
                      project.link,
                      <HiLink className="h-5 w-5" />
                    )}
                    stacks={project.stacks.map(stackImg)}
                  />
                ))}
              </div>
            </Tabs.Item>

            <Tabs.Item title="API">
              <div className={cardGrid}>
                {apiProjects.map((project, id) => (
                  <CardComponent
                    key={id}
                    photoCard={project.image}
                    titleCard={project.title}
                    descriptionCard={project.description}
                    linkRepository={iconLink(
                      project.repo,
                      <HiCode className="h-5 w-5" />
                    )}
                    stacks={project.stacks.map(stackImg)}
                  />
                ))}
              </div>
            </Tabs.Item>
          </TabLayout>
        </section>
      </div>
    </ContentLayout>
  );
};

export default Projects;