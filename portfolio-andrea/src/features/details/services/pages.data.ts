import laSalle from "../../../assets/experience/laSalle-education.webp";
import mathGame from "../../../assets/projects/math-game.webp";
import { careerPages } from "../../experience/services/data";
import { tfgThesisUrl } from "../../projects/services/data";
import { DetailPage } from "./interfaces";

const AI_CERTIFICATE_URL = "https://certificates.mooc.fi/validate/37utp18q7zz";
const DEGREE_URL = "https://www.salleurl.edu/es/estudios/grado-en-ingenieria-multimedia-mencion-en-videojuegos";

/** "About me" and "Skills" details. */
const pages: Record<string, DetailPage> = {
  "multimedia-engineering": {
    title: "Multimedia Engineering",
    scene: "My degree",
    avatar: "teacher",
    description: "Game Design · La Salle, Universitat Ramon Llull, Barcelona · 2018 – 2022",
    intro: [
      "As a graduate in Multimedia Engineering from La Salle Campus Barcelona, I have developed a comprehensive profile over four years of study, combining **interface design**, **user experience**, and **front-end development**, with solid back-end knowledge that allows me to understand and optimize the entire interaction flow in digital applications.",
    ],
    blocks: [
      {
        title: "Education & projects",
        paragraphs: [
          "I designed **user journeys**, prototyped interfaces in **Figma and Adobe Creative Cloud** and built interactive physics simulations. My degree covered C, C++, Java, Python, JavaScript, SQL and PHP.",
          "Throughout my degree, I gained experience in multiple key areas of multimedia engineering:",
        ],
        bullets: [
          "**UX/UI Expertise:** I mastered tools such as Adobe Creative Cloud and Figma, designing intuitive and visually appealing interfaces, defining user flows, and creating gamified experiences in various educational and simulation projects.",
          "**Programming and Front-End:** I worked with C, C++, Java, Python, JavaScript, HTML, CSS, SQL, and PHP, developing application logic, interactive interfaces, and complete multimedia solutions.",
          "**Multidisciplinary Projects:** I participated in interactive physics simulations, educational applications, and other multimedia engineering challenges, applying agile methodologies and user-centered design principles.",
        ],
      },
      {
        title: "Final degree project",
        paragraphs: [
          "How could a child practise maths without feeling like they were taking a test? I mapped the experience for different ages and designed **rewards, progression and feedback**.",
          "My Final Degree Project consisted of developing a serious game for children, designed to teach mathematics in a playful and engaging way, avoiding content being perceived as boring or strictly academic. In this project, I took **full responsibility for the front-end and user experience**. Key aspects of the project included:",
        ],
        bullets: [
          "**User-Centered Design:** I created personas and user journeys for a child audience, segmenting by age and interests, ensuring each interaction promoted motivation, exploration, and positive reinforcement.",
          "**UX/UI Design:** I designed the entire interface and user experience using Adobe Creative Cloud and Figma, creating child-friendly visuals, clear graphic elements, and gamification mechanics such as rewards and visible progression.",
          "**Technical Implementation:** I programmed the game logic and interactions using GDevelop, managing events, adaptive difficulty levels, and a system for tracking children’s progress.",
          "**Evaluation and Continuous Improvement:** I conducted tests with real users, collecting qualitative and quantitative feedback, refining the logic, interface, and educational tone to ensure the game met its learning goals while remaining fun and engaging.",
          "**Results:** The project resulted in a **fully deployable product**, demonstrating my ability to lead a complete multimedia development process from concept to delivery, integrating UX/UI, programming, and pedagogy.",
        ],
      },
      {
        title: "Building and testing",
        paragraphs: [
          "I implemented the game in **GDevelop**, including **adaptive difficulty** and progress tracking. I **watched children play** and used their feedback to refine the interface and the challenges.",
        ],
      },
      {
        title: "Professional profile",
        paragraphs: [
          "This combination of skills makes me a **complete front-end developer**, capable of creating visually appealing and functional interfaces, with strong **user empathy** and technical understanding of the entire system. I am ready to bring intuitive design, quality code, and creativity to any digital project.",
        ],
      },
      {
        title: "My studies",
        studies: [
          {
            title: "Technological baccalaureate",
            place: "IES Laietània, Badalona",
            period: "2016 – 2018",
            status: "done",
          },
          {
            title: "Multimedia Engineering",
            place: "La Salle, Universitat Ramon Llull, Barcelona",
            period: "2018 – 2022",
            status: "done",
          },
          {
            title: "Elements of AI",
            place: "University of Helsinki and MinnaLearn",
            status: "done",
            link: { label: "See the certificate", href: AI_CERTIFICATE_URL },
          },
          {
            title: "MBA",
            place: "EAE Business School",
            status: "progress",
          },
        ],
      },
    ],
    figures: [
      { src: laSalle, width: 1200, height: 564, alt: "La Salle page for the Multimedia Engineering degree with a video games specialisation", href: DEGREE_URL },
      { src: mathGame, width: 1160, height: 663, alt: "Preview of the maths serious game: the guide Alex in a starry space scene", href: tfgThesisUrl },
    ],
    links: [
      { label: "Final degree project", href: tfgThesisUrl },
      { label: "Degree programme", href: DEGREE_URL },
      { label: "Elements of AI certificate", href: AI_CERTIFICATE_URL },
      { label: "Game overview", href: "/projects/math-game" },
      { label: "Teaching", href: "/experience/teaching" },
    ],
  },
  "coding-design": {
    title: "Coding & Design",
    scene: "How I work",
    avatar: "cto",
    description:
      "I often find a design problem while writing code. What happens when a label wraps, the data takes a second to arrive or a **keyboard user** opens a dialog?",
    intro: [
      "Since I studied Multimedia Engineering, I’ve always felt a natural connection between technology and aesthetics. At first, I wanted to become a designer — but during my first internship, I discovered **front-end development** and realized I could **bring my own designs to life**. I fell in love with that perfect balance between creativity and logic.",
      "From that moment, **coding and design became inseparable** for me. They’ve shaped how I think, how I build, and how I lead projects.",
    ],
    blocks: [
      {
        title: "From design to implementation",
        paragraphs: [
          "At OFF2ON I worked next to a designer. At Salescaling I started **shaping the flow myself**, from wireframes to the working product.",
          "In my first company, I worked closely with a UX/UI designer — together, we crafted digital experiences, and I was responsible for turning those concepts into real, interactive interfaces. That collaboration taught me to see beyond pixels: to think in **flow, rhythm, and accessibility**.",
          "As my career evolved, I began to take on both sides: **designing and developing entire products**. I created wireframes and prototypes in Figma, then implemented them with React or Vue, ensuring each element felt consistent and purposeful.",
          "Now, as a Lead Front-End Developer, I review not only the code logic but also the **visual coherence** — color hierarchy, spacing, typography, and general balance. A visual detail out of place is **just as important to fix as a functional bug**.",
        ],
      },
      {
        title: "Coding approach",
        paragraphs: [
          "I keep components **close to their features** and share the pieces that need to behave consistently across products. I review code for **readability, accessibility**, spacing and typography.",
        ],
        bullets: [
          "**Modular, feature-based architecture** for scalability and clarity.",
          "Code reviews focused on quality, readability, and **accessibility (WCAG)**.",
          "Use of Tailwind CSS for design consistency and speed.",
          "Visual and Code validation during PRs — ensuring proper spacing, typography, and colors.",
          "Creation of **design systems** shared across teams and products.",
        ],
      },
      {
        title: "Design philosophy",
        paragraphs: [
          "I prototype a real task in **Figma or Adobe XD**, check the hierarchy, then test the working version at different screen sizes and **with the keyboard**.",
        ],
        bullets: [
          "Designing for **how it feels**, not only how it looks.",
          "Rapid prototyping with Figma and Adobe XD using real UX scenarios.",
          "Balanced visuals based on hierarchy, rhythm, and color harmony.",
          "Clean, functional, and cohesive designs aligned with the product identity.",
          "Collaborating closely with developers to maintain visual consistency.",
        ],
      },
      {
        title: "Why both?",
        paragraphs: [
          "A **design decision** can change the data we need. An **API constraint** can change the order of the screens. I like being able to work on either side of that conversation.",
          "Because I can’t imagine a digital product without balance between both worlds. Code without design is functional but cold; design without code is beautiful but static.",
          "My passion lives right in between — in creating interfaces that **work with precision and feel alive**. Where every component and every line of code tell the same story.",
          "That’s why I love what I do: because I get to **think like a designer, but build it like a developer**, and create as both.",
        ],
      },
    ],
    links: [
      { label: "Tools I use", href: "/toolkit" },
      { label: "My experience", href: "/experience" },
    ],
  },
  toolkit: {
    title: "Full stack & languages",
    scene: "Inside my stack",
    avatar: "dev",
    description: "The tools I use to design, build and ship software.",
    blocks: [
      {
        title: "Frontend",
        paragraphs: [
          "React, Next.js, React Native, Vue 3, TypeScript, JavaScript, HTML5, CSS3, SCSS and Vite. I work on **reusable components**, responsive layouts and state management.",
        ],
      },
      { title: "Backend & data", paragraphs: ["Python, Node.js, Express, PostgreSQL, MySQL, GraphQL, REST, XML and basic Go."] },
      {
        title: "UI systems & design",
        paragraphs: ["Figma, Adobe XD, Illustrator, Tailwind CSS, PrimeVue, shadcn, Vuetify, Mantine, Material UI and Headless UI."],
      },
      {
        title: "AI & delivery",
        paragraphs: ["Custom developer agents, Cursor, Claude, ChatGPT, Git, CI/CD, Doppler and performance profiling."],
      },
      {
        title: "Leading projects",
        paragraphs: ["**Technical strategy**, architecture, roadmaps, code reviews, coding standards and Scrum."],
      },
      {
        title: "Languages",
        paragraphs: ["Spanish and Catalan are my native languages. I also speak and write **English at C1 level**."],
      },
    ],
    links: [
      { label: "Design process", href: "/coding-design" },
      { label: "AI agents at ASD", href: "/experience/asd" },
    ],
  },
};

/** All page details, keyed by route without the leading slash. */
export const detailPages: Record<string, DetailPage> = { ...pages, ...careerPages };
