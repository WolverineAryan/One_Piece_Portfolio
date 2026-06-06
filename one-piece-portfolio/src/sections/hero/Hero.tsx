"use client";

import OceanScene from "@/components/three/OceanScene";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">

      <div className="absolute inset-0">
        <OceanScene />
      </div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center">

        <h1
          className="
          text-7xl
          md:text-9xl
          font-black
          tracking-widest
          "
        >
          PRANAV
        </h1>

        <p
          className="
          mt-6
          text-lg
          md:text-2xl
          text-zinc-300
          "
        >
          Designer • Developer • Leader
        </p>

      </div>
    </section>
  );
}