import AdminSection from "@/components/admin/AdminSection";
import EditableTextField from "@/components/admin/EditableTextField";
import ImageUploadField from "@/components/admin/ImageUploadField";
import RepeatableListEditor from "@/components/admin/RepeatableListEditor";
import ItemForm from "@/components/admin/ItemForm";
import { TextField, TextAreaField } from "@/components/admin/FormField";
import BulletsField from "@/components/admin/BulletsField";
import FeaturedWorkSelector from "@/components/admin/FeaturedWorkSelector";
import { updateField, updateImageField } from "@/lib/admin/actions";
import {
  getFaqs,
  getPageHero,
  getPortfolioItems,
  getServices,
  getTechLogos,
  getValueBlocks,
} from "@/lib/supabase/queries";

export default async function AdminGrowthTechServicesPage() {
  const [hero, services, techLogos, portfolioItems, whyChooseBlocks, faqs] = await Promise.all([
    getPageHero("services-growth-tech"),
    getServices("growth-tech"),
    getTechLogos(),
    getPortfolioItems({ category: "growth-tech" }),
    getValueBlocks("services-growth-tech", "why-choose"),
    getFaqs("services-growth-tech"),
  ]);

  if (!hero) {
    return <p className="text-sm text-textsecondary">Seed data not found. Run supabase/seed.sql first.</p>;
  }

  return (
    <div>
      <h1 className="mb-8 font-heading text-2xl font-bold text-textprimary">
        Growth &amp; Tech Services
      </h1>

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

      <AdminSection title="Intro / Value Prop">
        <EditableTextField
          label="Heading"
          initialValue={hero.intro_heading ?? ""}
          onSave={async (v) => updateField("page_hero", hero.id, "intro_heading", v)}
        />
        <EditableTextField
          label="Body text"
          initialValue={hero.intro_text ?? ""}
          multiline
          onSave={async (v) => updateField("page_hero", hero.id, "intro_text", v)}
        />
        <ImageUploadField
          label="Image"
          aspect="video"
          value={hero.intro_image_url}
          onUpload={async (fd) => updateImageField("page_hero", hero.id, "intro_image_url", fd)}
        />
      </AdminSection>

      <AdminSection title="Service Cards">
        <RepeatableListEditor
          table="services"
          items={services}
          newItemDefaults={{ category: "growth-tech", name: "New service", description: "", bullets: [] }}
          getTitle={(item) => item.name}
          addLabel="Add service"
          renderForm={(item, save) => (
            <ItemForm initial={item} onSave={save}>
              {(draft, setField) => (
                <>
                  <TextField
                    label="Name"
                    value={String(draft.name ?? "")}
                    onChange={(v) => setField("name", v)}
                  />
                  <TextAreaField
                    label="Description"
                    value={String(draft.description ?? "")}
                    onChange={(v) => setField("description", v)}
                  />
                  <BulletsField
                    label="Bullets"
                    value={(draft.bullets as string[]) ?? []}
                    onChange={(v) => setField("bullets", v)}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <ImageUploadField
                      label="Image (services list page)"
                      aspect="video"
                      value={item.image_url}
                      onUpload={async (fd) => updateImageField("services", item.id, "image_url", fd)}
                    />
                    <ImageUploadField
                      label="Hover image (Home card grid)"
                      aspect="video"
                      value={item.hover_image_url}
                      onUpload={async (fd) => updateImageField("services", item.id, "hover_image_url", fd)}
                    />
                  </div>
                </>
              )}
            </ItemForm>
          )}
        />
      </AdminSection>

      <AdminSection title="Why Choose Emberyx for Growth & Tech">
        <RepeatableListEditor
          table="value_blocks"
          items={whyChooseBlocks}
          newItemDefaults={{ page_key: "services-growth-tech", block_type: "why-choose", title: "New reason", icon_name: "Sparkles" }}
          getTitle={(item) => item.title}
          addLabel="Add reason"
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

      <AdminSection title="Tech Stack Strip">
        <RepeatableListEditor
          table="tech_logos"
          items={techLogos}
          newItemDefaults={{ image_url: "", label: "" }}
          getTitle={(item) => item.label ?? "Logo"}
          addLabel="Add logo"
          renderForm={(item, save) => (
            <ItemForm initial={item} onSave={save}>
              {(draft, setField) => (
                <>
                  <TextField
                    label="Label"
                    value={String(draft.label ?? "")}
                    onChange={(v) => setField("label", v)}
                  />
                  <ImageUploadField
                    label="Logo"
                    aspect="square"
                    value={item.image_url}
                    onUpload={async (fd) => updateImageField("tech_logos", item.id, "image_url", fd)}
                  />
                </>
              )}
            </ItemForm>
          )}
        />
      </AdminSection>

      <AdminSection
        title="Results Highlight"
        description="Featured growth-tech projects shown as case teasers on this page."
      >
        <FeaturedWorkSelector
          items={portfolioItems}
          helperText="Toggle which growth-tech projects appear in the Results Highlight section (max 2 shown)."
        />
      </AdminSection>

      <AdminSection title="FAQ">
        <RepeatableListEditor
          table="faqs"
          items={faqs}
          newItemDefaults={{ page_key: "services-growth-tech", question: "New question", answer: "" }}
          getTitle={(item) => item.question}
          addLabel="Add FAQ"
          renderForm={(item, save) => (
            <ItemForm initial={item} onSave={save}>
              {(draft, setField) => (
                <>
                  <TextField
                    label="Question"
                    value={String(draft.question ?? "")}
                    onChange={(v) => setField("question", v)}
                  />
                  <TextAreaField
                    label="Answer"
                    value={String(draft.answer ?? "")}
                    onChange={(v) => setField("answer", v)}
                  />
                </>
              )}
            </ItemForm>
          )}
        />
      </AdminSection>
    </div>
  );
}
