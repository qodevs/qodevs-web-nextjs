"use client";

import type { Dictionary } from "@/dictionaries";
import { motion } from "framer-motion";
import Image from "next/image";

export function AboutExpertise({ dict }: { dict: Dictionary["about_expertise"] }) {
  return (
    <section className="py-24 px-6 bg-background transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto">
        
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-24">
          <div>
            <div className="flex items-center gap-2 mb-8">
              <span className="w-1.5 h-1.5 bg-muted-foreground" />
              <span className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground uppercase">{dict.tag}</span>
            </div>
            
            <h2 className="text-[21px] min-[360px]:text-[24px] md:text-[28px] lg:text-[32px] font-medium text-muted-foreground leading-[1.5]">
              {/* Neon green star inline */}
              <svg className="inline-block w-6 h-6 mr-3 mb-1 relative -top-1" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="var(--primary)"/>
              </svg>
              <span className="text-foreground">{dict.title_prefix}</span>{dict.title_suffix}
            </h2>
          </div>
          
          {/* Client Logos - Right side, centered vertically and horizontally side by side */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 md:gap-x-8 lg:gap-x-12 w-full lg:w-auto lg:flex-1 transition-all duration-500">
            <Image 
              src="/ref-mementor.png" 
              alt="Mementor" 
              width={260} 
              height={90} 
              className="h-8 min-[400px]:h-10 sm:h-12 md:h-14 lg:h-16 w-auto max-w-full object-contain"
            />
            <Image 
              src="/ref-mobilehealth.png" 
              alt="Mobile Health" 
              width={260} 
              height={90} 
              className="h-8 min-[400px]:h-10 sm:h-12 md:h-14 lg:h-16 w-auto max-w-full object-contain"
            />
          </div>
        </div>

        {/* Big Cards mimicking reference stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
          {dict.cards.map((card, i) => (
            <motion.div
              key={card.tag}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-8 sm:p-12 min-w-0 flex flex-col justify-between min-h-[340px] ${i === 0 ? 'bg-primary text-white' : 'bg-card dark:bg-[#111111]'}`}
            >
              <h3 className={`text-[44px] lg:text-[56px] font-medium tracking-tight ${i === 0 ? 'text-white' : 'text-foreground'}`}>{card.title}</h3>
              <div className={`text-[14px] max-w-[220px] leading-relaxed ${i === 0 ? 'text-white/85' : 'text-muted-foreground'}`}>
                {card.desc}<br/><br/><span className={i === 0 ? 'text-white font-semibold' : 'text-muted-foreground'}>{card.tag}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
