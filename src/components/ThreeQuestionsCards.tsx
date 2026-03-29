"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const questions = [
  {
    number: "01",
    question: "Who is available right now?",
  },
  {
    number: "02",
    question: "Who has the right qualifications?",
  },
  {
    number: "03",
    question: "What assets can deploy?",
  },
];

export default function ThreeQuestionsCards() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6"
    >
      {questions.map((q, index) => (
        <motion.div
          key={q.number}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{
            duration: 0.6,
            delay: index * 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="bg-[#40514e]/60 border border-[#576d69]/30 rounded p-6 lg:p-8"
        >
          <span className="font-barlow-condensed text-4xl lg:text-5xl font-bold text-[#cbb26b]/30 block mb-3">
            {q.number}
          </span>
          <p className="font-alice text-lg lg:text-xl text-white leading-snug">
            {q.question}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
