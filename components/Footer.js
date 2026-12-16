import { contact } from "@/data/portfolio";

const Footer = () => {
  return (
    <footer className="relative z-10 mt-24 border-t border-white/5">
      <div className="container-x flex flex-col items-start justify-between gap-4 py-8 text-sm text-zinc-500 sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} Adithkrishna S</p>
        <div className="flex gap-5">
          <a href={contact.github} target="_blank" rel="noopener noreferrer" className="hover:text-white">
            GitHub
          </a>
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">
            LinkedIn
          </a>
          <a href={`mailto:${contact.email}`} className="hover:text-white">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
