import { motion } from "framer-motion";
import { useLanguage } from "@/hooks/use-language";
import { translations } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Send, MessageCircle } from "lucide-react";

export function Contact() {
  const { lang } = useLanguage();
  const t = translations[lang].contact;
  const subjectsT = translations[lang].subjects;

  return (
    <section id="contact" className="py-20 sm:py-24 bg-background relative">
      <div className="container mx-auto px-4 max-w-5xl">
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
          <p className="mt-4 text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
            {lang === "en"
              ? "Ready to start your journey? Send a message to schedule a consultation or ask any questions."
              : "هل أنت مستعد لبدء رحلتك؟ أرسل رسالة لتحديد موعد استشارة أو لطرح أي أسئلة."}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: lang === "ar" ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-card border border-border rounded-3xl p-6 sm:p-8">
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">{t.name}</label>
                    <Input
                      placeholder={t.name}
                      className="bg-background"
                      data-testid="input-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">{t.phone}</label>
                    <Input
                      placeholder={t.phone}
                      type="tel"
                      className="bg-background"
                      data-testid="input-phone"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">{t.email}</label>
                  <Input
                    placeholder={t.email}
                    type="email"
                    className="bg-background"
                    data-testid="input-email"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">{t.subject}</label>
                  <Select>
                    <SelectTrigger className="bg-background" data-testid="select-subject">
                      <SelectValue placeholder={t.subject} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="math">{subjectsT.math}</SelectItem>
                      <SelectItem value="physics">{subjectsT.physics}</SelectItem>
                      <SelectItem value="chemistry">{subjectsT.chemistry}</SelectItem>
                      <SelectItem value="arabic">{subjectsT.arabic}</SelectItem>
                      <SelectItem value="english">{subjectsT.english}</SelectItem>
                      <SelectItem value="other">{lang === "en" ? "Other" : "أخرى"}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">{t.message}</label>
                  <Textarea
                    placeholder={t.message}
                    className="bg-background min-h-[110px] resize-none"
                    data-testid="textarea-message"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 text-base gap-2"
                  data-testid="button-submit-contact"
                >
                  {t.submit}
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </div>
          </motion.div>

          {/* WhatsApp panel */}
          <motion.div
            initial={{ opacity: 0, x: lang === "ar" ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col justify-center items-center text-center p-8 sm:p-12 bg-primary/5 rounded-3xl border border-primary/20"
          >
            <div className="w-20 h-20 bg-green-500/10 text-green-600 rounded-full flex items-center justify-center mb-6 shrink-0">
              <MessageCircle className="w-10 h-10" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3">
              {lang === "en" ? "Need a quicker response?" : "تريد رداً أسرع؟"}
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground mb-8 leading-relaxed">
              {lang === "en"
                ? "Reach out directly via WhatsApp. I usually reply within a few hours."
                : "تواصل مباشرة عبر واتساب. عادةً أرد خلال بضع ساعات."}
            </p>
            <Button
              size="lg"
              className="bg-green-600 hover:bg-green-700 text-white w-full h-13 text-base rounded-full gap-2"
              data-testid="button-whatsapp"
            >
              <MessageCircle className="w-5 h-5 shrink-0" />
              {t.whatsapp}
            </Button>

            <div className="mt-10 w-full border-t border-primary/15 pt-8 space-y-3 text-sm text-muted-foreground">
              <p className="font-semibold text-foreground text-base">
                {lang === "en" ? "Contact Information" : "معلومات التواصل"}
              </p>
              <p>
                {lang === "en" ? "Email:" : "البريد:"}{" "}
                <span className="text-primary font-medium">mohammed.alali@edu.com</span>
              </p>
              <p>
                {lang === "en" ? "Location:" : "المنطقة:"}{" "}
                <span className="text-primary font-medium">
                  {lang === "en" ? "Cairo, Egypt" : "القاهرة، مصر"}
                </span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
