"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Section from "./Section";
import AnimatedHeading from "./AnimatedHeading";
import MouseReactive from "./MouseReactive";

interface Tool {
  name: string;
  slug: string | null;
}

const tools: Tool[] = [
  { name: "Python", slug: "python" },
  { name: "Julia", slug: "julia" },
  { name: "C++", slug: "cplusplus" },
  { name: "Docker", slug: "docker" },
  { name: "Kubernetes", slug: "kubernetes" },
  { name: "Claude", slug: "anthropic" },
  { name: "Gemini", slug: "google" },
  { name: "OpenClaw", slug: null },
  { name: "CrewAI", slug: null },
  { name: "LangGraph", slug: "langchain" },
  { name: "Node.js", slug: "nodedotjs" },
  { name: "PowerBI", slug: "powerbi" },
  { name: "Grafana", slug: "grafana" },
];

export default function Arsenal() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const itemsPerView = 4;

  // Auto-rotate every 3 seconds
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % tools.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  return (
    <Section id="arsenal">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.01] pointer-events-none" style={{
        backgroundImage: `
          linear-gradient(rgba(0, 0, 0, 0.1) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0, 0, 0, 0.1) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px'
      }}></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="relative z-10"
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
      >
        <div className="code-accent mb-4 text-xs tracking-widest">
          [ARSENAL]
        </div>
        
        <AnimatedHeading
          className="text-3xl md:text-4xl font-medium mb-12 text-[#000000]"
          delay={0.1}
        >
          Our Arsenal
        </AnimatedHeading>

        {/* Carousel container */}
        <div className="relative overflow-hidden py-4">
          <motion.div
            className="flex gap-6 md:gap-8"
            animate={{
              x: `-${currentIndex * (100 / itemsPerView)}%`,
            }}
            transition={{
              type: "tween",
              duration: 0.5,
              ease: "easeInOut",
            }}
            style={{
              width: `${(tools.length / itemsPerView) * 100}%`,
            }}
          >
            {tools.map((tool, index) => (
              <div
                key={`${tool.name}-${index}`}
                className="flex-shrink-0"
                style={{ width: `calc(${100 / tools.length}% - 1.5rem)` }}
              >
                <div className="border border-black/10 p-8 bg-white/50 hover:bg-white/80 transition-all duration-200 aspect-square flex flex-col items-center justify-center gap-4 group">
                  {tool.slug ? (
                    <img 
                      src={`https://cdn.simpleicons.org/${tool.slug}`} 
                      alt={`${tool.name} logo`}
                      className="w-16 h-16 opacity-70 group-hover:opacity-100 transition-opacity"
                    />
                  ) : (
                    <div className="w-16 h-16 bg-black/5 rounded flex items-center justify-center text-xs font-mono text-black/50">
                      {tool.name.substring(0, 2).toUpperCase()}
                    </div>
                  )}
                  <span className="text-sm font-medium text-black/70 group-hover:text-black transition-colors">
                    {tool.name}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Navigation dots */}
        <div className="flex justify-center gap-2 mt-8 overflow-hidden max-w-full flex-wrap px-4">
          {tools.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-200 flex-shrink-0 ${
                index === currentIndex
                  ? "bg-black w-6"
                  : "bg-black/20 hover:bg-black/40"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
