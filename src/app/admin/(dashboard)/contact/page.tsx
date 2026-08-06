import AdminSection from "@/components/admin/AdminSection";
import EditableTextField from "@/components/admin/EditableTextField";
import { updateField } from "@/lib/admin/actions";
import { getContactSubmissions, getPageHero, getSiteSettings } from "@/lib/supabase/queries";

export default async function AdminContactPage() {
  const [hero, siteSettings, submissions] = await Promise.all([
    getPageHero("contact"),
    getSiteSettings(),
    getContactSubmissions(),
  ]);

  if (!hero || !siteSettings) {
    return <p className="text-sm text-textsecondary">Seed data not found. Run supabase/seed.sql first.</p>;
  }

  return (
    <div>
      <h1 className="mb-8 font-heading text-2xl font-bold text-textprimary">Contact</h1>

      <AdminSection title="Hero">
        <EditableTextField
          label="Badge text"
          initialValue={hero.badge_text ?? ""}
          onSave={async (v) => updateField("page_hero", hero.id, "badge_text", v)}
        />
        <EditableTextField
          label="Headline"
          initialValue={hero.headline}
          onSave={async (v) => updateField("page_hero", hero.id, "headline", v)}
        />
        <EditableTextField
          label="Intro text"
          initialValue={hero.subheadline ?? ""}
          multiline
          onSave={async (v) => updateField("page_hero", hero.id, "subheadline", v)}
        />
      </AdminSection>

      <AdminSection title="Contact Info" description="Shown in the info card and used to build the map embed.">
        <EditableTextField
          label="Phone"
          initialValue={siteSettings.phone ?? ""}
          onSave={async (v) => updateField("site_settings", siteSettings.id, "phone", v)}
        />
        <EditableTextField
          label="Email"
          initialValue={siteSettings.email ?? ""}
          onSave={async (v) => updateField("site_settings", siteSettings.id, "email", v)}
        />
        <EditableTextField
          label="Address"
          initialValue={siteSettings.address ?? ""}
          onSave={async (v) => updateField("site_settings", siteSettings.id, "address", v)}
        />
        <EditableTextField
          label="Working hours"
          initialValue={siteSettings.working_hours ?? ""}
          onSave={async (v) => updateField("site_settings", siteSettings.id, "working_hours", v)}
        />
        <EditableTextField
          label="Form recipient email"
          initialValue={siteSettings.contact_form_recipient_email ?? ""}
          onSave={async (v) => updateField("site_settings", siteSettings.id, "contact_form_recipient_email", v)}
        />
      </AdminSection>

      <AdminSection
        title="Recent Submissions"
        description="Read-only — messages sent through the contact form."
      >
        {submissions.length === 0 ? (
          <p className="text-sm text-textsecondary">No submissions yet.</p>
        ) : (
          <div className="space-y-3">
            {submissions.map((s) => (
              <div key={s.id} className="rounded-lg border border-bordercustom bg-bgcard p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold text-textprimary">{s.name}</span>
                  <span className="text-xs text-textsecondary">
                    {new Date(s.created_at).toLocaleString()}
                  </span>
                </div>
                <p className="mt-1 text-xs text-textsecondary">
                  {s.email}
                  {s.phone ? ` · ${s.phone}` : ""}
                  {s.service_interested_in ? ` · ${s.service_interested_in}` : ""}
                </p>
                <p className="mt-2 text-sm text-textprimary/90">{s.message}</p>
              </div>
            ))}
          </div>
        )}
      </AdminSection>
    </div>
  );
}
