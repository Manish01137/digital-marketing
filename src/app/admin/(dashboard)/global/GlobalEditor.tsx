"use client";

import AdminSection from "@/components/admin/AdminSection";
import EditableTextField from "@/components/admin/EditableTextField";
import EditableColorField from "@/components/admin/EditableColorField";
import EditableSelectField from "@/components/admin/EditableSelectField";
import ImageUploadField from "@/components/admin/ImageUploadField";
import { updateField, updateImageField } from "@/lib/admin/actions";
import { FONT_OPTIONS } from "@/lib/theme";
import type { SiteSettings } from "@/lib/types";

export default function GlobalEditor({ siteSettings }: { siteSettings: SiteSettings }) {
  return (
    <div>
      <h1 className="mb-8 font-heading text-2xl font-bold text-textprimary">Global</h1>

      <AdminSection title="Agency Name" description="Used for the logo wordmark (when no logo image is set), footer, and page titles.">
        <EditableTextField
          label="Agency name"
          initialValue={siteSettings.agency_name ?? "Glowrithm Media"}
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

      <AdminSection
        title="Brand Colors"
        description="Changes apply across the whole site immediately — buttons, links, active states, badges, highlights. Background and text stay black/white on purpose to keep everything readable; only these two accent colors are open to change."
      >
        <EditableColorField
          label="Primary accent"
          description="CTAs, active nav, links, the ticker band."
          initialValue={siteSettings.color_primary}
          onSave={async (v) => updateField("site_settings", siteSettings.id, "color_primary", v)}
        />
        <EditableColorField
          label="Secondary accent"
          description="Badge pills, stat suffixes, star ratings, highlighted borders."
          initialValue={siteSettings.color_secondary}
          onSave={async (v) => updateField("site_settings", siteSettings.id, "color_secondary", v)}
        />
      </AdminSection>

      <AdminSection
        title="Typography"
        description="'System Default' shows real Apple/Windows/Android system fonts with zero external loading — the safest, fastest option. The others load live from Google Fonts."
      >
        <EditableSelectField
          label="Site font"
          initialValue={siteSettings.font_family ?? "system"}
          options={FONT_OPTIONS.map((f) => ({ value: f.key, label: f.label }))}
          onSave={async (v) => updateField("site_settings", siteSettings.id, "font_family", v)}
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
