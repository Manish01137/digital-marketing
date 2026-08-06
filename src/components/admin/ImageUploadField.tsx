"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Loader2, Upload } from "lucide-react";

interface ImageUploadFieldProps {
  label: string;
  value: string | null;
  onUpload: (formData: FormData) => Promise<string>;
  aspect?: "video" | "square" | "portrait";
  kind?: "image" | "video";
}

const aspectClass: Record<NonNullable<ImageUploadFieldProps["aspect"]>, string> = {
  video: "aspect-video",
  square: "aspect-square",
  portrait: "aspect-4/5",
};

export default function ImageUploadField({
  label,
  value,
  onUpload,
  aspect = "video",
  kind = "image",
}: ImageUploadFieldProps) {
  const [currentUrl, setCurrentUrl] = useState(value);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", file);
    if (currentUrl) formData.append("previousUrl", currentUrl);

    try {
      const newUrl = await onUpload(formData);
      setCurrentUrl(newUrl);
    } catch {
      setError("Upload failed. Try again.");
    } finally {
      setLoading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-textprimary">{label}</label>
      <div
        className={`relative w-full max-w-sm overflow-hidden rounded-lg border border-bordercustom bg-bgcard ${aspectClass[aspect]}`}
      >
        {currentUrl && kind === "image" && (
          <Image src={currentUrl} alt="" fill sizes="384px" className="object-cover" />
        )}
        {currentUrl && kind === "video" && (
          <video
            src={currentUrl}
            muted
            loop
            playsInline
            autoPlay
            className="h-full w-full object-cover"
          />
        )}
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-bgprimary/70">
            <Loader2 size={22} className="animate-spin text-redprimary" />
          </div>
        )}
      </div>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={loading}
        className="mt-3 flex items-center gap-1.5 rounded-lg border border-bordercustom px-4 py-2 text-sm font-medium text-textprimary transition-colors hover:border-redprimary hover:text-redprimary disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Upload size={14} />
        Replace
      </button>
      <input
        ref={inputRef}
        type="file"
        accept={kind === "video" ? "video/*" : "image/*"}
        onChange={handleFileChange}
        className="hidden"
      />
      {error && <p className="mt-1.5 text-xs text-redglow">{error}</p>}
    </div>
  );
}
