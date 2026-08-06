import AdminSection from "@/components/admin/AdminSection";
import EditableTextField from "@/components/admin/EditableTextField";
import ImageUploadField from "@/components/admin/ImageUploadField";
import { updateField, updateImageField } from "@/lib/admin/actions";
import { getSiteSettings } from "@/lib/supabase/queries";

export default async function AdminGlobalPage() {
  const siteSettings = await getSiteSettings();

  if (!siteSettings) {
    return <p className="text-sm text-textsecondary">Seed data not found. Run supabase/seed.sql first.</p>;
  }

  return (
    <div>
      <h1 className="mb-8 font-heading text-2xl font-bold text-textprimary">Global</h1>

      <AdminSection title="Agency Name" description="Used for the logo wordmark (when no logo image is set), footer, and page titles.">
        <EditableTextField
          label="Agency name"
          initialValue={siteSettings.agency_name ?? "Emberyx"}
          onSave={async (v) => updateField("site_settings", siteSettings.id, "agency_name", v)}
        />
      </AdminSection>

      <AdminSection title="Logo" description="Leave empty to show the agency name as a text wordmark.">
        <ImageUploadField
          label="Logo"
          aspect="square"
          value={siteSettings.logo_url}
          onUpload={async (fd) => updateImageField("site_settings", siteSettings.id, "logo_url", fd)}
        />
      </AdminSection>

      <AdminSection title="Navigation">
        <EditableTextField
          label="Nav CTA button label"
          initialValue={siteSettings.nav_cta_text ?? "Let's Talk"}
          onSave={async (v) => updateField("site_settings", siteSettings.id, "nav_cta_text", v)}
        />
      </AdminSection>

      <AdminSection title="Footer">
        <EditableTextField
          label="Footer tagline"
          initialValue={siteSettings.footer_tagline ?? ""}
          onSave={async (v) => updateField("site_settings", siteSettings.id, "footer_tagline", v)}
        />
      </AdminSection>

      <AdminSection title="Social Links">
        <EditableTextField
          label="Instagram URL"
          initialValue={siteSettings.instagram_url ?? ""}
          onSave={async (v) => updateField("site_settings", siteSettings.id, "instagram_url", v)}
        />
        <EditableTextField
          label="LinkedIn URL"
          initialValue={siteSettings.linkedin_url ?? ""}
          onSave={async (v) => updateField("site_settings", siteSettings.id, "linkedin_url", v)}
        />
        <EditableTextField
          label="YouTube URL"
          initialValue={siteSettings.youtube_url ?? ""}
          onSave={async (v) => updateField("site_settings", siteSettings.id, "youtube_url", v)}
        />
      </AdminSection>
    </div>
  );
}
