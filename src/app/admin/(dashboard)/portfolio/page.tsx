import AdminSection from "@/components/admin/AdminSection";
import EditableTextField from "@/components/admin/EditableTextField";
import ImageUploadField from "@/components/admin/ImageUploadField";
import RepeatableListEditor from "@/components/admin/RepeatableListEditor";
import ItemForm from "@/components/admin/ItemForm";
import { TextField, TextAreaField, NumberField, SelectField, CheckboxField } from "@/components/admin/FormField";
import BulletsField from "@/components/admin/BulletsField";
import { updateField, updateImageField } from "@/lib/admin/actions";
import { getIndustries, getPageHero, getPortfolioItems, getStats } from "@/lib/supabase/queries";

export default async function AdminPortfolioPage() {
  const [hero, items, stats, industries] = await Promise.all([
    getPageHero("portfolio"),
    getPortfolioItems(),
    getStats("portfolio"),
    getIndustries(),
  ]);

  if (!hero) {
    return <p className="text-sm text-textsecondary">Seed data not found. Run supabase/seed.sql first.</p>;
  }

  return (
    <div>
      <h1 className="mb-8 font-heading text-2xl font-bold text-textprimary">Portfolio</h1>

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

      <AdminSection title="Impact Stats">
        <RepeatableListEditor
          table="stats"
          items={stats}
          newItemDefaults={{ page_key: "portfolio", label: "New stat", number: 0, suffix: "" }}
          getTitle={(item) => item.label}
          addLabel="Add stat"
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

      <AdminSection title="Portfolio Items" description="Full CRUD — add, edit, reorder, delete.">
        <RepeatableListEditor
          table="portfolio_items"
          items={items}
          newItemDefaults={{
            title: "New project",
            category: "creative",
            description: "",
            featured: false,
          }}
          getTitle={(item) => item.title}
          addLabel="Add project"
          renderForm={(item, save) => (
            <ItemForm initial={item} onSave={save}>
              {(draft, setField) => (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <TextField
                      label="Title"
                      value={String(draft.title ?? "")}
                      onChange={(v) => setField("title", v)}
                    />
                    <SelectField
                      label="Category"
                      value={String(draft.category ?? "creative")}
                      onChange={(v) => setField("category", v)}
                      options={[
                        { value: "creative", label: "Creative" },
                        { value: "growth-tech", label: "Growth & Tech" },
                      ]}
                    />
                  </div>
                  <TextAreaField
                    label="Description"
                    value={String(draft.description ?? "")}
                    onChange={(v) => setField("description", v)}
                  />
                  <BulletsField
                    label="Tags"
                    value={(draft.tags as string[]) ?? []}
                    onChange={(v) => setField("tags", v)}
                  />
                  <TextField
                    label="External link (optional)"
                    value={String(draft.external_link ?? "")}
                    onChange={(v) => setField("external_link", v)}
                  />
                  <CheckboxField
                    label="Featured (shown on Home / Results Highlight)"
                    checked={Boolean(draft.featured)}
                    onChange={(v) => setField("featured", v)}
                  />
                  <ImageUploadField
                    label="Thumbnail"
                    aspect="portrait"
                    value={item.thumbnail_url}
                    onUpload={async (fd) =>
                      updateImageField("portfolio_items", item.id, "thumbnail_url", fd)
                    }
                  />
                </>
              )}
            </ItemForm>
          )}
        />
      </AdminSection>

      <AdminSection title="Industries Tag Cloud">
        <RepeatableListEditor
          table="industries"
          items={industries}
          newItemDefaults={{ name: "New industry" }}
          getTitle={(item) => item.name}
          addLabel="Add industry"
          renderForm={(item, save) => (
            <ItemForm initial={item} onSave={save}>
              {(draft, setField) => (
                <TextField
                  label="Name"
                  value={String(draft.name ?? "")}
                  onChange={(v) => setField("name", v)}
                />
              )}
            </ItemForm>
          )}
        />
      </AdminSection>

      <p className="text-sm text-textsecondary">
        The Testimonial Spotlight pulls whichever testimonial is marked &ldquo;Featured&rdquo; on
        the Home admin screen.
      </p>
    </div>
  );
}
