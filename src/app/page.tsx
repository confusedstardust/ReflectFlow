"use client";

import { motion } from "motion/react";
import Link from "next/link";
import {
  PenLine,
  TrendingUp,
  Lightbulb,
  GitGraph,
  ArrowRight,
  Eye,
} from "lucide-react";
import { LangToggle } from "@/components/shared/lang-toggle";
import { useT } from "@/lib/i18n/LanguageProvider";

export default function LandingPage() {
  const { t } = useT();

  const steps = [
    {
      icon: PenLine,
      title: t("landing.step1.title"),
      description: t("landing.step1.desc"),
    },
    {
      icon: Eye,
      title: t("landing.step2.title"),
      description: t("landing.step2.desc"),
    },
    {
      icon: Lightbulb,
      title: t("landing.step3.title"),
      description: t("landing.step3.desc"),
    },
    {
      icon: TrendingUp,
      title: t("landing.step4.title"),
      description: t("landing.step4.desc"),
    },
  ];

  const features = [
    {
      icon: PenLine,
      title: t("landing.feature.workspace.title"),
      description: t("landing.feature.workspace.desc"),
    },
    {
      icon: Eye,
      title: t("landing.feature.ai.title"),
      description: t("landing.feature.ai.desc"),
    },
    {
      icon: TrendingUp,
      title: t("landing.feature.timeline.title"),
      description: t("landing.feature.timeline.desc"),
    },
    {
      icon: GitGraph,
      title: t("landing.feature.flow.title"),
      description: t("landing.feature.flow.desc"),
    },
    {
      icon: Lightbulb,
      title: t("landing.feature.interpretation.title"),
      description: t("landing.feature.interpretation.desc"),
    },
  ];

  return (
    <div className="min-h-screen bg-calm-bg">
      {/* Lang toggle — top right */}
      <div className="absolute top-4 right-4 z-10">
        <LangToggle />
      </div>

      {/* Hero */}
      <section className="px-6 py-24 md:py-36 max-w-3xl mx-auto text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-calm-text mb-6 leading-tight">
            {t("landing.hero.line1")}
            <br />
            <span className="text-calm-human">{t("landing.hero.line2")}</span>
          </h1>
          <p className="text-lg text-calm-muted max-w-xl mx-auto mb-10 leading-relaxed">
            {t("landing.hero.description")}
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/gate"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-calm-accent text-white font-medium text-sm hover:bg-calm-accent/90 transition-all"
            >
              {t("landing.hero.enter")}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-calm-border text-calm-text font-medium text-sm hover:bg-calm-border/20 transition-all"
            >
              {t("landing.hero.github")}
            </a>
          </div>
        </motion.div>
      </section>

      {/* How it works */}
      <section className="px-6 py-20 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold text-calm-text text-center mb-12">
          {t("landing.how.title")}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="text-center p-6"
            >
              <div className="w-10 h-10 rounded-full bg-calm-accent/10 text-calm-accent flex items-center justify-center mx-auto mb-4">
                <step.icon className="w-5 h-5" />
              </div>
              <p className="text-xs font-medium text-calm-muted mb-1">
                {t("landing.how.title")} {i + 1}
              </p>
              <h3 className="text-sm font-medium text-calm-text mb-2">
                {step.title}
              </h3>
              <p className="text-xs text-calm-muted leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Philosophy */}
      <section className="px-6 py-20 max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-semibold text-calm-text mb-4">
            {t("landing.philosophy.title")}
          </h2>
          <p className="text-sm text-calm-muted leading-relaxed max-w-lg mx-auto">
            {t("landing.philosophy.desc")}
          </p>
        </motion.div>
      </section>

      {/* Features */}
      <section className="px-6 py-20 max-w-5xl mx-auto">
        <h2 className="text-2xl font-semibold text-calm-text text-center mb-12">
          {t("landing.features.title")}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.1 }}
              className="p-6 rounded-xl border border-calm-border bg-calm-surface hover:border-calm-accent/20 hover:bg-calm-accent/[0.02] transition-all"
            >
              <div className="w-8 h-8 rounded-lg bg-calm-accent/10 text-calm-accent flex items-center justify-center mb-3">
                <feature.icon className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-medium text-calm-text mb-1">
                {feature.title}
              </h3>
              <p className="text-xs text-calm-muted leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Research Question */}
      <section className="px-6 py-20 max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-lg font-medium text-calm-text mb-3">
            {t("landing.research.title")}
          </h2>
          <p className="text-sm text-calm-muted italic">
            {t("landing.research.question")}
          </p>
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {t("landing.research.tags")
              .split(" · ")
              .map((tag: string) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs bg-calm-border/30 text-calm-muted"
                >
                  {tag}
                </span>
              ))}
          </div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 text-center">
        <Link
          href="/gate"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-calm-accent text-white font-medium text-sm hover:bg-calm-accent/90 transition-all"
        >
          {t("landing.cta")}
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 text-center border-t border-calm-border">
        <p className="text-xs text-calm-muted">{t("landing.footer")}</p>
      </footer>
    </div>
  );
}
