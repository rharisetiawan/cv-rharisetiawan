"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowUpRight,
  ChevronRight,
  Github,
  Linkedin,
  Mail,
  Globe,
  Rocket,
  Headphones,
  Menu,
  X,
} from "lucide-react";
import type { Content, SocialLink } from "@/lib/content/types";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { Icon } from "@/lib/icons";
import { ThemeToggle } from "./ThemeToggle";
import { LocaleToggle } from "./LocaleToggle";

function SocialIcon({ icon }: { icon: SocialLink["icon"] }) {
  switch (icon) {
    case "github":
      return <Github size={16} />;
    case "linkedin":
      return <Linkedin size={16} />;
    case "mail":
      return <Mail size={16} />;
    case "globe":
      return <Globe size={16} />;
    default:
      return <Globe size={16} />;
  }
}

function scrollTo(id: string) {
  const elem = document.getElementById(id);
  if (elem) elem.scrollIntoView({ behavior: "smooth" });
}

export function HomeView({ content }: { content: Content }) {
  const { loc, t } = useLocale();
  const [navOpen, setNavOpen] = useState(false);

  const navLinks: { id: string; label: string }[] = [
    { id: "home", label: t("nav.home") },
    { id: "expertise", label: t("nav.expertise") },
    { id: "projects", label: t("nav.projects") },
    { id: "experience", label: t("nav.experience") },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-brand-blue selection:text-white pb-10 overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass-panel border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
          <button
            onClick={() => scrollTo("home")}
            className="font-bold text-base sm:text-lg tracking-tight text-left truncate max-w-[60%] sm:max-w-none"
          >
            {content.profile.name}
            <span className="hidden sm:inline">
              , {content.profile.credentials}
            </span>
          </button>

          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-foreground-muted">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="hover:text-foreground transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <LocaleToggle />
            <ThemeToggle />
            <button
              onClick={() => scrollTo("contact")}
              className="hidden sm:inline-flex px-4 py-2 rounded-full bg-brand-blue text-white text-sm font-medium hover:bg-blue-700 transition-all"
            >
              {t("nav.contact")}
            </button>
            <button
              onClick={() => setNavOpen((v) => !v)}
              aria-label="Menu"
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground"
            >
              {navOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {navOpen && (
          <div className="md:hidden border-t border-border bg-elevated">
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-3 text-sm font-medium">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    scrollTo(link.id);
                    setNavOpen(false);
                  }}
                  className="text-left py-2 text-foreground-muted hover:text-foreground transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => {
                  scrollTo("contact");
                  setNavOpen(false);
                }}
                className="text-left py-2 text-brand-blue"
              >
                {t("nav.contact")}
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section
        id="home"
        className="pt-32 sm:pt-40 pb-16 sm:pb-20 px-6 max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-16 relative"
      >
        <div className="absolute top-32 left-0 w-96 h-96 hero-glow rounded-full blur-[120px] -z-10 pointer-events-none" />
        <div className="absolute inset-0 grid-bg -z-20 opacity-60 pointer-events-none" />

        <div className="flex-1 space-y-6 sm:space-y-8 z-10 fade-up">
          <div className="inline-block text-brand-blue font-semibold tracking-wide text-xs sm:text-sm uppercase">
            {loc(content.profile.heroEyebrow)}
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-[1.05] tracking-tighter">
            {content.profile.name},
            <br />
            <span className="text-foreground-muted">
              {content.profile.credentials}
            </span>
          </h1>
          <p className="text-foreground-muted text-base sm:text-lg max-w-xl leading-relaxed">
            {loc(content.profile.bio)}
          </p>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
            <button
              onClick={() => scrollTo("projects")}
              className="px-6 sm:px-8 py-3.5 sm:py-4 bg-brand-blue text-white rounded-lg font-medium hover:bg-blue-700 transition-all flex items-center gap-2 shadow-[0_8px_30px_rgba(0,68,255,0.25)]"
            >
              {t("hero.viewPortfolio")} <ChevronRight size={18} />
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="px-6 sm:px-8 py-3.5 sm:py-4 bg-surface border border-border text-foreground rounded-lg font-medium hover:bg-surface-hover transition-all"
            >
              {t("hero.contactMe")}
            </button>
          </div>
          <div className="flex items-center gap-3 pt-2 text-foreground-muted text-sm">
            {content.profile.socials.map((s) => (
              <a
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center hover:border-brand-blue hover:text-brand-blue transition-colors"
              >
                <SocialIcon icon={s.icon} />
              </a>
            ))}
          </div>
        </div>

        <div className="flex-1 relative w-full max-w-md lg:max-w-lg aspect-square lg:aspect-[4/5] rounded-2xl overflow-hidden glass-panel p-2 fade-up">
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10 pointer-events-none" />
          <Image
            src={content.profile.portraitSrc}
            alt={content.profile.name}
            fill
            sizes="(max-width: 1024px) 90vw, 480px"
            className="object-cover rounded-xl"
            priority
          />
          <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-20 flex items-center gap-3 sm:gap-4 glass-panel px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl">
            <div className="w-9 h-9 sm:w-10 sm:h-10 bg-brand-orange rounded-full flex items-center justify-center">
              <Rocket size={18} className="text-white" />
            </div>
            <div>
              <div className="text-xs sm:text-sm font-semibold text-foreground">
                {loc(content.profile.currentFocusLabel)}
              </div>
              <div className="text-[11px] sm:text-xs text-foreground-muted">
                {loc(content.profile.currentFocusText)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section
        id="expertise"
        className="py-20 sm:py-24 px-6 max-w-7xl mx-auto relative"
      >
        <h2 className="text-2xl font-bold mb-10 sm:mb-12 flex items-center gap-4 before:content-[''] before:w-1 before:h-6 before:bg-brand-blue">
          {loc(content.sections.expertise.title)}
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {content.expertise.map((item) => (
            <div
              key={item.id}
              className="glass-panel p-7 sm:p-8 rounded-2xl hover:border-brand-blue/60 transition-all group"
            >
              <div className="w-12 h-12 bg-brand-blue-soft rounded-xl flex items-center justify-center text-brand-blue mb-6 group-hover:bg-brand-blue group-hover:text-white transition-all">
                <Icon name={item.icon} size={22} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">
                {loc(item.title)}
              </h3>
              <p className="text-foreground-muted leading-relaxed text-sm">
                {loc(item.description)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Experience timeline */}
      <section
        id="experience"
        className="py-24 sm:py-32 px-6 max-w-4xl mx-auto flex flex-col items-center"
      >
        <h2 className="text-3xl font-bold mb-16 sm:mb-20 relative text-foreground text-center">
          {loc(content.sections.experience.title)}
          <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-12 h-1 bg-brand-orange rounded-full"></span>
        </h2>

        <div className="w-full relative">
          <div className="absolute left-3 top-2 bottom-6 w-px bg-border" />

          <div className="space-y-14 sm:space-y-16">
            {content.experiences.map((exp) => (
              <div key={exp.id} className="relative pl-12 group">
                <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full flex items-center justify-center bg-background">
                  {exp.current ? (
                    <div className="w-3 h-3 rounded-full bg-brand-orange shadow-[0_0_15px_rgba(249,115,22,0.8)]" />
                  ) : (
                    <div className="w-3 h-3 rounded-full border-2 border-foreground-soft bg-transparent" />
                  )}
                </div>

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-4 mb-2">
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                    {loc(exp.role)}
                  </h3>
                  <span
                    className={`text-xs sm:text-sm font-medium px-3 sm:px-4 py-1.5 rounded-full inline-block w-fit ${
                      exp.current
                        ? "text-brand-orange bg-brand-orange-soft"
                        : "text-foreground-muted bg-surface border border-border"
                    }`}
                  >
                    {exp.period}
                  </span>
                </div>

                <div className="text-brand-blue text-base sm:text-lg font-medium mb-3">
                  {t("experience.at")} {exp.organization}
                </div>
                <p className="text-foreground-muted leading-relaxed">
                  {loc(exp.description)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 sm:py-20 border-y border-border bg-surface/40">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 text-center divide-y md:divide-y-0 md:divide-x divide-border">
          {content.stats.map((stat) => (
            <div key={stat.id} className="pt-6 md:pt-0">
              <div className="text-5xl lg:text-6xl font-black text-foreground mb-2 flex items-center justify-center">
                {stat.value}
                <span
                  className={`text-4xl ml-1 ${
                    stat.accent === "orange"
                      ? "text-brand-orange"
                      : "text-brand-blue"
                  }`}
                >
                  {stat.suffix}
                </span>
              </div>
              <div className="text-foreground-muted tracking-widest text-xs font-semibold uppercase">
                {loc(stat.label)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tech stack */}
      <section className="pt-20 sm:pt-24 pb-12 px-6 max-w-7xl mx-auto text-center flex flex-col items-center">
        <h3 className="text-lg font-bold text-foreground mb-2 tracking-wide">
          {t("techStack.title")}
        </h3>
        <p className="text-foreground-muted text-sm mb-10 max-w-lg mx-auto">
          {t("techStack.subtitle")}
        </p>
        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16 opacity-70 text-foreground hover:opacity-100 transition-all duration-500">
          <Icon name="code" size={36} />
          <Icon name="database" size={36} />
          <Icon name="layout" size={36} />
          <Icon name="github" size={36} />
          <Icon name="settings" size={36} />
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 sm:py-24 px-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-10 sm:mb-12 gap-4">
          <h2 className="text-2xl font-bold flex items-center gap-4 before:content-[''] before:w-1 before:h-6 before:bg-brand-orange">
            {loc(content.sections.projects.title)}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {content.projects.map((p) => (
            <article
              key={p.id}
              className="group rounded-2xl overflow-hidden glass-panel"
            >
              <div className="h-56 sm:h-64 w-full relative overflow-hidden bg-surface">
                <div
                  className={`absolute inset-0 ${
                    p.accent === "orange"
                      ? "bg-gradient-to-br from-brand-orange/15 to-transparent"
                      : "bg-gradient-to-br from-brand-blue/15 to-transparent"
                  }`}
                />
                <div className="absolute inset-0 group-hover:scale-105 transition-transform duration-700 flex items-center justify-center">
                  <Icon
                    name={p.icon}
                    size={72}
                    className={
                      p.accent === "orange"
                        ? "text-brand-orange/30"
                        : "text-brand-blue/30"
                    }
                  />
                </div>
              </div>
              <div className="p-7 sm:p-8">
                <div className="flex items-center gap-2 mb-4 flex-wrap">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-bold uppercase tracking-wider text-foreground-muted bg-surface border border-border px-2 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-brand-blue transition-colors">
                  {loc(p.title)}
                </h3>
                <p className="text-sm text-foreground-muted mb-6 leading-relaxed">
                  {loc(p.description)}
                </p>
                {p.caseStudyUrl ? (
                  <a
                    href={p.caseStudyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-brand-blue font-semibold hover:gap-3 transition-all"
                  >
                    {t("projects.caseStudy")} <ArrowUpRight size={16} />
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Education */}
      {content.educations.length > 0 && (
        <section
          id="education"
          className="py-16 sm:py-20 px-6 max-w-4xl mx-auto"
        >
          <h2 className="text-2xl font-bold mb-10 flex items-center gap-4 before:content-[''] before:w-1 before:h-6 before:bg-brand-blue">
            {loc(content.sections.education.title)}
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {content.educations.map((edu) => (
              <div
                key={edu.id}
                className="glass-panel p-6 rounded-2xl"
              >
                <h3 className="text-lg font-bold text-foreground mb-1">
                  {loc(edu.degree)}
                </h3>
                <div className="text-brand-blue text-sm font-medium mb-2">
                  {edu.institution}{" "}
                  <span className="text-foreground-soft">· {edu.period}</span>
                </div>
                {edu.description && (
                  <p className="text-foreground-muted text-sm leading-relaxed">
                    {loc(edu.description)}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Lifestyle */}
      <section className="py-12 px-6 max-w-5xl mx-auto">
        <div className="glass-panel p-10 md:p-14 rounded-3xl relative overflow-hidden">
          <div className="absolute right-0 bottom-0 pointer-events-none opacity-20">
            <Headphones size={220} className="text-brand-blue -mb-12 -mr-12" />
          </div>
          <div className="relative z-10 grid md:grid-cols-[1fr_auto] gap-8 items-center">
            <div>
              <div className="flex items-center gap-2 text-brand-orange text-sm font-bold tracking-wider mb-4 uppercase">
                <span className="w-6 h-0.5 bg-brand-orange"></span>{" "}
                {loc(content.lifestyle.eyebrow)}
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                {loc(content.lifestyle.title)}
              </h2>
              <p className="text-foreground-muted">
                {loc(content.lifestyle.body)}
              </p>
            </div>
            <div className="flex items-end gap-1 h-16 w-24">
              {[0.6, 0.9, 0.4, 1, 0.5, 0.8].map((h, i) => (
                <div
                  key={i}
                  className="eq-bar w-3 bg-brand-blue/70 rounded-t-sm"
                  style={{
                    height: `${h * 100}%`,
                    animationDelay: `${i * 0.15}s`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="py-20 sm:py-24 px-6 relative flex flex-col items-center"
      >
        <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-brand-blue/5 to-transparent pointer-events-none z-0" />
        <div className="max-w-xl w-full text-center relative z-10">
          <h2 className="text-3xl font-bold mb-4 text-foreground">
            {loc(content.contact.heading)}
          </h2>
          <p className="text-foreground-muted text-sm mb-10">
            {loc(content.contact.body)}
          </p>

          <form
            className="glass-panel p-7 sm:p-8 rounded-2xl text-left space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              const subject = encodeURIComponent(
                String(fd.get("subject") ?? "Inquiry"),
              );
              const body = encodeURIComponent(
                `From: ${fd.get("name")} <${fd.get("email")}>\n\n${fd.get(
                  "message",
                )}`,
              );
              window.location.href = `mailto:${content.profile.email}?subject=${subject}&body=${body}`;
            }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label
                  htmlFor="contact-name"
                  className="text-xs font-semibold text-foreground-muted"
                >
                  {loc(content.contact.formLabels.name)}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder={loc(content.contact.placeholders.name)}
                  className="w-full border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand-blue transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="contact-email"
                  className="text-xs font-semibold text-foreground-muted"
                >
                  {loc(content.contact.formLabels.email)}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder={loc(content.contact.placeholders.email)}
                  className="w-full border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand-blue transition-colors"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label
                htmlFor="contact-subject"
                className="text-xs font-semibold text-foreground-muted"
              >
                {loc(content.contact.formLabels.subject)}
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder={loc(content.contact.placeholders.subject)}
                className="w-full border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand-blue transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="contact-message"
                className="text-xs font-semibold text-foreground-muted"
              >
                {loc(content.contact.formLabels.message)}
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                placeholder={loc(content.contact.placeholders.message)}
                rows={4}
                className="w-full border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand-blue transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-brand-blue hover:bg-blue-700 text-white font-semibold py-4 rounded-lg transition-colors"
            >
              {loc(content.contact.formLabels.submit)}
            </button>
            <p className="text-center text-xs text-foreground-soft mt-4">
              {loc(content.contact.formLabels.preferEmail)}{" "}
              <a
                href={`mailto:${content.profile.email}`}
                className="text-brand-blue hover:underline"
              >
                {content.profile.email}
              </a>
            </p>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border pt-16 pb-8 px-6 mt-16 relative z-10 w-full bg-surface/40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-2 text-foreground">
              {loc(content.footer.headline)}{" "}
              <br />
              <span className="text-brand-blue">
                {loc(content.footer.headlineAccent)}
              </span>
            </h2>
            <p className="text-foreground-muted text-sm max-w-sm mt-6">
              {loc(content.footer.body)}
            </p>
          </div>
          <div className="flex flex-col items-start md:items-end">
            <a
              href={`mailto:${content.profile.email}`}
              className="text-xl md:text-2xl font-bold hover:text-brand-blue transition-colors mb-4 border-b-2 border-transparent hover:border-brand-blue text-foreground"
            >
              {content.profile.email}
            </a>
            <div className="flex items-center gap-3">
              {content.profile.socials.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-brand-blue hover:border-brand-blue hover:text-white transition-colors"
                >
                  <SocialIcon icon={s.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-foreground-soft pt-8 border-t border-border/60">
          <p>
            © {new Date().getFullYear()} {content.profile.name}.{" "}
            {t("footer.rights")}
          </p>
        </div>
      </footer>
    </div>
  );
}
