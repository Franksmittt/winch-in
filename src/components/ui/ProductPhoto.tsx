import Image from "next/image";
import photos from "@/data/photos.generated.json";
import StudioPlaceholder, { type IconKind } from "@/components/product/StudioPlaceholder";

type Photo = { src: string; alt: string };
const table = photos as Record<string, Photo>;

export function photoFor(id: number): Photo | null {
  return table[String(id)] ?? null;
}

type Props = {
  id: number;
  name: string;
  sku?: string | null;
  icon?: IconKind;
  ratio?: "square" | "portrait";
  sizes?: string;
  priority?: boolean;
  /** "cover" fills the frame edge to edge (template tiles); default keeps the whole product visible. */
  fit?: "contain" | "cover";
  className?: string;
};

/** Real catalogue photo on white when we have one, otherwise the studio frame. */
export default function ProductPhoto({
  id,
  name,
  sku = null,
  icon = "generic",
  ratio = "square",
  sizes = "(min-width: 1024px) 25vw, 50vw",
  priority = false,
  fit = "contain",
  className = "",
}: Props) {
  const photo = photoFor(id);
  if (!photo) {
    return <StudioPlaceholder sku={sku} label={name} icon={icon} ratio={ratio} className={className} />;
  }
  const frame = ratio === "portrait" ? "aspect-[4/5]" : "aspect-square";
  return (
    <div className={`relative ${frame} overflow-hidden bg-white ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt || name}
        fill
        sizes={sizes}
        priority={priority}
        className={`${fit === "cover" ? "object-cover" : "object-contain p-6"} transition duration-500 ease-out group-hover:scale-[1.04]`}
      />
    </div>
  );
}
