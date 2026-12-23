"use client";

import { useRef, useState } from "react";
import { upload } from "@vercel/blob/client";

export type RefImage = { id: string; name: string; status: "uploading" | "done" | "error"; url?: string; preview?: string };
export const MAX_REFS = 3;
const MAX_REF_BYTES = 10 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

async function prepare(file: File) {
  const source = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = source;
    await image.decode();
    const scale = Math.min(1, 1600 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Could not prepare image");
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob(value => value ? resolve(value) : reject(new Error("Could not prepare image")), "image/jpeg", 0.85));
    return { blob, preview: canvas.toDataURL("image/jpeg", 0.6) };
  } finally { URL.revokeObjectURL(source); }
}

export function useReferenceUploads() {
  const [images, setImages] = useState<RefImage[]>([]);
  const [error, setError] = useState("");
  const busy = useRef(false);
  const pick = async (list: FileList | null) => {
    if (!list?.length || busy.current) return;
    const files = Array.from(list);
    if (files.length + images.length > MAX_REFS) { setError("Choose up to 3 reference photos. Remove one to add another."); return; }
    if (files.some(file => !ALLOWED_TYPES.includes(file.type))) { setError("Please choose JPG, PNG or WebP photos."); return; }
    if (files.some(file => file.size > MAX_REF_BYTES)) { setError("Each photo must be 10 MB or smaller."); return; }
    busy.current = true;
    setError("");
    const entries = files.map(file => ({ file, id: crypto.randomUUID() }));
    setImages(current => [...current, ...entries.map(({ file, id }) => ({ id, name: file.name, status: "uploading" as const }))]);
    try {
      await Promise.all(entries.map(async ({ file, id }) => {
        try {
          const { blob, preview } = await prepare(file);
          setImages(current => current.map(image => image.id === id ? { ...image, preview } : image));
          const uploaded = await upload(`julian-references/${id}.jpg`, blob, { access: "public", handleUploadUrl: "/api/upload", contentType: "image/jpeg" });
          setImages(current => current.map(image => image.id === id ? { ...image, status: "done", url: uploaded.url } : image));
        } catch {
          setImages(current => current.map(image => image.id === id ? { ...image, status: "error" } : image));
        }
      }));
    } finally { busy.current = false; }
  };
  const remove = (id: string) => { setImages(current => current.filter(image => image.id !== id)); setError(""); };
  const reset = () => { setImages([]); setError(""); };
  return { images, pick, remove, reset, error,
    isUploading: images.some(image => image.status === "uploading"),
    hasErrors: images.some(image => image.status === "error"),
    urls: images.flatMap(image => image.status === "done" && image.url ? [image.url] : []),
  };
}
