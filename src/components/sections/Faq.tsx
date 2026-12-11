"use client";

import { motion } from "framer-motion";
import { FAQ_ITEMS } from "@/lib/seo";

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="relative py-28 bg-black border-t border-white/10">
      <div className="container-custom relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-16"
          >
            <p className="text-xs font-bold tracking-[0.25em] text-[var(--color-brand-gold)] uppercase mb-4">
              Quick Facts & Answers
            </p>
            <h2
              id="faq-heading"
              className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase"
            >
              About Marapathran & MTRX TECH
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FAQ_ITEMS.map((item, index) => (
              <motion.article
                key={item.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="p-8 bg-[#050505] border border-white/10 hover:border-white/25 transition-colors"
              >
                <h3 className="text-lg font-bold text-white mb-4 tracking-tight">
                  {item.question}
                </h3>
                <p className="text-sm text-[var(--color-brand-silver)] font-light leading-relaxed">
                  {item.answer}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
