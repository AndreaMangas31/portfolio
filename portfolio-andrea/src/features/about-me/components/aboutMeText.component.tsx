import { site } from "../../../config/site";

export const AboutMeText = () => (
  <div
    className="flex flex-col items-center opacity-0 animate-fadeIn "
    style={{ animationDelay: "1500ms" }}
  >
    <article className="text-justify text-lg">
      I am a dedicated developer and team leader with a passion for creating
      seamless and engaging user experiences. I combine <strong>front-end
      leadership</strong> with product design, and I apply AI in real products
      — from a voice home assistant (Besto Friendo) to a live tech-news
      briefing dashboard (IntelliTrends). With expertise in{" "}
      <strong>React</strong>, <strong>Vue.js</strong>,{" "}
      <strong>JavaScript</strong>, <strong>TypeScript</strong>,{" "}
      <strong>HTML</strong>, and <strong>CSS</strong>, I specialize in turning
      ideas into reality through intuitive and responsive design. Currently, I
      lead a team of talented developers — mainly focused on{" "}
      <strong>front-end</strong> — ensuring quality, consistency, and innovation
      across projects. My professional journey is defined by:
      <ul className="list-disc pl-10 py-4">
        <li>
          Crafting scalable, maintainable, and accessible components following
          industry best practices.
        </li>
        <li>
          Thriving in <strong>Agile</strong> team environments, utilizing tools
          like <strong>Git</strong> and CI/CD pipelines for efficient
          collaboration.
        </li>
        <li>
          Delivering high-quality solutions optimized for performance,{" "}
          <strong>accessibility</strong> (WCAG standards), and{" "}
          <strong>user satisfaction</strong>.
        </li>
      </ul>
      Let’s create something extraordinary together.{" "}
      <a
        className="text-green-700 dark:text-green-400 underline"
        href={`mailto:${site.email}`}
      >
        {site.email}
      </a>
    </article>
  </div>
);
