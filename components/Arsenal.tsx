"use client";

import { motion } from "framer-motion";
import Section from "./Section";
import AnimatedHeading from "./AnimatedHeading";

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
  { name: "Gemini", slug: "googlegemini" },
  { name: "CrewAI", slug: "custom:https://www.insightpartners.com/wp-content/uploads/2025/09/crew_ai_transparent.png" },
  { name: "LangGraph", slug: "custom:https://avatars.githubusercontent.com/u/126733545?s=200&v=4" },
  { name: "Node.js", slug: "nodedotjs" },
  { name: "Power BI", slug: "custom:https://images.icon-icons.com/2699/PNG/512/microsoft_powerbi_logo_icon_169958.png" },
  { name: "Grafana", slug: "grafana" },
];

export default function Arsenal() {
  // Duplicate the tools array for seamless infinite loop
  const duplicatedTools = [...tools, ...tools, ...tools];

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

        {/* Infinite scroll container */}
        <div className="relative overflow-hidden py-8">
          <motion.div
            className="flex gap-8 md:gap-12"
            animate={{
              x: [0, -100 * tools.length],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 40,
                ease: "linear",
              },
            }}
          >
            {duplicatedTools.map((tool, index) => (
              <div
                key={`${tool.name}-${index}`}
                className="flex-shrink-0 w-32 h-32"
              >
                <div className="border border-black/10 p-6 bg-transparent hover:bg-white/50 transition-all duration-200 h-full flex flex-col items-center justify-center gap-3 group">
                  {tool.slug ? (
                    <img 
                      src={tool.slug.startsWith('custom:') ? tool.slug.replace('custom:', '') : `https://cdn.simpleicons.org/${tool.slug}/000000`}
                      alt={`${tool.name} logo`}
                      className={`${tool.name === 'CrewAI' || tool.name === 'Power BI' ? 'w-20 h-20' : 'w-12 h-12'} opacity-60 group-hover:opacity-100 transition-opacity object-contain`}
                      style={{ 
                        filter: tool.name === 'LangGraph' ? 'grayscale(100%) contrast(0%) brightness(0)' : 'none',
                        mixBlendMode: 'normal'
                      }}
                    />
                  ) : (
                    <div className="w-12 h-12 flex items-center justify-center">
                      <span className="text-xs font-mono font-semibold text-black/40 group-hover:text-black/70 transition-colors text-center leading-tight">
                        {tool.name}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <p className="text-center text-sm text-black/50 mt-6 code-accent">
          [CONTINUOUS_DEPLOYMENT]
        </p>
      </motion.div>
    </Section>
  );
}
