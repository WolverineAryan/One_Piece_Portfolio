"use client";

import { motion } from "framer-motion";

export default function IntroLoader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{
        duration: 2,
        delay: 3,
      }}
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black"
    >
      <div className="text-center">
        <h1 className="text-5xl font-black tracking-widest">
          GRAND LINE
        </h1>

        <p className="mt-4 text-zinc-400">
          Embark on the Journey
        </p>
      </div>
    </motion.div>
  );
}