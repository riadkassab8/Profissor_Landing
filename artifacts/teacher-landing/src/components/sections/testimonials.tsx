import { motion } from "framer-motion";
import { useLanguage } from "@/hooks/use-language";
import { translations } from "@/lib/i18n";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useCallback } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Testimonials() {
  const { lang } = useLanguage();
  const t = translations[lang].testimonials;
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    direction: lang === "ar" ? "rtl" : "ltr",
    align: "start",
  });

  useEffect(() => {
    if (!emblaApi) return;
    const interval = setInterval(() => emblaApi.scrollNext(), 4500);
    return () => clearInterval(interval);
  }, [emblaApi]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const testimonials = [
    { text: t.t1, author: t.t1_author, avatar: "/images/testimonial-1.png" },
    { text: t.t2, author: t.t2_author, avatar: "/images/testimonial-2.png" },
    { text: t.t3, author: t.t3_author, avatar: "/images/testimonial-3.png" },
    { text: t.t4, author: t.t4_author, avatar: "/images/testimonial-4.png" },
  ];

  return (
    <section className="py-20 sm:py-24 bg-background overflow-hidden">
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

        <div className="relative max-w-5xl mx-auto">
          <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
            <div className="flex gap-4 sm:gap-6">
              {testimonials.map((testimonial, index) => {
                const parts = testimonial.author.split("-");
                const name = parts[0]?.trim() ?? testimonial.author;
                const role = parts[1]?.trim() ?? "";
                return (
                  <div
                    key={index}
                    className="flex-[0_0_100%] sm:flex-[0_0_calc(50%-12px)] min-w-0"
                    data-testid={`card-testimonial-${index}`}
                  >
                    <div className="bg-card border border-border p-6 sm:p-8 rounded-3xl h-full flex flex-col">
                      <div className="flex text-amber-500 mb-5">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                        ))}
                      </div>
                      <p className="text-sm sm:text-base text-foreground italic mb-6 flex-1 leading-relaxed">
                        &ldquo;{testimonial.text}&rdquo;
                      </p>
                      <div className="flex items-center gap-3 mt-auto">
                        <Avatar className="w-12 h-12 border-2 border-primary/20 shrink-0">
                          <AvatarImage
                            src={testimonial.avatar}
                            alt={name}
                            className="object-cover"
                          />
                          <AvatarFallback>{name[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-semibold text-sm sm:text-base text-foreground">
                            {name}
                          </div>
                          {role && (
                            <div className="text-xs sm:text-sm text-muted-foreground">{role}</div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Navigation arrows */}
          <div className="flex justify-center gap-3 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={scrollPrev}
              className="rounded-full w-10 h-10"
              data-testid="button-testimonial-prev"
            >
              {lang === "ar" ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={scrollNext}
              className="rounded-full w-10 h-10"
              data-testid="button-testimonial-next"
            >
              {lang === "ar" ? (
                <ChevronLeft className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
