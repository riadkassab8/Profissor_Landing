import { motion } from "framer-motion";
import { useLanguage } from "@/hooks/use-language";
import { translations } from "@/lib/i18n";
import { Quote } from "lucide-react";

export function Philosophy() {
  const { lang } = useLanguage();
  const t = translations[lang].philosophy;

  return (
    <section className="py-24 sm:py-32 relative overflow-hidden bg-primary text-primary-foreground">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_white_0%,_transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-6 flex justify-center text-primary-foreground/40"
        >
          <Quote className="w-12 h-12 sm:w-16 sm:h-16" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-snug max-w-4xl mx-auto"
        >
          &ldquo;{t.quote}&rdquo;
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 text-primary-foreground/70 text-base sm:text-lg font-medium"
        >
          &mdash; {lang === "ar" ? "أ. محمد العلي" : "Prof. Mohammed Al-Ali"}
        </motion.p>
      </div>
    </section>
  );
}
