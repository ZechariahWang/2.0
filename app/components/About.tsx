import { email } from "../data";

const inlineLink = "text-link border-b border-border font-bold hover:border-foreground";

export default function About() {
  return (
    <section id="about" className="max-w-[70ch] text-muted">
      <p className="mb-5">
        im robotics engineer and mechatronics student at{" "}
        <a href="https://uwaterloo.ca" target="_blank" rel="noreferrer" className={inlineLink}>
          uwaterloo
        </a>
        . 
      </p>
      <p className="mb-5">
        this winter, ill be interning at {""}        
        <a href="https://rellingsystems.com/" target="_blank" rel="noreferrer" className={inlineLink}>
           relling (yc 2025)             
        </a>
         {""} as a robotics engineer in san francisco.
      </p>

      <p className="mb-5">
        im interested in robotics, embedded systems, and physical ai. you can reach me at{" "}
        <a href={`mailto:${email}`} className={inlineLink}>
          {email}
        </a>{" "}
        or any of my socials.
      </p>
    </section>
  );
}
