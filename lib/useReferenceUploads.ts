"use client";

import { useState } from "react";
import { upload } from "@vercel/blob/client";

/** Uploads each picked image to Vercel Blob as soon as it is chosen and keeps
 * only the public URL. Added 2026-11-10: Julian's booking form had a file input
 * that uploaded NOTHING — clients picked references, saw the filenames, hit
 * send, and the bytes were dropped in the browser. Julian never got them. */
export type RefImage = {
  id: string;
  name: string;
  status: "uploading" | "done" | "error";
  url?: string;
};

export const MAX_REFS = 6;
const MAX_REF_BYTES = 15 * 1024 * 1024;

export function useReferenceUploads() {
  const [images, setImages] = useState<RefImage[]>([]);

  const pick = (list: FileList | null) => {
    if (!list) return;
    const room = MAX_REFS - images.length;
    const files = Array.from(list)
      .filter((f) => f.type.startsWith("image/") && f.size <= MAX_REF_BYTES)
      .slice(0, Math.max(0, room));

    for (const file of files) {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      setImages((cur) => [...cur, { id, name: file.name, status: "uploading" }]);
      upload(`julian-references/${file.name}`, file, {
        access: "public",
        handleUploadUrl: "/api/upload",
        contentType: file.type || undefined,
      })
        .then((blob) =>
          setImages((cur) => cur.map((r) => (r.id === id ? { ...r, status: "done", url: blob.url } : r)))
        )
        .catch(() =>
          setImages((cur) => cur.map((r) => (r.id === id ? { ...r, status: "error" } : r)))
        );
    }
  };

  const remove = (id: string) => setImages((cur) => cur.filter((r) => r.id !== id));

  return {
    images,
    pick,
    remove,
    isUploading: images.some((r) => r.status === "uploading"),
    urls: images.filter((r) => r.status === "done" && r.url).map((r) => r.url as string),
  };
}
