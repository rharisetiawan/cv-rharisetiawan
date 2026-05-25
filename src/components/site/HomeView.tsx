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
  MapPin,
  Menu,
  X,
} from "lucide-react";
import type { Content, SocialLink } from "@/lib/content/types";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { Icon } from "@/lib/icons";
import { ThemeToggle } from "./ThemeToggle";
import { LocaleToggle } from "./LocaleToggle";
import { ScrollReveal } from "./ScrollReveal";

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
      <ScrollReveal />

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
        className="relative pt-32 sm:pt-40 pb-20 sm:pb-28 px-6 max-w-7xl mx-auto"
      >
        <div className="mesh-bg" aria-hidden="true" />
        <div className="absolute inset-0 dot-bg -z-10 opacity-70 pointer-events-none" />

        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
          <div className="space-y-7 sm:space-y-8 z-10 reveal is-visible">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-surface/60 backdrop-blur text-xs sm:text-sm font-medium text-foreground-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-brand-blue opacity-60 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-blue" />
              </span>
              {loc(content.profile.heroEyebrow)}
            </div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] font-bold leading-[0.95] tracking-tighter">
              <span className="gradient-text">{content.profile.name}</span>
              <span className="block text-foreground-muted text-3xl sm:text-4xl lg:text-5xl mt-3 font-medium tracking-tight">
                {content.profile.credentials}
              </span>
            </h1>
            <p className="text-foreground-muted text-base sm:text-lg max-w-xl leading-relaxed">
              {loc(content.profile.bio)}
            </p>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <button
                onClick={() => scrollTo("projects")}
                className="group px-6 sm:px-8 py-3.5 sm:py-4 bg-brand-blue text-white rounded-full font-semibold hover:bg-blue-700 transition-all flex items-center gap-2 shadow-[0_12px_40px_-10px_var(--glow-blue)]"
              >
                {t("hero.viewPortfolio")}
                <ChevronRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
              <button
                onClick={() => scrollTo("contact")}
                className="px-6 sm:px-8 py-3.5 sm:py-4 glass-panel text-foreground rounded-full font-semibold hover:bg-surface-hover transition-all"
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
                  className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-brand-blue hover:text-brand-blue hover:-translate-y-0.5 transition-all"
                >
                  <SocialIcon icon={s.icon} />
                </a>
              ))}
            </div>
          </div>

          {/* Portrait + bento tiles */}
          <div className="relative w-full max-w-md lg:max-w-none mx-auto reveal reveal-delay-2 is-visible">
            <div className="absolute -inset-8 -z-10 opacity-70">
              <div
                className="aurora-blob top-0 left-1/4 w-2/3 h-2/3"
                style={{ background: "radial-gradient(circle, var(--glow-blue), transparent 60%)" }}
              />
              <div
                className="aurora-blob bottom-0 right-0 w-1/2 h-1/2"
                style={{ background: "radial-gradient(circle, var(--glow-violet), transparent 60%)" }}
              />
            </div>
            <div className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden glass-panel p-2">
              <Image
                src={content.profile.portraitSrc}
                alt={content.profile.name}
                fill
                sizes="(max-width: 1024px) 90vw, 520px"
                className="object-cover rounded-[1.4rem]"
                priority
              />
              <div className="absolute inset-2 rounded-[1.4rem] bg-gradient-to-t from-background/70 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Floating bento mini-tiles */}
            <div className="absolute -bottom-5 left-2 sm:-left-4 z-20 glass-panel rounded-2xl px-4 py-3 flex items-center gap-3 float-soft max-w-[80%]">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-orange to-brand-orange/70 flex items-center justify-center shrink-0">
                <Rocket size={18} className="text-white" />
              </div>
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-semibold text-foreground truncate">
                  {loc(content.profile.currentFocusLabel)}
                </div>
                <div className="text-[11px] sm:text-xs text-foreground-muted truncate">
                  {loc(content.profile.currentFocusText)}
                </div>
              </div>
            </div>

            <div
              className="absolute -top-4 -right-2 sm:-right-4 z-20 glass-panel rounded-2xl px-4 py-3 flex items-center gap-3 float-soft"
              style={{ animationDelay: "1.5s" }}
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-blue to-brand-violet flex items-center justify-center shrink-0">
                <MapPin size={18} className="text-white" />
              </div>
              <div>
                <div className="text-[10px] sm:text-[11px] uppercase tracking-widest text-foreground-soft font-semibold">
                  {t("hero.basedIn")}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-foreground">
                  {loc(content.profile.location)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section
        id="expertise"
        className="py-20 sm:py-28 px-6 max-w-7xl mx-auto relative"
      >
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12 sm:mb-16 reveal">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-blue">
              02 — {t("nav.expertise")}
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tighter text-foreground sm:text-right max-w-xl">
            {loc(content.sections.expertise.title)}
          </h2>
        </div>
        <div className="grid md:grid-cols-6 gap-5 sm:gap-6">
          {content.expertise.map((item, idx) => {
            const featured = idx === 0;
            return (
              <div
                key={item.id}
                className={`glass-panel card-hover gradient-border p-7 sm:p-8 rounded-2xl group reveal ${
                  featured
                    ? "md:col-span-3 md:row-span-2 md:p-10"
                    : "md:col-span-3"
                } ${
                  idx === 0 ? "" : idx === 1 ? "reveal-delay-1" : "reveal-delay-2"
                }`}
              >
                <div
                  className={`rounded-xl flex items-center justify-center text-white bg-gradient-to-br from-brand-blue to-brand-violet mb-6 transition-transform group-hover:scale-110 ${
                    featured ? "w-14 h-14" : "w-12 h-12"
                  }`}
                >
                  <Icon name={item.icon} size={featured ? 26 : 22} />
                </div>
                <h3
                  className={`font-display font-bold mb-3 text-foreground tracking-tight ${
                    featured ? "text-2xl sm:text-3xl" : "text-xl"
                  }`}
                >
                  {loc(item.title)}
                </h3>
                <p
                  className={`text-foreground-muted leading-relaxed ${
                    featured ? "text-base" : "text-sm"
                  }`}
                >
                  {loc(item.description)}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Experience timeline */}
      <section
        id="experience"
        className="py-24 sm:py-32 px-6 max-w-4xl mx-auto flex flex-col items-center"
      >
        <div className="flex flex-col items-center gap-3 mb-16 sm:mb-20 reveal">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-orange">
            03 — {t("nav.experience")}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tighter text-foreground text-center">
            {loc(content.sections.experience.title)}
          </h2>
        </div>

        <div className="w-full relative">
          <div className="absolute left-3 top-2 bottom-6 w-px bg-gradient-to-b from-brand-blue via-brand-violet to-brand-orange opacity-40" />

          <div className="space-y-14 sm:space-y-16">
            {content.experiences.map((exp, i) => (
              <div
                key={exp.id}
                className={`relative pl-12 group reveal ${
                  i === 0
                    ? ""
                    : i === 1
                      ? "reveal-delay-1"
                      : "reveal-delay-2"
                }`}
              >
                <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full flex items-center justify-center bg-background">
                  {exp.current ? (
                    <div className="w-3 h-3 rounded-full bg-brand-orange shadow-[0_0_15px_var(--color-brand-orange)]" />
                  ) : (
                    <div className="w-3 h-3 rounded-full border-2 border-foreground-soft bg-transparent" />
                  )}
                </div>

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-4 mb-2">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground tracking-tight">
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

      {/* Stats — bento cards */}
      <section className="py-16 sm:py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {content.stats.map((stat, idx) => (
            <div
              key={stat.id}
              className={`glass-panel card-hover rounded-2xl p-7 sm:p-8 reveal ${
                idx === 0
                  ? ""
                  : idx === 1
                    ? "reveal-delay-1"
                    : "reveal-delay-2"
              }`}
            >
              <div className="font-display text-5xl lg:text-6xl font-bold text-foreground mb-2 flex items-baseline">
                {stat.value}
                <span
                  className={`text-3xl ml-1 ${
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

      {/* Tech stack — marquee */}
      <section className="pt-20 sm:pt-24 pb-12 max-w-7xl mx-auto text-center flex flex-col items-center reveal">
        <h3 className="font-display text-lg sm:text-xl font-bold text-foreground mb-2 tracking-tight px-6">
          {t("techStack.title")}
        </h3>
        <p className="text-foreground-muted text-sm mb-10 max-w-lg mx-auto px-6">
          {t("techStack.subtitle")}
        </p>
        <div className="marquee w-full">
          <div className="marquee-track text-foreground-muted">
            {Array.from({ length: 2 }).map((_, group) => (
              <div
                key={group}
                className="flex items-center gap-16 px-8"
                aria-hidden={group === 1}
              >
                <Icon name="code" size={36} />
                <Icon name="database" size={36} />
                <Icon name="layout" size={36} />
                <Icon name="github" size={36} />
                <Icon name="settings" size={36} />
                <Icon name="code" size={36} />
                <Icon name="database" size={36} />
                <Icon name="layout" size={36} />
                <Icon name="github" size={36} />
                <Icon name="settings" size={36} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 sm:py-28 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12 sm:mb-16 reveal">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-orange">
              04 — {t("nav.projects")}
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tighter text-foreground sm:text-right max-w-xl">
            {loc(content.sections.projects.title)}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          {content.projects.map((p, i) => (
            <article
              key={p.id}
              className={`group card-hover rounded-3xl overflow-hidden glass-panel reveal ${
                i === 0 ? "md:col-span-2" : ""
              } ${i === 1 ? "reveal-delay-1" : i === 2 ? "reveal-delay-2" : ""}`}
            >
              <div
                className={`relative overflow-hidden bg-surface ${
                  i === 0
                    ? "h-64 sm:h-80 md:h-96"
                    : "h-56 sm:h-64"
                }`}
              >
                <div
                  className={`absolute inset-0 ${
                    p.accent === "orange"
                      ? "bg-gradient-to-br from-brand-orange/25 via-brand-orange/5 to-transparent"
                      : "bg-gradient-to-br from-brand-blue/25 via-brand-violet/10 to-transparent"
                  }`}
                />
                <div className="absolute inset-0 dot-bg opacity-40 pointer-events-none" />
                <div className="absolute inset-0 flex items-center justify-center transition-transform duration-700 group-hover:scale-110">
                  <Icon
                    name={p.icon}
                    size={i === 0 ? 120 : 80}
                    className={
                      p.accent === "orange"
                        ? "text-brand-orange/40"
                        : "text-brand-blue/40"
                    }
                  />
                </div>
              </div>
              <div className="p-7 sm:p-8">
                <div className="flex items-center gap-2 mb-4 flex-wrap">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-bold uppercase tracking-wider text-foreground-muted bg-surface border border-border px-2 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3
                  className={`font-display font-bold text-foreground mb-2 group-hover:text-brand-blue transition-colors tracking-tight ${
                    i === 0 ? "text-2xl sm:text-3xl" : "text-xl"
                  }`}
                >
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
          <div className="flex items-center gap-3 mb-10 reveal">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-blue">
              05 — {t("education.title")}
            </span>
            <span className="h-px flex-1 bg-border" />
          </div>
          <h2 className="sr-only">{loc(content.sections.education.title)}</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {content.educations.map((edu) => (
              <div
                key={edu.id}
                className="glass-panel card-hover p-6 rounded-2xl reveal"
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
      <section className="py-12 px-6 max-w-5xl mx-auto reveal">
        <div className="glass-panel gradient-border p-10 md:p-14 rounded-3xl relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 pointer-events-none opacity-20">
            <Headphones size={260} className="text-brand-blue" />
          </div>
          <div
            className="absolute -left-20 -top-20 w-72 h-72 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, var(--glow-violet), transparent 70%)" }}
          />
          <div className="relative z-10 grid md:grid-cols-[1fr_auto] gap-8 items-center">
            <div>
              <div className="flex items-center gap-2 text-brand-orange text-sm font-bold tracking-wider mb-4 uppercase">
                <span className="w-6 h-0.5 bg-brand-orange"></span>{" "}
                {loc(content.lifestyle.eyebrow)}
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-tighter">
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
        className="py-20 sm:py-28 px-6 relative flex flex-col items-center"
      >
        <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-brand-blue/8 via-brand-violet/4 to-transparent pointer-events-none z-0" />
        <div className="max-w-xl w-full text-center relative z-10 reveal">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-blue mb-3 block">
            06 — {t("nav.contact")}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-foreground tracking-tighter">
            {loc(content.contact.heading)}
          </h2>
          <p className="text-foreground-muted text-sm sm:text-base mb-10">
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
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-2 text-foreground">
              {loc(content.footer.headline)}{" "}
              <br />
              <span className="gradient-text">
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
