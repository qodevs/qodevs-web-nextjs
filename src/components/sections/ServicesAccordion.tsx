"use client";

import type { Dictionary } from "@/dictionaries";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function ServicesAccordion({ dict }: { dict: Dictionary["services_accordion"] }) {
  const IMAGES = [
    "/images/service-1.jpg",
    "/images/service-2.jpg",
    "/images/service-3.jpg",
    "/images/service-4.jpg",
  ];
  const SERVICES = dict.items.map((item, i) => ({
    id: String(i + 1).padStart(2, "0"),
    title: item.title,
    description: item.desc,
    image: IMAGES[i % IMAGES.length]
  }));

  const [activeService, setActiveService] = useState(SERVICES[0]);

  return (
    <section className="py-16 md:py-24 px-6 bg-background transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto border-t border-border pt-16 md:pt-24">
        
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-12 lg:mb-20">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="w-1.5 h-1.5 bg-muted-foreground" />
              <span className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground uppercase">{dict.tag}</span>
            </div>
            <h2 className="text-[32px] sm:text-[40px] md:text-[56px] font-medium text-foreground leading-tight">
              {dict.title.split("\n").map((line: string, i: number) => <span key={i}>{line}<br/></span>)}
            </h2>
          </div>
          <div className="lg:flex lg:items-end lg:justify-end">
            <p className="text-muted-foreground max-w-sm text-[13px] leading-relaxed">
              {dict.desc}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-start">
          {/* Accordion List */}
          <div className="flex flex-col border-t border-border">
            {SERVICES.map((service: typeof SERVICES[number]) => {
              const isActive = activeService.id === service.id;
              
              return (
                <div 
                  key={service.id}
                  className="border-b border-border py-6 md:py-8 cursor-pointer group"
                  onClick={() => setActiveService(service)}
                >
                  <div className="flex items-start sm:items-center justify-between gap-4 mb-4">
                    <div className="flex items-baseline sm:items-center gap-4 sm:gap-6 min-w-0">
                      <span className={`text-[12px] font-bold shrink-0 ${isActive ? 'text-primary' : 'text-muted-foreground/70 group-hover:text-primary transition-colors'}`}>
                        {service.id}
                      </span>
                      <h3 className={`text-[18px] sm:text-[20px] font-medium transition-colors ${isActive ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}>
                        {service.title}
                      </h3>
                    </div>
                    <ArrowUpRight className={`w-5 h-5 shrink-0 transition-transform ${isActive ? 'text-foreground rotate-45' : 'text-muted-foreground/70 opacity-0 group-hover:opacity-100 group-hover:text-foreground'}`} />
                  </div>
                  
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="pl-8 sm:pl-11 text-muted-foreground sm:pr-8 pb-4 text-[13px] leading-relaxed max-w-[400px]">
                          {service.description}
                        </p>
                        <div className="lg:hidden relative ml-8 sm:ml-11 mt-2 mb-2 aspect-[16/10] rounded-tr-[40px] rounded-bl-[40px] overflow-hidden bg-card">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={service.image}
                            alt={service.title}
                            loading="lazy"
                            className="absolute inset-0 w-full h-full object-cover opacity-80"
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Dynamic Image */}
          <div className="relative h-[600px] w-full lg:sticky lg:top-28 rounded-tr-[80px] rounded-bl-[80px] overflow-hidden bg-card hidden lg:block">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeService.id}
                src={activeService.image}
                alt={activeService.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 w-full h-full object-cover opacity-80"
              />
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}
