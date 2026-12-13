import Image from "next/image";

type Props = {
  title: string;
  text?: string;
  image?: string;
  credit?: string;
  focus?: number;
};

export default function PageHero({ title, text, image, credit, focus }: Props) {
  return (
    <section className="page-hero">
      {image && (
        <>
          <Image
            src={image}
            alt=""
            fill
            priority
            sizes="100vw"
            quality={75}
            className="page-hero-img"
            style={{ objectPosition: `50% ${focus ?? 50}%` }}
          />
          <div className="page-hero-shade" />
        </>
      )}

      <div className="page-hero-inner">
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>

      {credit && <span className="page-hero-credit">{credit}</span>}
    </section>
  );
}