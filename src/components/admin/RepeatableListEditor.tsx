"use client";

import { useState, type ReactNode } from "react";
import { ArrowDown, ArrowUp, Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { deleteItem, insertItem, reorderItems, updateItem, type AdminTable } from "@/lib/admin/actions";

interface RepeatableItem {
  id: string;
  sort_order: number;
}

interface RepeatableListEditorProps<T extends RepeatableItem> {
  items: T[];
  table: AdminTable;
  newItemDefaults: Record<string, unknown>;
  getTitle: (item: T) => string;
  renderForm: (item: T, save: (patch: Record<string, unknown>) => Promise<void>) => ReactNode;
  addLabel?: string;
}

export default function RepeatableListEditor<T extends RepeatableItem>({
  items,
  table,
  newItemDefaults,
  getTitle,
  renderForm,
  addLabel = "Add item",
}: RepeatableListEditorProps<T>) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);

  async function handleAdd() {
    setAdding(true);
    try {
      const newItem = (await insertItem(table, {
        ...newItemDefaults,
        sort_order: items.length,
      })) as RepeatableItem;
      setExpandedId(newItem.id);
    } finally {
      setAdding(false);
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm("Delete this item? This can't be undone.")) return;
    setBusyId(id);
    try {
      await deleteItem(table, id);
    } finally {
      setBusyId(null);
    }
  }

  async function handleMove(index: number, direction: -1 | 1) {
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= items.length) return;
    const reordered = [...items];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(newIndex, 0, moved);
    setBusyId(moved.id);
    try {
      await reorderItems(table, reordered.map((item) => item.id));
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const expanded = expandedId === item.id;
        const busy = busyId === item.id;
        return (
          <div key={item.id} className="rounded-lg border border-bordercustom bg-bgcard">
            <div className="flex items-center gap-2 px-4 py-3">
              <button
                type="button"
                onClick={() => setExpandedId(expanded ? null : item.id)}
                className="flex-1 truncate text-left text-sm font-medium text-textprimary"
              >
                {getTitle(item) || "Untitled"}
              </button>
              <div className="flex shrink-0 items-center gap-1 text-textsecondary">
                <button
                  type="button"
                  onClick={() => handleMove(index, -1)}
                  disabled={index === 0 || busy}
                  aria-label="Move up"
                  className="rounded p-1.5 hover:text-textprimary disabled:opacity-30"
                >
                  <ArrowUp size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => handleMove(index, 1)}
                  disabled={index === items.length - 1 || busy}
                  aria-label="Move down"
                  className="rounded p-1.5 hover:text-textprimary disabled:opacity-30"
                >
                  <ArrowDown size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => setExpandedId(expanded ? null : item.id)}
                  aria-label="Edit"
                  className="rounded p-1.5 hover:text-redprimary"
                >
                  <Pencil size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  disabled={busy}
                  aria-label="Delete"
                  className="rounded p-1.5 hover:text-redglow disabled:opacity-30"
                >
                  {busy ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
                </button>
              </div>
            </div>
            {expanded && (
              <div className="border-t border-bordercustom p-4">
                {renderForm(item, (patch) => updateItem(table, item.id, patch))}
              </div>
            )}
          </div>
        );
      })}

      <button
        type="button"
        onClick={handleAdd}
        disabled={adding}
        className="flex items-center gap-1.5 rounded-lg border border-dashed border-bordercustom px-4 py-2.5 text-sm font-medium text-textsecondary transition-colors hover:border-redprimary hover:text-redprimary disabled:opacity-50"
      >
        {adding ? <Loader2 size={14} className="animate-spin" /> : <Plus size={14} />}
        {addLabel}
      </button>
    </div>
  );
}
