import { motion } from "framer-motion";
import { useLanguage } from "@/hooks/use-language";
import { translations } from "@/lib/i18n";
import { GraduationCap, Award, Brain } from "lucide-react";

export function About() {
  const { lang } = useLanguage();
  const t = translations[lang].about;

  return (
    <section id="about" className="py-20 sm:py-24 bg-card relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: lang === "ar" ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative max-w-sm mx-auto lg:max-w-md">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl -z-10 translate-x-4 translate-y-4" />
              <img
                src="/images/teacher.png"
                alt={t.name}
                className="w-full aspect-square object-cover rounded-3xl shadow-2xl border-4 border-background"
              />
              {/* Floating experience badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
                className="absolute -bottom-5 -end-4 sm:-end-6 bg-background p-3 sm:p-4 rounded-2xl shadow-xl border border-border flex items-center gap-3"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                  <Award className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <div className="font-bold text-lg sm:text-xl text-foreground">10+</div>
                  <div className="text-xs sm:text-sm text-muted-foreground whitespace-nowrap">
                    {t.experience}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: lang === "ar" ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2 mt-8 lg:mt-0"
          >
            <h2 className="text-xs sm:text-sm font-bold text-primary tracking-widest uppercase mb-2">
              {t.title}
            </h2>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-5">
              {t.name}
            </h3>

            <p className="text-base sm:text-lg text-muted-foreground mb-8 leading-relaxed">
              {t.passion}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">
                    {lang === "en" ? "Education" : "التعليم"}
                  </h4>
                  <p className="text-sm text-muted-foreground">{t.degree}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-accent/10 flex items-center justify-center text-primary shrink-0">
                  <Brain className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">
                    {lang === "en" ? "Methodology" : "المنهجية"}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {lang === "en" ? "Analytical Thinking" : "التفكير التحليلي"}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
