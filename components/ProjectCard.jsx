import { motion } from "framer-motion";
import { fadeUp } from "@/animate";

const ProjectCard = ({ project, index = 0 }) => {
  return (
    <motion.div
      variants={fadeUp(0.05 * index)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      className="card group flex flex-col overflow-hidden transition hover:border-white/25">
      <a href={project.url} target="_blank" rel="noopener noreferrer" className="flex flex-1 flex-col">
        <div className="relative aspect-[16/10] overflow-hidden bg-white/5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
          />
        </div>
        <div className="flex flex-1 flex-col gap-3 p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">{project.kind}</p>
              <h3 className="mt-1 text-lg font-semibold text-white">{project.title}</h3>
            </div>
            <span className="mt-1 text-zinc-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent">
              ↗
            </span>
          </div>
          <p className="text-sm leading-relaxed text-zinc-400">{project.description}</p>
          {project.tech.length > 0 && (
            <div className="mt-auto flex flex-wrap gap-2 pt-2">
              {project.tech.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
      </a>
      {project.demo && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-white/10 px-6 py-4 text-sm">
          <a
            href={project.demo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-accent hover:underline">
            Live demo ↗
          </a>
          {project.demo.login && <span className="text-zinc-500">Login: {project.demo.login}</span>}
        </div>
      )}
    </motion.div>
  );
};

export default ProjectCard;
