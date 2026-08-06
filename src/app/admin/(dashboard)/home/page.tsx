import AdminSection from "@/components/admin/AdminSection";
import EditableTextField from "@/components/admin/EditableTextField";
import ImageUploadField from "@/components/admin/ImageUploadField";
import RepeatableListEditor from "@/components/admin/RepeatableListEditor";
import ItemForm from "@/components/admin/ItemForm";
import {
  TextField,
  NumberField,
  TextAreaField,
  SelectField,
  CheckboxField,
} from "@/components/admin/FormField";
import FeaturedWorkSelector from "@/components/admin/FeaturedWorkSelector";
import { updateField, updateImageField } from "@/lib/admin/actions";
import {
  getFaqs,
  getPageHero,
  getPortfolioItems,
  getProcessSteps,
  getSiteSettings,
  getStats,
  getTestimonials,
  getTrustLogos,
  getValueBlocks,
} from "@/lib/supabase/queries";

export default async function AdminHomePage() {
  const [hero, trustLogos, portfolioItems, stats, testimonials, siteSettings, processSteps, whyChooseBlocks, faqs] =
    await Promise.all([
      getPageHero("home"),
      getTrustLogos(),
      getPortfolioItems(),
      getStats("home"),
      getTestimonials(),
      getSiteSettings(),
      getProcessSteps("home"),
      getValueBlocks("home", "why-choose"),
      getFaqs("home"),
    ]);

  if (!hero || !siteSettings) {
    return <p className="text-sm text-textsecondary">Seed data not found. Run supabase/seed.sql first.</p>;
  }

  return (
    <div>
      <h1 className="mb-8 font-heading text-2xl font-bold text-textprimary">Home</h1>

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
        <div className="grid gap-6 sm:grid-cols-2">
          <EditableTextField
            label="Primary CTA label"
            initialValue={hero.cta_primary_text ?? ""}
            onSave={async (v) => updateField("page_hero", hero.id, "cta_primary_text", v)}
          />
          <EditableTextField
            label="Secondary CTA label"
            initialValue={hero.cta_secondary_text ?? ""}
            onSave={async (v) => updateField("page_hero", hero.id, "cta_secondary_text", v)}
          />
        </div>
        <ImageUploadField
          label="Background image"
          value={hero.background_image_url}
          onUpload={async (fd) => updateImageField("page_hero", hero.id, "background_image_url", fd)}
        />
      </AdminSection>

      <AdminSection title="Category Tiles" description="The two large tiles below the trust strip.">
        <div className="grid gap-8 sm:grid-cols-2">
          <div className="space-y-4">
            <EditableTextField
              label="Creative tile label"
              initialValue={hero.tile_creative_label ?? ""}
              onSave={async (v) => updateField("page_hero", hero.id, "tile_creative_label", v)}
            />
            <ImageUploadField
              label="Creative tile image"
              aspect="square"
              value={hero.tile_creative_image_url}
              onUpload={async (fd) =>
                updateImageField("page_hero", hero.id, "tile_creative_image_url", fd)
              }
            />
          </div>
          <div className="space-y-4">
            <EditableTextField
              label="Growth & Tech tile label"
              initialValue={hero.tile_growth_label ?? ""}
              onSave={async (v) => updateField("page_hero", hero.id, "tile_growth_label", v)}
            />
            <ImageUploadField
              label="Growth & Tech tile image"
              aspect="square"
              value={hero.tile_growth_image_url}
              onUpload={async (fd) =>
                updateImageField("page_hero", hero.id, "tile_growth_image_url", fd)
              }
            />
          </div>
        </div>
      </AdminSection>

      <AdminSection
        title="Value Prop"
        description="The 'Who We Are' section with the asymmetric 3-image composition."
      >
        <EditableTextField
          label="Heading"
          initialValue={hero.intro_heading ?? ""}
          onSave={async (v) => updateField("page_hero", hero.id, "intro_heading", v)}
        />
        <EditableTextField
          label="Body text (separate paragraphs with a blank line)"
          initialValue={hero.intro_text ?? ""}
          multiline
          onSave={async (v) => updateField("page_hero", hero.id, "intro_text", v)}
        />
        <EditableTextField
          label="CTA label"
          initialValue={hero.intro_cta_text ?? ""}
          onSave={async (v) => updateField("page_hero", hero.id, "intro_cta_text", v)}
        />
        <div className="grid gap-6 sm:grid-cols-3">
          <ImageUploadField
            label="Main image"
            aspect="square"
            value={hero.intro_image_url}
            onUpload={async (fd) => updateImageField("page_hero", hero.id, "intro_image_url", fd)}
          />
          <ImageUploadField
            label="Float image (left)"
            aspect="square"
            value={hero.intro_image_float_left_url}
            onUpload={async (fd) =>
              updateImageField("page_hero", hero.id, "intro_image_float_left_url", fd)
            }
          />
          <ImageUploadField
            label="Float image (right)"
            aspect="square"
            value={hero.intro_image_float_right_url}
            onUpload={async (fd) =>
              updateImageField("page_hero", hero.id, "intro_image_float_right_url", fd)
            }
          />
        </div>
      </AdminSection>

      <AdminSection title="Trust Strip Logos">
        <RepeatableListEditor
          table="trust_logos"
          items={trustLogos}
          newItemDefaults={{ image_url: "", alt_text: "" }}
          getTitle={(item) => item.alt_text ?? "Logo"}
          addLabel="Add logo"
          renderForm={(item, save) => (
            <ItemForm initial={item} onSave={save}>
              {(draft, setField) => (
                <>
                  <TextField
                    label="Alt text"
                    value={String(draft.alt_text ?? "")}
                    onChange={(v) => setField("alt_text", v)}
                  />
                  <ImageUploadField
                    label="Logo image"
                    aspect="square"
                    value={item.image_url}
                    onUpload={async (fd) => updateImageField("trust_logos", item.id, "image_url", fd)}
                  />
                </>
              )}
            </ItemForm>
          )}
        />
      </AdminSection>

      <AdminSection title="Featured Work">
        <FeaturedWorkSelector items={portfolioItems} />
      </AdminSection>

      <AdminSection title="Our Process" description="4-step timeline (e.g. Discover → Strategize → Create → Scale).">
        <RepeatableListEditor
          table="process_steps"
          items={processSteps}
          newItemDefaults={{ page_key: "home", step_number: processSteps.length + 1, title: "New step", icon_name: "Sparkles" }}
          getTitle={(item) => item.title}
          addLabel="Add step"
          renderForm={(item, save) => (
            <ItemForm initial={item} onSave={save}>
              {(draft, setField) => (
                <>
                  <div className="grid grid-cols-3 gap-4">
                    <NumberField
                      label="Step #"
                      value={Number(draft.step_number ?? 0)}
                      onChange={(v) => setField("step_number", v)}
                    />
                    <div className="col-span-2">
                      <TextField
                        label="Title"
                        value={String(draft.title ?? "")}
                        onChange={(v) => setField("title", v)}
                      />
                    </div>
                  </div>
                  <TextAreaField
                    label="Description"
                    value={String(draft.description ?? "")}
                    onChange={(v) => setField("description", v)}
                  />
                  <TextField
                    label="Icon (lucide name)"
                    value={String(draft.icon_name ?? "")}
                    onChange={(v) => setField("icon_name", v)}
                  />
                </>
              )}
            </ItemForm>
          )}
        />
      </AdminSection>

      <AdminSection title="Why Choose Us" description="5 differentiator cards above the stats row.">
        <RepeatableListEditor
          table="value_blocks"
          items={whyChooseBlocks}
          newItemDefaults={{ page_key: "home", block_type: "why-choose", title: "New reason", icon_name: "Sparkles" }}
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

      <AdminSection title="Stats">
        <RepeatableListEditor
          table="stats"
          items={stats}
          newItemDefaults={{ page_key: "home", label: "New stat", number: 0, suffix: "" }}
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
                      label="Suffix (e.g. +, %, M+)"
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

      <AdminSection title="Ticker Text">
        <EditableTextField
          label="Scrolling ticker text (top band)"
          initialValue={siteSettings.ticker_text ?? ""}
          onSave={async (v) => updateField("site_settings", siteSettings.id, "ticker_text", v)}
        />
      </AdminSection>

      <AdminSection title="Testimonials">
        <RepeatableListEditor
          table="testimonials"
          items={testimonials}
          newItemDefaults={{ name: "Client Name", quote: "", rating: 5 }}
          getTitle={(item) => item.name}
          addLabel="Add testimonial"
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
                  <TextField
                    label="Company"
                    value={String(draft.company ?? "")}
                    onChange={(v) => setField("company", v)}
                  />
                  <TextAreaField
                    label="Quote"
                    value={String(draft.quote ?? "")}
                    onChange={(v) => setField("quote", v)}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <SelectField
                      label="Rating"
                      value={String(draft.rating ?? 5)}
                      onChange={(v) => setField("rating", Number(v))}
                      options={[1, 2, 3, 4, 5].map((n) => ({ value: String(n), label: `${n} stars` }))}
                    />
                    <div className="flex items-end pb-2">
                      <CheckboxField
                        label="Featured (Portfolio spotlight)"
                        checked={Boolean(draft.featured)}
                        onChange={(v) => setField("featured", v)}
                      />
                    </div>
                  </div>
                  <ImageUploadField
                    label="Avatar (optional)"
                    aspect="square"
                    value={item.avatar_url}
                    onUpload={async (fd) => updateImageField("testimonials", item.id, "avatar_url", fd)}
                  />
                </>
              )}
            </ItemForm>
          )}
        />
      </AdminSection>

      <AdminSection title="FAQ">
        <RepeatableListEditor
          table="faqs"
          items={faqs}
          newItemDefaults={{ page_key: "home", question: "New question", answer: "" }}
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
