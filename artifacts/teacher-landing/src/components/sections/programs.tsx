import { motion } from "framer-motion";
import { useLanguage } from "@/hooks/use-language";
import { translations } from "@/lib/i18n";
import { Check, Users, MonitorPlay, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Programs() {
  const { lang } = useLanguage();
  const t = translations[lang].programs;

  const programs = [
    { title: t.private, icon: UserCheck, features: t.features.private, popular: false },
    { title: t.group, icon: Users, features: t.features.group, popular: true },
    { title: t.online, icon: MonitorPlay, features: t.features.online, popular: false },
  ];

  return (
    <section id="programs" className="py-20 sm:py-24 bg-card">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {programs.map((program, index) => {
            const Icon = program.icon;
            return (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className={`relative bg-background border rounded-3xl p-7 flex flex-col hover:-translate-y-2 transition-transform duration-300 ${
                  program.popular
                    ? "border-primary shadow-[0_0_35px_rgba(200,140,40,0.18)]"
                    : "border-border"
                }`}
                data-testid={`card-program-${index}`}
              >
                {program.popular && (
                  <div className="absolute top-0 start-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-xs font-bold tracking-wider uppercase whitespace-nowrap">
                    {lang === "en" ? "Most Popular" : "الأكثر طلباً"}
                  </div>
                )}

                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 shrink-0">
                  <Icon className="w-7 h-7" />
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-5">
                  {program.title}
                </h3>

                <ul className="space-y-3 mb-8 flex-1">
                  {program.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-0.5 bg-primary/20 p-0.5 rounded-full text-primary shrink-0">
                        <Check className="w-4 h-4" />
                      </div>
                      <span className="text-sm sm:text-base text-muted-foreground leading-snug">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  className="w-full mt-auto"
                  variant={program.popular ? "default" : "outline"}
                  data-testid={`button-program-cta-${index}`}
                >
                  {t.cta}
                </Button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
