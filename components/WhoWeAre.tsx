import Reveal from "@/components/Reveal";

export default function WhoWeAre() {
  return (
    <section id="who-we-are" className="bg-white">
      <Reveal>
        <div className="mx-auto flex max-w-3xl flex-col items-center px-8 py-16 text-center sm:px-14 sm:py-20 lg:px-8 lg:py-24">
          <h2 className="font-sans text-[28px] leading-tight font-normal tracking-tight text-[#163a63] sm:text-[34px]">
            About us
          </h2>
          <p className="mt-5 text-[15px] leading-[1.65] text-[#1e3348] sm:text-[16px]">
            The Puntland Development and Investment Bank (PDIB) is Puntland&apos;s
            leading development finance institution, dedicated to supporting
            sustainable economic growth. PDIB provides affordable short, medium-
            and long-term financing for businesses and infrastructure projects
            that create jobs, boost productivity, and strengthen the economy —
            unlocking investment and expanding financial inclusion, where
            investment meets development.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
