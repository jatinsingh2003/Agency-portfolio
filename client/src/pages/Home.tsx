// pages/index.tsx
import { useRef } from "react";
import Hero from "./home/Hero";
import Service from "./home/Service";
import Demo from "./home/Demo";

export default function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={scrollRef}
      className="w-full min-h-screen bg-zinc-900 text-white "
    >
      <Hero />
      <Service />
      <Demo />
    </div>
  );
}
