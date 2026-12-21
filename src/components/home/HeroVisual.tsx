import Image from "next/image";

/** Hero product photograph: the original photo with its background removed. */
export function HeroVisual() {
  return (
    // Negative bottom margin = how far the machine hangs below the banner: 40px phones, 70px tablets, 100px desktop
    <div className="relative -mb-10 md:-mb-[70px] lg:-mb-[100px] mx-auto flex w-full max-w-[820px] justify-center lg:mx-0 lg:justify-self-end">
      <div className="relative aspect-[708/917] h-[min(60svh,540px)] max-w-full lg:max-w-none lg:h-[min(80svh,880px)]">
        <Image
          src="/images/hero/semi-continuous-cutout.webp"
          alt="JB Brothers semi continuous steam sterilizer on its steel platform"
          fill
          priority
          fetchPriority="high"
          quality={95}
          sizes="(min-width: 1024px) 700px, 90vw"
          className="z-10 object-contain"
        />
      </div>
    </div>
  );
}
