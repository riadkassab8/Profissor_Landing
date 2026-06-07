import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Subjects } from "@/components/sections/subjects";
import { Philosophy } from "@/components/sections/philosophy";
import { Stats } from "@/components/sections/stats";
import { Programs } from "@/components/sections/programs";
import { Contact } from "@/components/sections/contact";
import { Navbar } from "@/components/layout/navbar";
import { useLanguage } from "@/hooks/use-language";

export default function Home() {
  const { lang } = useLanguage();

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Subjects />
        <Philosophy />
        <Stats />
        <Programs />
        <Contact />
      </main>

      <footer className="bg-card border-t border-border py-8 text-center">
        <p className="text-sm text-muted-foreground">
          {lang === "ar"
            ? `© ${new Date().getFullYear()} أ. محمد العلي. جميع الحقوق محفوظة.`
            : `© ${new Date().getFullYear()} Prof. Mohammed Al-Ali. All rights reserved.`}
        </p>
      </footer>
    </div>
  );
}
