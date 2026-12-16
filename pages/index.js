import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp } from "@/animate";
import ProjectCard from "@/components/ProjectCard";
import { profile, stats, projects, experience } from "@/data/portfolio";

const Home = () => {
  const current = experience[0];

  return (
    <>
      <section className="container-x grid items-center gap-12 pb-16 pt-16 sm:pt-24 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <motion.div variants={fadeUp(0)} initial="hidden" animate="show">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {profile.role} · now moving into AI engineering
            </span>
          </motion.div>
          <motion.h1
            variants={fadeUp(0.08)}
            initial="hidden"
            animate="show"
            className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-6xl">
            I build web products
            <br />
            <span className="text-zinc-500">from interface to cloud.</span>
          </motion.h1>
          <motion.p
            variants={fadeUp(0.16)}
            initial="hidden"
            animate="show"
            className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {profile.summary} {profile.focus}
          </motion.p>
          <motion.div
            variants={fadeUp(0.24)}
            initial="hidden"
            animate="show"
            className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/project" className="btn-primary">
              View my work
            </Link>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost">
              Download CV
            </a>
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp(0.2)}
          initial="hidden"
          animate="show"
          className="relative mx-auto hidden w-full max-w-sm lg:block">
          <div className="absolute -inset-6 rounded-full bg-accent/20 blur-3xl" />
          <div className="card relative overflow-hidden rounded-[2rem] p-2">
            <Image
              src="/profile.png"
              alt="Adithkrishna S"
              width={480}
              height={480}
              priority
              className="h-auto w-full rounded-[1.6rem] object-cover"
            />
          </div>
          <div className="card absolute -bottom-6 -left-8 bg-ink/90 px-4 py-3 backdrop-blur">
            <p className="text-xs text-zinc-500">Currently</p>
            <p className="text-sm font-medium text-white">
              {current.role} at {current.company}
            </p>
          </div>
        </motion.div>
      </section>

      <section className="container-x">
        <div className="grid gap-4 sm:grid-cols-3">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              variants={fadeUp(0.05 * i)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="card p-6">
              <p className="text-3xl font-semibold text-white">{s.value}</p>
              <p className="mt-1 text-sm text-zinc-400">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="container-x mt-24">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="section-title mt-3">Recent projects</h2>
          </div>
          <Link href="/project" className="text-sm text-zinc-400 hover:text-white">
            All projects →
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {projects.slice(0, 2).map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </section>

      <section className="container-x mt-24">
        <div className="card flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-2xl font-semibold text-white">Have a project in mind?</h2>
            <p className="mt-2 text-zinc-400">I&apos;m open to full-stack and AI engineering roles and freelance work.</p>
          </div>
          <Link href="/contact" className="btn-primary shrink-0">
            Get in touch
          </Link>
        </div>
      </section>
    </>
  );
};

export default Home;
