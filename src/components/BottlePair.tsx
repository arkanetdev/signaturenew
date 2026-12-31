import Image from 'next/image';

export function BottlePair({
  image,
  hoverImage,
  alt = '',
  className = '',
}: {
  image: string;
  hoverImage?: string;
  alt?: string;
  className?: string;
}) {
  return (
    <span className={'bottle-pair ' + className}>
      <Image src={image} alt={alt} width={360} height={420} unoptimized />
      {hoverImage && hoverImage !== image && (
        <Image src={hoverImage} alt="" aria-hidden width={400} height={420} unoptimized />
      )}
    </span>
  );
}
