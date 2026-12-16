import { Sora } from "next/font/google";
import Head from "next/head";
import Nav from "./Nav";
import Footer from "./Footer";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["300", "400", "500", "600", "700"],
});

const Layout = ({ children }) => {
  return (
    <div className={`${sora.variable} font-sora relative min-h-screen bg-ink`}>
      <Head>
        <title>Adithkrishna S | Full-Stack Developer</title>
        <meta
          name="description"
          content="Adithkrishna S, full-stack developer with 4+ years building web applications with the MERN stack, Next.js and AWS, now moving into AI engineering."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/logo.png" />
      </Head>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-0 h-[520px] bg-[radial-gradient(60%_60%_at_70%_0%,rgba(241,99,36,0.18),transparent_70%)]"
      />
      <Nav />
      <main className="relative z-10">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
