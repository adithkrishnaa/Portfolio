import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp } from "@/animate";
import { profile, skills, experience, education } from "@/data/portfolio";

const reveal = (i = 0) => ({
  variants: fadeUp(0.05 * i),
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, margin: "-40px" },
});

const About = () => {
  return (
    <div className="container-x pt-16 sm:pt-24">
      <section className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <motion.div {...reveal()} className="hidden lg:block">
          <div className="card sticky top-24 overflow-hidden p-2">
            <Image
              src="/profile.png"
              alt="Adithkrishna S"
              width={420}
              height={420}
              className="h-auto w-full rounded-xl object-cover"
            />
          </div>
        </motion.div>

        <div>
          <motion.p {...reveal()} className="eyebrow">
            About me
          </motion.p>
          <motion.h1 {...reveal(1)} className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Full-stack developer, based in {profile.location.split(",")[0]}.
          </motion.h1>
          <motion.p {...reveal(2)} className="mt-6 text-lg leading-relaxed text-zinc-400">
            {profile.summary}
          </motion.p>
          <motion.p {...reveal(3)} className="mt-4 text-lg leading-relaxed text-zinc-300">
            {profile.focus}
          </motion.p>

          <div className="mt-16">
            <h2 className="section-title">Experience</h2>
            <ol className="mt-8 space-y-4">
              {experience.map((job, i) => (
                <motion.li key={job.company} {...reveal(i)} className="card p-6">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <h3 className="text-lg font-semibold text-white">
                      {job.role} <span className="text-zinc-500">at</span>{" "}
                      <span className="text-accent">{job.company}</span>
                    </h3>
                    <p className="shrink-0 text-sm text-zinc-500">{job.dates}</p>
                  </div>
                  <p className="mt-1 text-sm text-zinc-500">{job.place}</p>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-400">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-500" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </motion.li>
              ))}
            </ol>
          </div>

          <div className="mt-16">
            <h2 className="section-title">Skills</h2>
            <div className="mt-8 space-y-6">
              {skills.map((group, i) => (
                <motion.div key={group.label} {...reveal(i)}>
                  <p className="mb-3 text-sm font-medium text-zinc-300">{group.label}</p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className="chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-16">
            <h2 className="section-title">Education</h2>
            <div className="mt-8 space-y-4">
              {education.map((e, i) => (
                <motion.div key={e.title} {...reveal(i)} className="card flex flex-col justify-between gap-1 p-6 sm:flex-row sm:items-baseline">
                  <div>
                    <h3 className="font-semibold text-white">{e.title}</h3>
                    <p className="mt-1 text-sm text-zinc-400">{e.school}</p>
                  </div>
                  {e.dates && <p className="shrink-0 text-sm text-zinc-500">{e.dates}</p>}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
