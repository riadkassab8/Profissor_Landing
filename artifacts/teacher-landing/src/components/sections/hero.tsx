import { motion } from "framer-motion";
import { useLanguage } from "@/hooks/use-language";
import { translations } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";

export function Hero() {
  const { lang } = useLanguage();
  const t = translations[lang].hero;
  const isRtl = lang === "ar";

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background pt-20"
    >
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 60, -40, 0], y: [0, -60, 50, 0], scale: [1, 1.2, 0.85, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[15%] -start-[10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -40, 50, 0], y: [0, 70, -50, 0], scale: [1, 0.9, 1.1, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[35%] -end-[10%] w-[35%] h-[55%] rounded-full bg-amber-400/10 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, 30, -20, 0], y: [0, -30, 40, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[10%] start-[20%] w-[25%] h-[30%] rounded-full bg-primary/8 blur-[80px]"
        />
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-8"
        >
          <BookOpen className="w-4 h-4 shrink-0" />
          <span className="text-sm font-semibold tracking-wide">{t.subtitle}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground mb-6 leading-tight"
        >
          {t.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed"
        >
          {t.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Button
            size="lg"
            className="h-13 px-8 text-base sm:text-lg rounded-full shadow-xl hover:scale-105 transition-transform"
            asChild
            data-testid="button-book-session"
          >
            <a href="#contact" className="flex items-center gap-2">
              {t.cta}
              {isRtl ? (
                <ArrowLeft className="w-5 h-5" />
              ) : (
                <ArrowRight className="w-5 h-5" />
              )}
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
