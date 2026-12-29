import { Interest } from "./interfaces";

/** Interests, same order as the design buttons. */
export const personalInterests: Interest[] = [
  {
    name: "Anime & Video Games",
    label: "Anime & video games",
    description:
      "I’m passionate about **immersive stories** and expressive art styles. Anime and games inspire me to think creatively and explore unique worlds.",
    story:
      "**One Piece** got me curious about building a world you could browse. So I made an explorer for its characters and Devil Fruits.",
    related: { label: "Visit the explorer", href: "/projects/one-piece" },
    callout: "One more level?",
  },
  {
    name: "Drawing",
    label: "Drawing",
    description:
      "I enjoy **sketching and digital illustration** — it helps me relax and express ideas visually beyond the screen.",
    story:
      "I like to **sketch an idea before opening Figma**. Drawing lets me play with expressions, shapes and colour without worrying about a grid.",
    related: { label: "From sketch to interface", href: "/coding-design" },
    callout: "Pencil first!",
  },
  {
    name: "Travel & Nature",
    label: "Travel & nature",
    description:
      "I like discovering **new places and cultures** — it helps me find inspiration and fresh perspectives.",
    story:
      "A walk somewhere new gives me time to look around. I notice the colours of a trail, a street sign or a **hand-drawn map**.",
    related: { label: "How I learnt to design", href: "/multimedia-engineering" },
    callout: "Outside for a bit!",
  },
  {
    name: "UI/UX Design",
    label: "UI/UX design",
    description:
      "I love crafting interfaces that feel **intuitive and visually consistent**, combining aesthetics and usability.",
    story:
      "I love the small decisions that make an interface feel obvious. In my maths game, I could see exactly **where kids got stuck**.",
    related: { label: "See the game", href: "/projects/math-game" },
    callout: "Try it out!",
  },
  {
    name: "Web Performance Optimization",
    label: "Web performance",
    description:
      "I enjoy experimenting with **performance audits** and improving loading speed through code optimization.",
    story:
      "I like finding the reason a page feels slow. I follow a click through the **network requests, the data and the render**, then measure it again.",
    related: { label: "Explore my stack", href: "/toolkit" },
    callout: "Every ms counts.",
  },
  {
    name: "AI Tools & Automation",
    label: "AI & automation",
    description:
      "Exploring ways to **integrate AI into development workflows** to save time and improve creativity.",
    story:
      "I build **agents at work** and experiment at home. My voice assistant can **practise Japanese** with me and **control the TV**.",
    related: { label: "Meet Besto Friendo", href: "/projects/besto-friendo" },
    callout: "Hey, Besto!",
  },
];
