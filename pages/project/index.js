import { motion } from "framer-motion";
import { fadeUp } from "@/animate";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/portfolio";

const ProjectsSection = () => {
  return (
    <section id="projects" className="container-x pt-16 sm:pt-24">
      <motion.p variants={fadeUp(0)} initial="hidden" animate="show" className="eyebrow">
        Work
      </motion.p>
      <motion.h1
        variants={fadeUp(0.08)}
        initial="hidden"
        animate="show"
        className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
        Projects
      </motion.h1>
      <motion.p
        variants={fadeUp(0.16)}
        initial="hidden"
        animate="show"
        className="mt-4 max-w-2xl text-lg text-zinc-400">
        Websites and web apps I&apos;ve built for businesses, schools and clients.
      </motion.p>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
