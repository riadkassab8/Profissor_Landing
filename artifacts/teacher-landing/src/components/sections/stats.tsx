import { useInView } from "framer-motion";
import { useLanguage } from "@/hooks/use-language";
import { useRef, useState, useEffect } from "react";

function Counter({
  end,
  duration = 2,
  prefix = "",
  suffix = "",
  label,
}: {
  end: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  label: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const step = end / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [isInView, end, duration]);

  return (
    <div ref={ref} className="flex flex-col items-center text-center px-4 py-6" data-testid={`stat-${label}`}>
      <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-2 tabular-nums">
        {prefix}{count}{suffix}
      </div>
      <div className="text-sm sm:text-base text-muted-foreground font-medium">{label}</div>
    </div>
  );
}

export function Stats() {
  const { lang } = useLanguage();

  return (
    <section className="py-16 sm:py-20 bg-card border-y border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4">
          <Counter end={500} prefix="+" label={lang === "en" ? "Students" : "طالب"} />
          <Counter end={10} label={lang === "en" ? "Years Experience" : "سنوات خبرة"} />
          <Counter end={98} suffix="%" label={lang === "en" ? "Success Rate" : "معدل نجاح"} />
          <Counter end={2000} prefix="+" label={lang === "en" ? "Sessions" : "جلسة"} />
        </div>
      </div>
    </section>
  );
}
