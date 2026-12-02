import Image from "next/image";
import { photos, type PhotoKey } from "@/lib/photos";

export function Photo({
  name,
  sizes,
  className = "",
  ratio = "aspect-[3/2]",
  caption = true,
  preload = false,
}: {
  name: PhotoKey;
  sizes: string;
  className?: string;
  ratio?: string;
  caption?: boolean;
  preload?: boolean;
}) {
  const p = photos[name];
  const text = caption && "caption" in p ? p.caption : null;
  return (
    <figure className={className}>
      <div className={`relative overflow-hidden rounded-2xl bg-paper-deep ${ratio}`}>
        <Image src={p.src} alt={p.alt} fill sizes={sizes} placeholder="blur" preload={preload} className="object-cover" />
      </div>
      {text ? <figcaption className="mt-3 text-sm text-ink-soft">{text}</figcaption> : null}
    </figure>
  );
}
