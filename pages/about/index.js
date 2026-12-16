import React, { useTransition, useState } from "react";
import Image from "next/image";
import TabButton from "../../components/TabButton";
import { motion } from "framer-motion";
import { smoothIn } from "@/animate";

const SKILL_GROUPS = [
  {
    label: "Languages",
    items: "JavaScript, TypeScript, Python, Java, Node.js",
  },
  {
    label: "Frontend",
    items:
      "React.js, Next.js, Angular, HTML5, CSS3, Tailwind CSS, Bootstrap, Framer Motion, GSAP",
  },
  { label: "Backend", items: "Node.js, Express.js, REST APIs, Sequelize" },
  { label: "Databases", items: "MongoDB, MySQL, PostgreSQL" },
  { label: "Cloud & DevOps", items: "AWS (EC2, S3, RDS), Docker, Git, GitHub" },
  { label: "Tools", items: "VS Code, Figma, WordPress, Shopify, Webflow" },
  {
    label: "Currently learning",
    items: "Python for AI, machine learning and LLM-powered applications",
  },
];

const EXPERIENCE = [
  {
    role: "Full Stack Developer",
    company: "Fractorize Technologies, Coimbatore.",
    dates: "12/25 - Present",
    points: [
      "Developing scalable healthcare and medical domain web applications using the MERN stack and Next.js.",
      "Built responsive frontend interfaces and backend APIs for medical workflows, patient-related data and internal dashboards.",
      "Implemented Docker-based deployment workflows and managed AWS services including EC2, S3 and RDS.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Live Cristle, Bengaluru.",
    dates: "01/25 - 05/25",
    points: [
      "Forged a user-friendly React.js dashboard that visualized key performance indicators and fixed 10+ bugs per week, improving data accessibility.",
      "Enhanced application loading speeds by 30% through strategic code refactoring and image optimization, improving user engagement and reducing bounce rates.",
    ],
  },
  {
    role: "Associate Trainer & Developer",
    company: "Skill Safari, Coimbatore.",
    dates: "01/24 - 08/24",
    points: [
      "Designed web-based training platforms, improving student engagement by 20%.",
      "Developed interactive coding challenges to reinforce learning.",
    ],
  },
  {
    role: "Trainee Engineer",
    company: "Tiruppur Smart City Limited, Tiruppur.",
    dates: "11/21 - 05/23",
    points: [
      "Developed and maintained smart city web applications.",
      "Led a team in optimizing digital infrastructure, reducing data processing time by 40%.",
    ],
  },
];

const TAB_DATA = [
  {
    title: "Skills",
    id: "skills",
    content: (
      <ul className="list-disc pl-2 space-y-2">
        {SKILL_GROUPS.map((group) => (
          <li key={group.label}>
            <span className="text-accent">{group.label}</span>
            <br />
            {group.items}
          </li>
        ))}
      </ul>
    ),
  },
  {
    title: "Education",
    id: "education",
    content: (
      <ul className="list-disc pl-2 overflow-scroll">
        <li>
          <span className="text-accent">SSLC</span>
          <br />
          Venkateshwara Vidhyalaya Matric Hr.Sec School.
        </li>
        <li>
          <span className="text-accent">HSC</span>
          <br />
          Venkateshwara Vidhyalaya Matric Hr.Sec School.
        </li>
        <li>
          <span className="text-accent">
            Bachelor Of Engineering In Electrical And Electronics Engineering
          </span>
          <br />
          KPR Institute of Engineering and Technology.{" "}
          <span className="text-accent">08/17 - 06/21</span>
        </li>
      </ul>
    ),
  },
  {
    title: "Experience",
    id: "experience",
    content: (
      <ul className="list-disc pl-2 space-y-4">
        {EXPERIENCE.map((job) => (
          <li key={job.company} className="text-primary">
            <span className="text-accent">{job.role}</span>
            <br />
            {job.company} <span className="text-accent">{job.dates}</span>
            <br />
            <span>
              {job.points.map((point, i) => (
                <span key={i}>
                  {point}
                  <br />
                </span>
              ))}
            </span>
          </li>
        ))}
      </ul>
    ),
  },
];

const About = () => {
  const [tab, setTab] = useState("skills");
  const [isPending, startTransition] = useTransition();

  const handleTabChange = (id) => {
    startTransition(() => {
      setTab(id);
    });
  };

  return (
    <section className="text-black/60 overflow-y-auto">
      <div className="md:grid lg:grid-cols-2 gap-8 w-full items-center py-8 px-10 xl:gap-16 sm:py-16 xl:px-16">
        <motion.div
          variants={smoothIn("up", 0.3)}
          initial="hidden"
          animate="show"
          exit="hidden">
          <Image
            src="/profile.png"
            className=" -mt-32 hidden lg:flex rounded-full"
            width={500}
            height={500}
          />
        </motion.div>

        <div className="mt-4 md:mt-0 pb-20 text-left flex w-full flex-col h-full">
          <motion.div
            variants={smoothIn("down", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden">
            <h2 className="text-4xl font-bold text-black mb-4 mt-5">
              About Me
            </h2>
          
          </motion.div>

          <motion.div
            variants={smoothIn("left", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="flex flex-row w-full text-blue-800 justify-start mt-8">
            <TabButton
              className="text-blue-500"
              selectTab={() => handleTabChange("skills")}
              active={tab === "skills"}>
              {" "}
              Skills{" "}
            </TabButton>
            <TabButton
              selectTab={() => handleTabChange("education")}
              active={tab === "education"}>
              {" "}
              Education{" "}
            </TabButton>
            <TabButton
              selectTab={() => handleTabChange("experience")}
              active={tab === "experience"}>
              {" "}
              Experience{" "}
            </TabButton>
          </motion.div>
          <motion.div
            variants={smoothIn("right", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="mt-8 text-blue-400 ">
            {TAB_DATA.find((t) => t.id === tab).content}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
