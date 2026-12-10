import Link from "next/link";

export function PageHero({ title }: { title: string }) {
  return (
    <section className="bg-[linear-gradient(90deg,#127635_0%,#1d9e4a_100%)] py-10 text-white">
      <div className="mx-auto max-w-[1100px] px-4">
        <h1 className="font-heading text-2xl font-extrabold uppercase md:text-3xl">{title}</h1>
        <p className="mt-2 text-sm text-white/85">
          <Link href="/" className="hover:underline">
            Trang chủ
          </Link>
          <span className="px-2">/</span>
          <span>{title}</span>
        </p>
      </div>
    </section>
  );
}
