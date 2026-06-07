import { motion } from "framer-motion";
import { useLanguage } from "@/hooks/use-language";
import { translations } from "@/lib/i18n";
import { Calculator, Atom, TestTube, BookText, Languages } from "lucide-react";

export function Subjects() {
  const { lang } = useLanguage();
  const t = translations[lang].subjects;

  const subjects = [
    { name: t.math, icon: Calculator, color: "text-blue-500", bg: "bg-blue-500/10" },
    { name: t.physics, icon: Atom, color: "text-amber-500", bg: "bg-amber-500/10" },
    { name: t.chemistry, icon: TestTube, color: "text-emerald-500", bg: "bg-emerald-500/10" },
    { name: t.arabic, icon: BookText, color: "text-purple-500", bg: "bg-purple-500/10" },
    { name: t.english, icon: Languages, color: "text-rose-500", bg: "bg-rose-500/10" },
  ];

  return (
    <section id="subjects" className="py-20 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t.title}
          </h2>
          <div className="w-16 h-1.5 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {subjects.map((subject, index) => {
            const Icon = subject.icon;
            return (
              <motion.div
                key={subject.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -4 }}
                className="p-5 sm:p-7 rounded-2xl border border-border bg-card shadow-sm hover:shadow-[0_0_30px_rgba(200,140,40,0.12)] hover:border-primary/30 transition-all duration-300 cursor-default flex flex-col items-center text-center"
                data-testid={`card-subject-${index}`}
              >
                <div
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full ${subject.bg} ${subject.color} flex items-center justify-center mb-4`}
                >
                  <Icon className="w-7 h-7 sm:w-8 sm:h-8" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-foreground">{subject.name}</h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
