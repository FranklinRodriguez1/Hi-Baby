import Image from "next/image";

export type ProductCardProps = {
  id: string;
  name: string;
  price: string;
  badge: string;
  imageUrl: string;
};

export default function ProductCard({ id, name, price, badge, imageUrl }: ProductCardProps) {
  return (
    <article
      data-product-id={id}
      className="cyber-glass ghost-outline-fuchsia cyber-transition group overflow-hidden rounded-xl border bg-white/70"
    >
      <div className="cyber-card-glow relative aspect-[4/3] overflow-hidden">
        <Image
          src={imageUrl}
          alt={name}
          fill
          unoptimized
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="object-cover object-center transition duration-200 ease-out group-hover:scale-[1.02]"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b1c30]/78 via-[#0b1c30]/20 to-transparent p-4">
          <p className="text-[0.66rem] font-bold tracking-[0.18em] text-[#00f8f8]">{badge}</p>
          <h3 className="mt-1 text-sm font-semibold tracking-[-0.03em] text-white">{name}</h3>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 px-4 py-4">
        <div>
          <p className="text-[0.65rem] font-semibold tracking-[0.16em] text-slate-500">
            PRECIO
          </p>
          <p className="mt-1 text-sm font-black tracking-[-0.04em] text-[#0b1c30]">{price}</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#00f8f8]" />
          <span className="h-2 w-2 rounded-full bg-[#a900a9]" />
        </div>
      </div>
    </article>
  );
}
