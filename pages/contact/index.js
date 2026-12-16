import { motion } from "framer-motion";
import { fadeUp } from "@/animate";
import { contact } from "@/data/portfolio";

const channels = [
  { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  { label: "WhatsApp", value: contact.phone, href: contact.whatsapp, external: true },
  { label: "Phone", value: contact.phone, href: contact.phoneHref },
  { label: "LinkedIn", value: "adithkrishna-shanmugam", href: contact.linkedin, external: true },
  { label: "GitHub", value: "adithkrishnaa", href: contact.github, external: true },
];

const Contact = () => {
  return (
    <section className="container-x pt-16 sm:pt-24">
      <motion.p variants={fadeUp(0)} initial="hidden" animate="show" className="eyebrow">
        Contact
      </motion.p>
      <motion.h1
        variants={fadeUp(0.08)}
        initial="hidden"
        animate="show"
        className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
        Let&apos;s build something together.
      </motion.h1>
      <motion.p
        variants={fadeUp(0.16)}
        initial="hidden"
        animate="show"
        className="mt-6 max-w-xl text-lg text-zinc-400">
        Open to full-stack and AI engineering roles and freelance projects. The quickest way to reach me is by email or WhatsApp.
      </motion.p>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {channels.map((c, i) => (
          <motion.a
            key={c.label}
            href={c.href}
            {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            variants={fadeUp(0.05 * i)}
            initial="hidden"
            animate="show"
            className="card group p-6 transition hover:border-white/25">
            <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">{c.label}</p>
            <p className="mt-2 break-all text-lg font-medium text-white group-hover:text-accent">{c.value}</p>
          </motion.a>
        ))}
      </div>
    </section>
  );
};

export default Contact;
