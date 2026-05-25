import Link from "next/link";
import { redirect } from "next/navigation";
import { ExternalLink, LogOut, ShieldCheck } from "lucide-react";
import { isAuthenticated } from "@/lib/auth";
import { getContent } from "@/lib/content/storage";
import {
  addItemAction,
  logoutAction,
  removeItemAction,
  saveContactAction,
  saveEducationsAction,
  saveExpertiseAction,
  saveExperiencesAction,
  saveFooterAction,
  saveLifestyleAction,
  saveProfileAction,
  saveProjectsAction,
  saveSectionsAction,
  saveSocialsAction,
  saveStatsAction,
} from "./actions";
import { AdminSection, FormCard, ItemRow, Field } from "./components";
import { ICON_OPTIONS } from "@/lib/icons";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isAuthenticated())) {
    redirect("/admin/login");
  }
  const content = await getContent();

  const addStat = addItemAction.bind(null, "stat");
  const addExpertise = addItemAction.bind(null, "expertise");
  const addExperience = addItemAction.bind(null, "experience");
  const addEducation = addItemAction.bind(null, "education");
  const addProject = addItemAction.bind(null, "project");
  const addSocial = addItemAction.bind(null, "social");

  return (
    <main className="min-h-screen px-4 sm:px-6 py-10">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <header className="flex items-center justify-between mb-8 gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center">
              <ShieldCheck size={22} />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Content Dashboard</h1>
              <p className="text-sm text-foreground-muted">
                Edit your site content anytime — changes save instantly.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-surface text-foreground text-sm font-medium hover:bg-surface-hover"
            >
              <ExternalLink size={14} /> View Site
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-surface text-foreground text-sm font-medium hover:bg-surface-hover"
              >
                <LogOut size={14} /> Sign out
              </button>
            </form>
          </div>
        </header>

        <div className="space-y-8">
          {/* Profile */}
          <AdminSection title="Profile" description="Identitas utama / hero.">
            <FormCard action={saveProfileAction}>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field
                  label="Name"
                  name="name"
                  defaultValue={content.profile.name}
                />
                <Field
                  label="Credentials"
                  name="credentials"
                  defaultValue={content.profile.credentials}
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  defaultValue={content.profile.email}
                />
                <Field
                  label="Portrait Image Path"
                  name="portraitSrc"
                  defaultValue={content.profile.portraitSrc}
                  hint="Mis. /portrait.png (file di /public)"
                />
              </div>

              <Field
                label="Hero Eyebrow (ID)"
                name="heroEyebrow_id"
                defaultValue={content.profile.heroEyebrow.id}
              />
              <Field
                label="Hero Eyebrow (EN)"
                name="heroEyebrow_en"
                defaultValue={content.profile.heroEyebrow.en}
              />
              <Field
                label="Tagline (ID)"
                name="tagline_id"
                defaultValue={content.profile.tagline.id}
              />
              <Field
                label="Tagline (EN)"
                name="tagline_en"
                defaultValue={content.profile.tagline.en}
              />
              <Field
                label="Bio (ID)"
                name="bio_id"
                multiline
                defaultValue={content.profile.bio.id}
              />
              <Field
                label="Bio (EN)"
                name="bio_en"
                multiline
                defaultValue={content.profile.bio.en}
              />

              <div className="grid sm:grid-cols-2 gap-4">
                <Field
                  label="Current Focus Label (ID)"
                  name="currentFocusLabel_id"
                  defaultValue={content.profile.currentFocusLabel.id}
                />
                <Field
                  label="Current Focus Label (EN)"
                  name="currentFocusLabel_en"
                  defaultValue={content.profile.currentFocusLabel.en}
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field
                  label="Current Focus Text (ID)"
                  name="currentFocusText_id"
                  defaultValue={content.profile.currentFocusText.id}
                />
                <Field
                  label="Current Focus Text (EN)"
                  name="currentFocusText_en"
                  defaultValue={content.profile.currentFocusText.en}
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field
                  label="Location (ID)"
                  name="location_id"
                  defaultValue={content.profile.location.id}
                />
                <Field
                  label="Location (EN)"
                  name="location_en"
                  defaultValue={content.profile.location.en}
                />
              </div>
            </FormCard>
          </AdminSection>

          {/* Socials */}
          <AdminSection title="Social Links" description="Link sosial / kontak.">
            <FormCard action={saveSocialsAction} addAction={addSocial} addLabel="Add link">
              {content.profile.socials.length === 0 && (
                <p className="text-sm text-foreground-muted">
                  Belum ada link. Klik Add Link.
                </p>
              )}
              {content.profile.socials.map((s) => (
                <ItemRow
                  key={s.id}
                  kind="social"
                  id={s.id}
                  removeAction={removeItemAction}
                >
                  <input type="hidden" name="social_id" value={s.id} />
                  <div className="grid sm:grid-cols-4 gap-3">
                    <Field
                      label="Label"
                      name="social_label"
                      defaultValue={s.label}
                    />
                    <Field
                      label="URL"
                      name="social_url"
                      defaultValue={s.url}
                    />
                    <div>
                      <label className="text-xs font-semibold text-foreground-muted block mb-1.5">
                        Icon
                      </label>
                      <select
                        name="social_icon"
                        defaultValue={s.icon}
                        className="w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-brand-blue"
                      >
                        <option value="github">github</option>
                        <option value="linkedin">linkedin</option>
                        <option value="mail">mail</option>
                        <option value="globe">globe</option>
                        <option value="x">x</option>
                      </select>
                    </div>
                  </div>
                </ItemRow>
              ))}
            </FormCard>
          </AdminSection>

          {/* Section Headings */}
          <AdminSection
            title="Section Headings"
            description="Judul tiap section di halaman publik."
          >
            <FormCard action={saveSectionsAction}>
              {(Object.keys(content.sections) as (keyof typeof content.sections)[]).map(
                (key) => (
                  <div key={key} className="grid sm:grid-cols-2 gap-4">
                    <Field
                      label={`${key} title (ID)`}
                      name={`section_${key}_id`}
                      defaultValue={content.sections[key].title.id}
                    />
                    <Field
                      label={`${key} title (EN)`}
                      name={`section_${key}_en`}
                      defaultValue={content.sections[key].title.en}
                    />
                  </div>
                ),
              )}
            </FormCard>
          </AdminSection>

          {/* Stats */}
          <AdminSection title="Stats" description="Angka pencapaian.">
            <FormCard action={saveStatsAction} addAction={addStat} addLabel="Add stat">
              {content.stats.map((s) => (
                <ItemRow
                  key={s.id}
                  kind="stat"
                  id={s.id}
                  removeAction={removeItemAction}
                >
                  <input type="hidden" name="stat_id" value={s.id} />
                  <div className="grid sm:grid-cols-4 gap-3">
                    <Field
                      label="Value"
                      name="stat_value"
                      type="number"
                      defaultValue={String(s.value)}
                    />
                    <Field
                      label="Suffix"
                      name="stat_suffix"
                      defaultValue={s.suffix}
                    />
                    <div>
                      <label className="text-xs font-semibold text-foreground-muted block mb-1.5">
                        Accent
                      </label>
                      <select
                        name="stat_accent"
                        defaultValue={s.accent}
                        className="w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-brand-blue"
                      >
                        <option value="blue">blue</option>
                        <option value="orange">orange</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <Field
                      label="Label (ID)"
                      name="stat_label_id"
                      defaultValue={s.label.id}
                    />
                    <Field
                      label="Label (EN)"
                      name="stat_label_en"
                      defaultValue={s.label.en}
                    />
                  </div>
                </ItemRow>
              ))}
            </FormCard>
          </AdminSection>

          {/* Expertise */}
          <AdminSection
            title="Expertise"
            description="Kompetensi inti yang ditampilkan dalam kartu."
          >
            <FormCard
              action={saveExpertiseAction}
              addAction={addExpertise}
              addLabel="Add expertise"
            >
              {content.expertise.map((it) => (
                <ItemRow
                  key={it.id}
                  kind="expertise"
                  id={it.id}
                  removeAction={removeItemAction}
                >
                  <input type="hidden" name="exp_id" value={it.id} />
                  <div className="grid sm:grid-cols-3 gap-3">
                    <Field
                      label="Title (ID)"
                      name="exp_title_id"
                      defaultValue={it.title.id}
                    />
                    <Field
                      label="Title (EN)"
                      name="exp_title_en"
                      defaultValue={it.title.en}
                    />
                    <div>
                      <label className="text-xs font-semibold text-foreground-muted block mb-1.5">
                        Icon
                      </label>
                      <select
                        name="exp_icon"
                        defaultValue={it.icon}
                        className="w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-brand-blue"
                      >
                        {ICON_OPTIONS.map((ic) => (
                          <option key={ic} value={ic}>
                            {ic}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <Field
                      label="Description (ID)"
                      name="exp_desc_id"
                      multiline
                      defaultValue={it.description.id}
                    />
                    <Field
                      label="Description (EN)"
                      name="exp_desc_en"
                      multiline
                      defaultValue={it.description.en}
                    />
                  </div>
                </ItemRow>
              ))}
            </FormCard>
          </AdminSection>

          {/* Experiences */}
          <AdminSection
            title="Experiences"
            description="Timeline pengalaman karier."
          >
            <FormCard
              action={saveExperiencesAction}
              addAction={addExperience}
              addLabel="Add experience"
            >
              {content.experiences.map((it) => (
                <ItemRow
                  key={it.id}
                  kind="experience"
                  id={it.id}
                  removeAction={removeItemAction}
                >
                  <input type="hidden" name="xp_id" value={it.id} />
                  <div className="grid sm:grid-cols-3 gap-3">
                    <Field
                      label="Role (ID)"
                      name="xp_role_id"
                      defaultValue={it.role.id}
                    />
                    <Field
                      label="Role (EN)"
                      name="xp_role_en"
                      defaultValue={it.role.en}
                    />
                    <Field
                      label="Organization"
                      name="xp_org"
                      defaultValue={it.organization}
                    />
                  </div>
                  <div className="grid sm:grid-cols-3 gap-3">
                    <Field
                      label="Period"
                      name="xp_period"
                      defaultValue={it.period}
                    />
                    <div className="flex items-end gap-3">
                      <label className="flex items-center gap-2 text-sm text-foreground-muted">
                        <input
                          type="checkbox"
                          name="xp_current"
                          defaultChecked={it.current}
                          className="h-4 w-4 accent-brand-blue"
                        />
                        Current role
                      </label>
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <Field
                      label="Description (ID)"
                      name="xp_desc_id"
                      multiline
                      defaultValue={it.description.id}
                    />
                    <Field
                      label="Description (EN)"
                      name="xp_desc_en"
                      multiline
                      defaultValue={it.description.en}
                    />
                  </div>
                </ItemRow>
              ))}
            </FormCard>
          </AdminSection>

          {/* Educations */}
          <AdminSection
            title="Education"
            description="Riwayat pendidikan formal."
          >
            <FormCard
              action={saveEducationsAction}
              addAction={addEducation}
              addLabel="Add education"
            >
              {content.educations.map((it) => (
                <ItemRow
                  key={it.id}
                  kind="education"
                  id={it.id}
                  removeAction={removeItemAction}
                >
                  <input type="hidden" name="ed_id" value={it.id} />
                  <div className="grid sm:grid-cols-2 gap-3">
                    <Field
                      label="Degree (ID)"
                      name="ed_degree_id"
                      defaultValue={it.degree.id}
                    />
                    <Field
                      label="Degree (EN)"
                      name="ed_degree_en"
                      defaultValue={it.degree.en}
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <Field
                      label="Institution"
                      name="ed_institution"
                      defaultValue={it.institution}
                    />
                    <Field
                      label="Period"
                      name="ed_period"
                      defaultValue={it.period}
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <Field
                      label="Description (ID)"
                      name="ed_desc_id"
                      multiline
                      defaultValue={it.description?.id ?? ""}
                    />
                    <Field
                      label="Description (EN)"
                      name="ed_desc_en"
                      multiline
                      defaultValue={it.description?.en ?? ""}
                    />
                  </div>
                </ItemRow>
              ))}
            </FormCard>
          </AdminSection>

          {/* Projects */}
          <AdminSection
            title="Projects"
            description="Proyek unggulan yang ditampilkan."
          >
            <FormCard
              action={saveProjectsAction}
              addAction={addProject}
              addLabel="Add project"
            >
              {content.projects.map((it) => (
                <ItemRow
                  key={it.id}
                  kind="project"
                  id={it.id}
                  removeAction={removeItemAction}
                >
                  <input type="hidden" name="pr_id" value={it.id} />
                  <div className="grid sm:grid-cols-2 gap-3">
                    <Field
                      label="Title (ID)"
                      name="pr_title_id"
                      defaultValue={it.title.id}
                    />
                    <Field
                      label="Title (EN)"
                      name="pr_title_en"
                      defaultValue={it.title.en}
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <Field
                      label="Description (ID)"
                      name="pr_desc_id"
                      multiline
                      defaultValue={it.description.id}
                    />
                    <Field
                      label="Description (EN)"
                      name="pr_desc_en"
                      multiline
                      defaultValue={it.description.en}
                    />
                  </div>
                  <div className="grid sm:grid-cols-4 gap-3">
                    <Field
                      label="Tags (comma)"
                      name="pr_tags"
                      defaultValue={it.tags.join(", ")}
                    />
                    <div>
                      <label className="text-xs font-semibold text-foreground-muted block mb-1.5">
                        Icon
                      </label>
                      <select
                        name="pr_icon"
                        defaultValue={it.icon}
                        className="w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-brand-blue"
                      >
                        {ICON_OPTIONS.map((ic) => (
                          <option key={ic} value={ic}>
                            {ic}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground-muted block mb-1.5">
                        Accent
                      </label>
                      <select
                        name="pr_accent"
                        defaultValue={it.accent}
                        className="w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-brand-blue"
                      >
                        <option value="blue">blue</option>
                        <option value="orange">orange</option>
                      </select>
                    </div>
                    <Field
                      label="Case Study URL"
                      name="pr_url"
                      defaultValue={it.caseStudyUrl ?? ""}
                    />
                  </div>
                </ItemRow>
              ))}
            </FormCard>
          </AdminSection>

          {/* Lifestyle */}
          <AdminSection title="Lifestyle" description="Bagian lifestyle / musik.">
            <FormCard action={saveLifestyleAction}>
              <div className="grid sm:grid-cols-2 gap-3">
                <Field
                  label="Eyebrow (ID)"
                  name="ls_eyebrow_id"
                  defaultValue={content.lifestyle.eyebrow.id}
                />
                <Field
                  label="Eyebrow (EN)"
                  name="ls_eyebrow_en"
                  defaultValue={content.lifestyle.eyebrow.en}
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <Field
                  label="Title (ID)"
                  name="ls_title_id"
                  defaultValue={content.lifestyle.title.id}
                />
                <Field
                  label="Title (EN)"
                  name="ls_title_en"
                  defaultValue={content.lifestyle.title.en}
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <Field
                  label="Body (ID)"
                  name="ls_body_id"
                  multiline
                  defaultValue={content.lifestyle.body.id}
                />
                <Field
                  label="Body (EN)"
                  name="ls_body_en"
                  multiline
                  defaultValue={content.lifestyle.body.en}
                />
              </div>
            </FormCard>
          </AdminSection>

          {/* Contact */}
          <AdminSection title="Contact" description="Heading bagian kontak.">
            <FormCard action={saveContactAction}>
              <div className="grid sm:grid-cols-2 gap-3">
                <Field
                  label="Heading (ID)"
                  name="ct_heading_id"
                  defaultValue={content.contact.heading.id}
                />
                <Field
                  label="Heading (EN)"
                  name="ct_heading_en"
                  defaultValue={content.contact.heading.en}
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <Field
                  label="Body (ID)"
                  name="ct_body_id"
                  multiline
                  defaultValue={content.contact.body.id}
                />
                <Field
                  label="Body (EN)"
                  name="ct_body_en"
                  multiline
                  defaultValue={content.contact.body.en}
                />
              </div>
            </FormCard>
          </AdminSection>

          {/* Footer */}
          <AdminSection title="Footer" description="Teks footer.">
            <FormCard action={saveFooterAction}>
              <div className="grid sm:grid-cols-2 gap-3">
                <Field
                  label="Headline (ID)"
                  name="ft_headline_id"
                  defaultValue={content.footer.headline.id}
                />
                <Field
                  label="Headline (EN)"
                  name="ft_headline_en"
                  defaultValue={content.footer.headline.en}
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <Field
                  label="Headline Accent (ID)"
                  name="ft_accent_id"
                  defaultValue={content.footer.headlineAccent.id}
                />
                <Field
                  label="Headline Accent (EN)"
                  name="ft_accent_en"
                  defaultValue={content.footer.headlineAccent.en}
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <Field
                  label="Body (ID)"
                  name="ft_body_id"
                  multiline
                  defaultValue={content.footer.body.id}
                />
                <Field
                  label="Body (EN)"
                  name="ft_body_en"
                  multiline
                  defaultValue={content.footer.body.en}
                />
              </div>
            </FormCard>
          </AdminSection>
        </div>
      </div>
    </main>
  );
}
