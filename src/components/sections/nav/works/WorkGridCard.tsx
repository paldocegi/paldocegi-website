import Link from "next/link";
import Image from "next/image";
import type { WorksGridItem } from "@/content/site";

export default function WorkGridCard({ item }: { item: WorksGridItem }) {
  return (
    <Link
      href={`/works#${item.key}`}
      className="
        group
        relative
        block
        overflow-hidden
        rounded-2xl
        aspect-[4/3]
        cursor-pointer
        transition-transform
        active:scale-[0.98]
      "
    >
      {/* Image */}
      <Image
        src={item.image}
        alt={item.title}
        fill
        className="
          object-cover
          transition
          duration-500
          ease-out
          will-change-transform
          grayscale
          md:grayscale-0
          md:group-hover:scale-105
          md:group-hover:grayscale
        "
      />

      {/* Overlay */}
      <div
        className="
          absolute inset-0
          bg-black/40
          opacity-100
          md:opacity-0
          transition
          duration-300
          md:group-hover:opacity-100
        "
      />

      {/* Title */}
      <div
        className="
          absolute inset-0
          flex items-center justify-center
          text-center
          px-5
          opacity-100
          md:opacity-0
          md:translate-y-3
          transition
          duration-300
          md:group-hover:opacity-100
          md:group-hover:translate-y-0
        "
      >
        <p
          className="
            whitespace-pre-line
            text-white
            text-[17px] md:text-xl
            font-semibold
            leading-[1.35]
            break-keep
          "
        >
          {item.title}
        </p>
      </div>
    </Link>
  );
}
