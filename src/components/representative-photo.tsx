import Image from "next/image";

export function RepresentativePhoto({ src, alt, className = "", sizes = "(max-width: 760px) 100vw, (max-width: 1200px) 50vw, 33vw", priority = false }: { src: string; alt: string; className?: string; sizes?: string; priority?: boolean }) {
  return (
    <span className={`representative-photo ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} loading={priority ? "eager" : "lazy"} />
      <span className="representative-photo-label" aria-hidden="true">Representative image</span>
    </span>
  );
}
