"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  getContent,
  invalidateContentCache,
  saveContent,
} from "@/lib/content/storage";
import { isAuthenticated, login, logout } from "@/lib/auth";
import type {
  Content,
  Education,
  Experience,
  Expertise,
  IconName,
  Project,
  SocialLink,
  Stat,
} from "@/lib/content/types";

async function requireAuth() {
  if (!(await isAuthenticated())) {
    redirect("/admin/login");
  }
}

function str(v: FormDataEntryValue | null, fallback = ""): string {
  return typeof v === "string" ? v : fallback;
}

function num(v: FormDataEntryValue | null, fallback = 0): number {
  const n = Number(str(v));
  return Number.isFinite(n) ? n : fallback;
}

function safeId(input: string): string {
  return (
    input
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || `item-${Date.now().toString(36)}`
  );
}

function ensureUniqueId<T extends { id: string }>(items: T[], desiredId: string): string {
  let id = desiredId;
  let i = 1;
  const taken = new Set(items.map((it) => it.id));
  while (taken.has(id)) {
    id = `${desiredId}-${i}`;
    i++;
  }
  return id;
}

export async function loginAction(formData: FormData): Promise<void> {
  const password = str(formData.get("password"));
  const ok = await login(password);
  if (ok) {
    redirect("/admin");
  }
  redirect("/admin/login?error=1");
}

export async function logoutAction(): Promise<void> {
  await logout();
  redirect("/admin/login");
}

