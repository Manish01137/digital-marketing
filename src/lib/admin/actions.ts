"use server";

import { revalidatePath } from "next/cache";
import { randomUUID } from "crypto";
import { createServiceClient } from "@/lib/supabase/server";
import { requireAdmin } from "./auth";

const ALLOWED_TABLES = [
  "site_settings",
  "page_hero",
  "about_content",
  "stats",
  "testimonials",
  "services",
  "portfolio_items",
  "team_members",
  "trust_logos",
  "tech_logos",
  "approach_blocks",
  "process_steps",
  "faqs",
  "value_blocks",
  "industries",
] as const;

export type AdminTable = (typeof ALLOWED_TABLES)[number];

function assertAllowedTable(table: string): asserts table is AdminTable {
  if (!ALLOWED_TABLES.includes(table as AdminTable)) {
    throw new Error(`Table "${table}" is not editable from the admin panel.`);
  }
}

function refreshSite() {
  revalidatePath("/", "layout");
}

/** Updates a single column on a single row. Used by EditableTextField and any
 * plain select/number/boolean field. */
export async function updateField(
  table: AdminTable,
  id: string,
  column: string,
  value: string | number | boolean | string[] | null
) {
  await requireAdmin();
  assertAllowedTable(table);

  const supabase = createServiceClient();
  const { error } = await supabase
    .from(table)
    .update({ [column]: value })
    .eq("id", id);

  if (error) throw new Error(error.message);
  refreshSite();
}

/** Updates several columns on a single row at once — used by RepeatableListEditor's
 * per-item save (one Save button submits the whole item form). */
export async function updateItem(table: AdminTable, id: string, data: Record<string, unknown>) {
  await requireAdmin();
  assertAllowedTable(table);

  const supabase = createServiceClient();
  const { error } = await supabase.from(table).update(data).eq("id", id);

  if (error) throw new Error(error.message);
  refreshSite();
}

const MEDIA_BUCKET = "media";
const MEDIA_PUBLIC_PREFIX = `/storage/v1/object/public/${MEDIA_BUCKET}/`;

/** Uploads a new file to the `media` bucket, updates the given row/column to
 * point at it, and deletes the previous file if it lived in the same bucket. */
export async function updateImageField(
  table: AdminTable,
  id: string,
  column: string,
  formData: FormData
) {
  await requireAdmin();
  assertAllowedTable(table);

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    throw new Error("No file provided.");
  }

  const previousUrl = formData.get("previousUrl");
  const supabase = createServiceClient();

  const extension = file.name.split(".").pop() || "bin";
  const path = `${table}/${randomUUID()}.${extension}`;

  const { error: uploadError } = await supabase.storage
    .from(MEDIA_BUCKET)
    .upload(path, file, { contentType: file.type, upsert: false });

  if (uploadError) throw new Error(uploadError.message);

  const {
    data: { publicUrl },
  } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path);

  const { error: updateError } = await supabase
    .from(table)
    .update({ [column]: publicUrl })
    .eq("id", id);

  if (updateError) throw new Error(updateError.message);

  if (typeof previousUrl === "string" && previousUrl.includes(MEDIA_PUBLIC_PREFIX)) {
    const previousPath = previousUrl.split(MEDIA_PUBLIC_PREFIX)[1];
    if (previousPath) {
      await supabase.storage.from(MEDIA_BUCKET).remove([previousPath]);
    }
  }

  refreshSite();
  return publicUrl;
}

/** Inserts a new row into a repeatable table (testimonials, services, etc). */
export async function insertItem(table: AdminTable, data: Record<string, unknown>) {
  await requireAdmin();
  assertAllowedTable(table);

  const supabase = createServiceClient();
  const { data: row, error } = await supabase.from(table).insert(data).select().single();

  if (error) throw new Error(error.message);
  refreshSite();
  return row;
}

/** Deletes a row from a repeatable table. */
export async function deleteItem(table: AdminTable, id: string) {
  await requireAdmin();
  assertAllowedTable(table);

  const supabase = createServiceClient();
  const { error } = await supabase.from(table).delete().eq("id", id);

  if (error) throw new Error(error.message);
  refreshSite();
}

/** Persists a new sort order for a repeatable table given the ids in order. */
export async function reorderItems(table: AdminTable, orderedIds: string[]) {
  await requireAdmin();
  assertAllowedTable(table);

  const supabase = createServiceClient();
  await Promise.all(
    orderedIds.map((id, index) =>
      supabase.from(table).update({ sort_order: index }).eq("id", id)
    )
  );

  refreshSite();
}
