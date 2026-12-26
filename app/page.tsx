import Image from "next/image";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Link from "next/link";
import { email, githubUrl, linkedinUrl, name, tagline, youtubeUrl } from "./data";

const contactLink = "whitespace-nowrap border-b border-border pb-0.5 text-sm text-link hover:border-foreground";

export default function Home() {
  return (
    <main className="mx-auto max-w-[680px] px-4 py-14 sm:py-20">
      <header className="flex flex-col-reverse gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          {/* <div className="flex flex-wrap gap-6 mb-2">
            <Link href="/" className={contactLink}>
            home
            </Link>
            <Link href="/other" className={contactLink}>
            other
            </Link>
          </div> */}
          <div className="mb-6">
            <h1 className="font-display text-5xl tracking-tight text-accent">{name}</h1>
            {tagline && <p className="mt-1 text-sm text-muted">{tagline}</p>}
          </div>
          <About />
          <div className="mt-6 flex flex-wrap gap-6">
            <a href={`mailto:${email}`} className={contactLink}>
              email
            </a>
            <a href={githubUrl} target="_blank" rel="noreferrer" className={contactLink}>
              github
            </a>
            <a href={linkedinUrl} target="_blank" rel="noreferrer" className={contactLink}>
              linkedin
            </a>
            <a href={youtubeUrl} target="_blank" rel="noreferrer" className={contactLink}>
              youtube
            </a>
          </div>
        </div>
        <Image
          src="/about/pfp2.jpg"
          alt={name}
          width={460}
          height={460}
          unoptimized
          priority
          className="h-auto w-72 shrink-0 rounded-md"
        />
      </header>

      <Experience />
      <Projects />
    </main>
  );
}