export async function saveProfileAction(formData: FormData): Promise<void> {
  await requireAuth();
  const content = await getContent();
  const next: Content = {
    ...content,
    profile: {
      ...content.profile,
      name: str(formData.get("name"), content.profile.name),
      credentials: str(
        formData.get("credentials"),
        content.profile.credentials,
      ),
      heroEyebrow: {
        id: str(formData.get("heroEyebrow_id")),
        en: str(formData.get("heroEyebrow_en")),
      },
      tagline: {
        id: str(formData.get("tagline_id")),
        en: str(formData.get("tagline_en")),
      },
      bio: {
        id: str(formData.get("bio_id")),
        en: str(formData.get("bio_en")),
      },
      portraitSrc: str(
        formData.get("portraitSrc"),
        content.profile.portraitSrc,
      ),
      currentFocusLabel: {
        id: str(formData.get("currentFocusLabel_id")),
        en: str(formData.get("currentFocusLabel_en")),
      },
      currentFocusText: {
        id: str(formData.get("currentFocusText_id")),
        en: str(formData.get("currentFocusText_en")),
      },
      email: str(formData.get("email"), content.profile.email),
      location: {
        id: str(formData.get("location_id")),
        en: str(formData.get("location_en")),
      },
    },
  };
  await saveContent(next);
  invalidateContentCache();
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function saveSocialsAction(formData: FormData): Promise<void> {
  await requireAuth();
  const content = await getContent();
  const ids = formData.getAll("social_id") as string[];
  const labels = formData.getAll("social_label") as string[];
  const urls = formData.getAll("social_url") as string[];
  const icons = formData.getAll("social_icon") as string[];
  const socials: SocialLink[] = ids
    .map((id, i) => ({
      id: id || safeId(labels[i] ?? `link-${i}`),
      label: labels[i] ?? "",
      url: urls[i] ?? "",
      icon: (icons[i] ?? "globe") as SocialLink["icon"],
    }))
    .filter((s) => s.label || s.url);
  const next: Content = {
    ...content,
    profile: { ...content.profile, socials },
  };
  await saveContent(next);
  invalidateContentCache();
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function saveSectionsAction(formData: FormData): Promise<void> {
  await requireAuth();
  const content = await getContent();
  const nextSections = { ...content.sections };
  (Object.keys(nextSections) as (keyof Content["sections"])[]).forEach((key) => {
    nextSections[key] = {
      ...nextSections[key],
      title: {
        id: str(formData.get(`section_${key}_id`)),
        en: str(formData.get(`section_${key}_en`)),
      },
    };
  });
  const next: Content = { ...content, sections: nextSections };
  await saveContent(next);
  invalidateContentCache();
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function saveStatsAction(formData: FormData): Promise<void> {
  await requireAuth();
  const content = await getContent();
  const ids = formData.getAll("stat_id") as string[];
  const stats: Stat[] = ids.map((id, i) => ({
    id: id || safeId(`stat-${i}`),
    value: num(formData.getAll("stat_value")[i]),
    suffix: (formData.getAll("stat_suffix")[i] as string) ?? "",
    label: {
      id: (formData.getAll("stat_label_id")[i] as string) ?? "",
      en: (formData.getAll("stat_label_en")[i] as string) ?? "",
    },
    accent: ((formData.getAll("stat_accent")[i] as string) ?? "blue") as Stat["accent"],
  }));
  const next: Content = { ...content, stats };
  await saveContent(next);
  invalidateContentCache();
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function saveExpertiseAction(formData: FormData): Promise<void> {
  await requireAuth();
  const content = await getContent();
  const ids = formData.getAll("exp_id") as string[];
  const expertise: Expertise[] = ids.map((id, i) => ({
    id: id || safeId(`expertise-${i}`),
    icon: ((formData.getAll("exp_icon")[i] as string) ?? "target") as IconName,
    title: {
      id: (formData.getAll("exp_title_id")[i] as string) ?? "",
      en: (formData.getAll("exp_title_en")[i] as string) ?? "",
    },
    description: {
      id: (formData.getAll("exp_desc_id")[i] as string) ?? "",
      en: (formData.getAll("exp_desc_en")[i] as string) ?? "",
    },
  }));
  const next: Content = { ...content, expertise };
  await saveContent(next);
  invalidateContentCache();
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function saveExperiencesAction(
  formData: FormData,
): Promise<void> {
  await requireAuth();
  const content = await getContent();
  const ids = formData.getAll("xp_id") as string[];
  const experiences: Experience[] = ids.map((id, i) => ({
    id: id || safeId(`experience-${i}`),
    role: {
      id: (formData.getAll("xp_role_id")[i] as string) ?? "",
      en: (formData.getAll("xp_role_en")[i] as string) ?? "",
    },
    organization:
      (formData.getAll("xp_org")[i] as string) ?? "",
    period: (formData.getAll("xp_period")[i] as string) ?? "",
    description: {
      id: (formData.getAll("xp_desc_id")[i] as string) ?? "",
      en: (formData.getAll("xp_desc_en")[i] as string) ?? "",
    },
    current: (formData.getAll("xp_current")[i] as string) === "on",
  }));
  const next: Content = { ...content, experiences };
  await saveContent(next);
  invalidateContentCache();
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function saveEducationsAction(
  formData: FormData,
): Promise<void> {
  await requireAuth();
  const content = await getContent();
  const ids = formData.getAll("ed_id") as string[];
  const educations: Education[] = ids.map((id, i) => ({
    id: id || safeId(`education-${i}`),
    degree: {
      id: (formData.getAll("ed_degree_id")[i] as string) ?? "",
      en: (formData.getAll("ed_degree_en")[i] as string) ?? "",
    },
    institution: (formData.getAll("ed_institution")[i] as string) ?? "",
    period: (formData.getAll("ed_period")[i] as string) ?? "",
    description: {
      id: (formData.getAll("ed_desc_id")[i] as string) ?? "",
      en: (formData.getAll("ed_desc_en")[i] as string) ?? "",
    },
  }));
  const next: Content = { ...content, educations };
  await saveContent(next);
  invalidateContentCache();
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function saveProjectsAction(formData: FormData): Promise<void> {
  await requireAuth();
  const content = await getContent();
  const ids = formData.getAll("pr_id") as string[];
  const projects: Project[] = ids.map((id, i) => ({
    id: id || safeId(`project-${i}`),
    title: {
      id: (formData.getAll("pr_title_id")[i] as string) ?? "",
      en: (formData.getAll("pr_title_en")[i] as string) ?? "",
    },
    description: {
      id: (formData.getAll("pr_desc_id")[i] as string) ?? "",
      en: (formData.getAll("pr_desc_en")[i] as string) ?? "",
    },
    tags:
      ((formData.getAll("pr_tags")[i] as string) ?? "")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    icon: ((formData.getAll("pr_icon")[i] as string) ?? "layout") as IconName,
    caseStudyUrl:
      (formData.getAll("pr_url")[i] as string) || undefined,
    accent: ((formData.getAll("pr_accent")[i] as string) ?? "blue") as Project["accent"],
  }));
  const next: Content = { ...content, projects };
  await saveContent(next);
  invalidateContentCache();
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function saveLifestyleAction(formData: FormData): Promise<void> {
  await requireAuth();
  const content = await getContent();
  const next: Content = {
    ...content,
    lifestyle: {
      eyebrow: {
        id: str(formData.get("ls_eyebrow_id")),
        en: str(formData.get("ls_eyebrow_en")),
      },
      title: {
        id: str(formData.get("ls_title_id")),
        en: str(formData.get("ls_title_en")),
      },
      body: {
        id: str(formData.get("ls_body_id")),
        en: str(formData.get("ls_body_en")),
      },
    },
  };
  await saveContent(next);
  invalidateContentCache();
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function saveContactAction(formData: FormData): Promise<void> {
  await requireAuth();
  const content = await getContent();
  const next: Content = {
    ...content,
    contact: {
      heading: {
        id: str(formData.get("ct_heading_id")),
        en: str(formData.get("ct_heading_en")),
      },
      body: {
        id: str(formData.get("ct_body_id")),
        en: str(formData.get("ct_body_en")),
      },
      formLabels: content.contact.formLabels,
      placeholders: content.contact.placeholders,
    },
  };
  await saveContent(next);
  invalidateContentCache();
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function saveFooterAction(formData: FormData): Promise<void> {
  await requireAuth();
  const content = await getContent();
  const next: Content = {
    ...content,
    footer: {
      headline: {
        id: str(formData.get("ft_headline_id")),
        en: str(formData.get("ft_headline_en")),
      },
      headlineAccent: {
        id: str(formData.get("ft_accent_id")),
        en: str(formData.get("ft_accent_en")),
      },
      body: {
        id: str(formData.get("ft_body_id")),
        en: str(formData.get("ft_body_en")),
      },
    },
  };
  await saveContent(next);
  invalidateContentCache();
  revalidatePath("/");
  revalidatePath("/admin");
}

export type AddItemKind =
  | "stat"
  | "expertise"
  | "experience"
  | "education"
  | "project"
  | "social";

export async function addItemAction(kind: AddItemKind): Promise<void> {
  await requireAuth();
  const content = await getContent();
  let next: Content = content;
  if (kind === "stat") {
    const newId = ensureUniqueId(content.stats, "stat");
    next = {
      ...content,
      stats: [
        ...content.stats,
        {
          id: newId,
          value: 0,
          suffix: "+",
          label: { id: "", en: "" },
          accent: "blue",
        },
      ],
    };
  } else if (kind === "expertise") {
    const newId = ensureUniqueId(content.expertise, "expertise");
    next = {
      ...content,
      expertise: [
        ...content.expertise,
        {
          id: newId,
          icon: "target",
          title: { id: "", en: "" },
          description: { id: "", en: "" },
        },
      ],
    };
  } else if (kind === "experience") {
    const newId = ensureUniqueId(content.experiences, "experience");
    next = {
      ...content,
      experiences: [
        ...content.experiences,
        {
          id: newId,
          role: { id: "", en: "" },
          organization: "",
          period: "",
          description: { id: "", en: "" },
          current: false,
        },
      ],
    };
  } else if (kind === "education") {
    const newId = ensureUniqueId(content.educations, "education");
    next = {
      ...content,
      educations: [
        ...content.educations,
        {
          id: newId,
          degree: { id: "", en: "" },
          institution: "",
          period: "",
          description: { id: "", en: "" },
        },
      ],
    };
  } else if (kind === "project") {
    const newId = ensureUniqueId(content.projects, "project");
    next = {
      ...content,
      projects: [
        ...content.projects,
        {
          id: newId,
          title: { id: "", en: "" },
          description: { id: "", en: "" },
          tags: [],
          icon: "layout",
          accent: "blue",
        },
      ],
    };
  } else if (kind === "social") {
    const newId = ensureUniqueId(content.profile.socials, "link");
    next = {
      ...content,
      profile: {
        ...content.profile,
        socials: [
          ...content.profile.socials,
          { id: newId, label: "", url: "", icon: "globe" },
        ],
      },
    };
  }
  await saveContent(next);
  invalidateContentCache();
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function removeItemAction(
  kind: AddItemKind,
  id: string,
): Promise<void> {
  await requireAuth();
  const content = await getContent();
  let next: Content = content;
  if (kind === "stat") {
    next = { ...content, stats: content.stats.filter((s) => s.id !== id) };
  } else if (kind === "expertise") {
    next = {
      ...content,
      expertise: content.expertise.filter((s) => s.id !== id),
    };
  } else if (kind === "experience") {
    next = {
      ...content,
      experiences: content.experiences.filter((s) => s.id !== id),
    };
  } else if (kind === "education") {
    next = {
      ...content,
      educations: content.educations.filter((s) => s.id !== id),
    };
  } else if (kind === "project") {
    next = {
      ...content,
      projects: content.projects.filter((s) => s.id !== id),
    };
  } else if (kind === "social") {
    next = {
      ...content,
      profile: {
        ...content.profile,
        socials: content.profile.socials.filter((s) => s.id !== id),
      },
    };
  }
  await saveContent(next);
  invalidateContentCache();
  revalidatePath("/");
  revalidatePath("/admin");
}
