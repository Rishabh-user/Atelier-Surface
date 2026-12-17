import Image from "next/image";

import SlabSwatch from "@/components/site/SlabSwatch";
import type { Design } from "@/content/designs";

type Props = {
  id: string;
  image?: string;
  palette: Design["palette"];
  look: Design["look"];
  alt: string;
  sizes?: string;
  priority?: boolean;
  wide?: boolean;
  className?: string;
};

/** Real Florim slab photo when we have one, generated swatch otherwise. */
export default function SlabVisual({ id, image, palette, look, alt, sizes = "(min-width:1024px) 25vw, 50vw", priority, wide, className }: Props) {
  if (image) {
    return (
      <div className={`relative size-full ${className ?? ""}`}>
        <Image src={image} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    );
  }
  return <SlabSwatch id={id} palette={palette} solid={look === "Color"} wide={wide} className={className} />;
}
