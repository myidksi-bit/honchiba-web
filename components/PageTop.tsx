import Image, { type StaticImageData } from "next/image";
import ClubTabs from "@/components/ClubTabs";

type Props = {
  title: React.ReactNode;
  lead?: React.ReactNode;
  image?: StaticImageData;
  alt?: string;
  position?: string;
  tabs?: boolean;
};

/** 안쪽 페이지의 머리. 제목은 흰 바탕에, 사진은 글자 없이 그 아래에 둔다. */
export default function PageTop({ title, lead, image, alt = "", position, tabs }: Props) {
  return (
    <>
      {tabs && <ClubTabs />}
      <div className="container-x grid items-end gap-x-10 gap-y-5 pt-12 pb-10 lg:grid-cols-12 lg:pt-20 lg:pb-14">
        <h1 className="title-1 text-pine lg:col-span-7">{title}</h1>
        {lead && <p className="max-w-xl font-sans text-body lg:col-span-5 lg:pb-2">{lead}</p>}
      </div>
      {image && (
        <div className="relative mx-auto h-[clamp(230px,40vw,600px)] w-full max-w-[1680px] overflow-hidden bg-mist">
          <Image
            src={image}
            alt={alt}
            fill
            priority
            placeholder="blur"
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: position ?? "center" }}
          />
        </div>
      )}
    </>
  );
}
