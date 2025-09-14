export type Post = {
    id: string;
    title: string;
    excerpt?: string;
    author?: string;
    date?: string;
    image: string;
    tag?: string;
  };
  
  export const heroPost: Post = {
    id: "hero",
    title: "Forrester study finds IT holds the key to orchestrating AI responsibly and at scale",
    excerpt:
      "A new Forrester study, commissioned by Tines, finds orchestration is key to scaling AI with IT best positioned to lead.",
    image: "/images/hero.jpg",
    tag: "Featured",
  };
  
  export const posts: Post[] = [
    {
      id: "1",
      title: "Orchestrating AI: The practical way to scale while reducing tool sprawl",
      image: "/images/post-1.jpg",
    },
    {
      id: "2",
      title: "Orchestrating patch management: faster, safer, simpler",
      image: "/images/post-2.jpg",
    },
    {
      id: "3",
      title: "What’s new in Tines: August 2025 edition",
      image: "/images/post-3.jpg",
    },
    {
      id: "4",
      title: "How Tines gets agentic automation right",
      image: "/images/post-4.jpg",
    },
    {
      id: "5",
      title: "Beyond compliance: How orchestration and automation make financial services more resilient",
      image: "/images/post-5.jpg",
    },
    {
      id: "6",
      title: "How the RevOps team at Tines uses Tines: Automating lead routing, enrichment, and assignment",
      image: "/images/post-6.jpg",
    },
  ];
  