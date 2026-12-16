import Link from "next/link";
import { useRouter } from "next/router";
import { profile } from "@/data/portfolio";

export const navigationData = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/project" },
  { name: "Contact", path: "/contact" },
];

const Nav = () => {
  const { pathname } = useRouter();

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-ink/70 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link href="/" className="text-base font-semibold tracking-tight text-white">
          Adithkrishna<span className="text-accent">.</span>
        </Link>
        <nav className="flex items-center gap-0.5 text-[13px] sm:gap-1 sm:text-sm">
          {navigationData.map((link) => {
            const active = link.path === pathname;
            return (
              <Link
                key={link.path}
                href={link.path}
                className={`rounded-full px-2.5 py-1.5 transition sm:px-3 ${
                  active
                    ? "bg-white/10 text-white"
                    : "text-zinc-400 hover:text-white"
                }`}>
                {link.name}
              </Link>
            );
          })}
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 hidden rounded-full border border-white/15 px-4 py-1.5 text-zinc-100 transition hover:border-accent hover:text-accent sm:inline-block">
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Nav;
