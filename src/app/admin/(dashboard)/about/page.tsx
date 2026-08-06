import AdminSection from "@/components/admin/AdminSection";
import EditableTextField from "@/components/admin/EditableTextField";
import ImageUploadField from "@/components/admin/ImageUploadField";
import RepeatableListEditor from "@/components/admin/RepeatableListEditor";
import ItemForm from "@/components/admin/ItemForm";
import { TextField, TextAreaField, NumberField } from "@/components/admin/FormField";
import { updateField, updateImageField } from "@/lib/admin/actions";
import {
  getAboutContent,
  getApproachBlocks,
  getPageHero,
  getStats,
  getTeamMembers,
  getValueBlocks,
} from "@/lib/supabase/queries";

export default async function AdminAboutPage() {
  const [hero, about, approachBlocks, team, stats, missionVision, values] = await Promise.all([
    getPageHero("about"),
    getAboutContent(),
    getApproachBlocks(),
    getTeamMembers(),
    getStats("about"),
    getValueBlocks("about", "mission-vision"),
    getValueBlocks("about", "values"),
  ]);

  if (!hero || !about) {
    return <p className="text-sm text-textsecondary">Seed data not found. Run supabase/seed.sql first.</p>;
  }

  return (
    <div>
      <h1 className="mb-8 font-heading text-2xl font-bold text-textprimary">About</h1>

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
          label="Subheadline"
          initialValue={hero.subheadline ?? ""}
          multiline
          onSave={async (v) => updateField("page_hero", hero.id, "subheadline", v)}
        />
        <EditableTextField
          label="Primary CTA label"
          initialValue={hero.cta_primary_text ?? ""}
          onSave={async (v) => updateField("page_hero", hero.id, "cta_primary_text", v)}
        />
        <ImageUploadField
          label="Background image"
          value={hero.background_image_url}
          onUpload={async (fd) => updateImageField("page_hero", hero.id, "background_image_url", fd)}
        />
      </AdminSection>

      <AdminSection title="Our Story">
        <EditableTextField
          label="Heading"
          initialValue={about.story_heading ?? ""}
          onSave={async (v) => updateField("about_content", about.id, "story_heading", v)}
        />
        <EditableTextField
          label="Story text"
          initialValue={about.story_text ?? ""}
          multiline
          onSave={async (v) => updateField("about_content", about.id, "story_text", v)}
        />
        <ImageUploadField
          label="Story image"
          value={about.story_image_url}
          onUpload={async (fd) => updateImageField("about_content", about.id, "story_image_url", fd)}
        />
      </AdminSection>

      <AdminSection title="Mission & Vision" description="Exactly two cards: 'Our Mission' and 'Our Vision'.">
        <RepeatableListEditor
          table="value_blocks"
          items={missionVision}
          newItemDefaults={{ page_key: "about", block_type: "mission-vision", title: "Our Mission", icon_name: "Target" }}
          getTitle={(item) => item.title}
          addLabel="Add card"
          renderForm={(item, save) => (
            <ItemForm initial={item} onSave={save}>
              {(draft, setField) => (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <TextField
                      label="Icon (lucide name)"
                      value={String(draft.icon_name ?? "")}
                      onChange={(v) => setField("icon_name", v)}
                    />
                    <TextField
                      label="Title"
                      value={String(draft.title ?? "")}
                      onChange={(v) => setField("title", v)}
                    />
                  </div>
                  <TextAreaField
                    label="Description"
                    value={String(draft.description ?? "")}
                    onChange={(v) => setField("description", v)}
                  />
                </>
              )}
            </ItemForm>
          )}
        />
      </AdminSection>

      <AdminSection title="Our Approach" description="Icon names use lucide.dev icon names, e.g. Target, Palette, TrendingUp.">
        <RepeatableListEditor
          table="approach_blocks"
          items={approachBlocks}
          newItemDefaults={{ icon: "Sparkles", heading: "New block", description: "" }}
          getTitle={(item) => item.heading}
          addLabel="Add block"
          renderForm={(item, save) => (
            <ItemForm initial={item} onSave={save}>
              {(draft, setField) => (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <TextField
                      label="Icon (lucide name)"
                      value={String(draft.icon ?? "")}
                      onChange={(v) => setField("icon", v)}
                    />
                    <TextField
                      label="Heading"
                      value={String(draft.heading ?? "")}
                      onChange={(v) => setField("heading", v)}
                    />
                  </div>
                  <TextAreaField
                    label="Description"
                    value={String(draft.description ?? "")}
                    onChange={(v) => setField("description", v)}
                  />
                </>
              )}
            </ItemForm>
          )}
        />
      </AdminSection>

      <AdminSection title="Values">
        <RepeatableListEditor
          table="value_blocks"
          items={values}
          newItemDefaults={{ page_key: "about", block_type: "values", title: "New value", icon_name: "Sparkles" }}
          getTitle={(item) => item.title}
          addLabel="Add value"
          renderForm={(item, save) => (
            <ItemForm initial={item} onSave={save}>
              {(draft, setField) => (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <TextField
                      label="Icon (lucide name)"
                      value={String(draft.icon_name ?? "")}
                      onChange={(v) => setField("icon_name", v)}
                    />
                    <TextField
                      label="Title"
                      value={String(draft.title ?? "")}
                      onChange={(v) => setField("title", v)}
                    />
                  </div>
                  <TextAreaField
                    label="Description"
                    value={String(draft.description ?? "")}
                    onChange={(v) => setField("description", v)}
                  />
                </>
              )}
            </ItemForm>
          )}
        />
      </AdminSection>

      <AdminSection title="Team">
        <RepeatableListEditor
          table="team_members"
          items={team}
          newItemDefaults={{ name: "New team member", role: "", bio: "" }}
          getTitle={(item) => item.name}
          addLabel="Add team member"
          renderForm={(item, save) => (
            <ItemForm initial={item} onSave={save}>
              {(draft, setField) => (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <TextField
                      label="Name"
                      value={String(draft.name ?? "")}
                      onChange={(v) => setField("name", v)}
                    />
                    <TextField
                      label="Role"
                      value={String(draft.role ?? "")}
                      onChange={(v) => setField("role", v)}
                    />
                  </div>
                  <TextAreaField
                    label="Bio"
                    value={String(draft.bio ?? "")}
                    onChange={(v) => setField("bio", v)}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <TextField
                      label="LinkedIn URL"
                      value={String(draft.social_linkedin ?? "")}
                      onChange={(v) => setField("social_linkedin", v)}
                    />
                    <TextField
                      label="Instagram URL"
                      value={String(draft.social_instagram ?? "")}
                      onChange={(v) => setField("social_instagram", v)}
                    />
                  </div>
                  <ImageUploadField
                    label="Photo"
                    aspect="square"
                    value={item.photo_url}
                    onUpload={async (fd) => updateImageField("team_members", item.id, "photo_url", fd)}
                  />
                </>
              )}
            </ItemForm>
          )}
        />
      </AdminSection>

      <AdminSection title="Milestones">
        <RepeatableListEditor
          table="stats"
          items={stats}
          newItemDefaults={{ page_key: "about", label: "New milestone", number: 0, suffix: "" }}
          getTitle={(item) => item.label}
          addLabel="Add milestone"
          renderForm={(item, save) => (
            <ItemForm initial={item} onSave={save}>
              {(draft, setField) => (
                <>
                  <TextField
                    label="Label"
                    value={String(draft.label ?? "")}
                    onChange={(v) => setField("label", v)}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <NumberField
                      label="Number"
                      value={Number(draft.number ?? 0)}
                      onChange={(v) => setField("number", v)}
                    />
                    <TextField
                      label="Suffix"
                      value={String(draft.suffix ?? "")}
                      onChange={(v) => setField("suffix", v)}
                    />
                  </div>
                </>
              )}
            </ItemForm>
          )}
        />
      </AdminSection>

      <AdminSection title="Careers Teaser">
        <EditableTextField
          label="Banner text"
          initialValue={about.careers_teaser_text ?? ""}
          onSave={async (v) => updateField("about_content", about.id, "careers_teaser_text", v)}
        />
      </AdminSection>
    </div>
  );
}
