import Image, { type StaticImageData } from "next/image";

type Props = {
  src: StaticImageData;
  alt: string;
  caption?: string;
  ratio?: string;
  sizes?: string;
  position?: string;
};

export default function Photo({
  src,
  alt,
  caption,
  ratio = "aspect-[4/3]",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  position,
}: Props) {
  return (
    <figure>
      <div className={`relative overflow-hidden bg-mist ${ratio}`}>
        <Image
          src={src}
          alt={alt}
          fill
          placeholder="blur"
          sizes={sizes}
          className="object-cover"
          style={{ objectPosition: position ?? "center" }}
        />
      </div>
      {caption && <figcaption className="mt-2.5 text-base text-body">{caption}</figcaption>}
    </figure>
  );
}
