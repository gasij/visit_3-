"use client";

import {
  alternateFly,
  popIn,
  revealHeading,
  staggerContainer,
  viewport,
} from "@/lib/motion";
import { motion } from "framer-motion";

const team = [
  { name: "Иван Жучков", role: "Lead Developer", initials: "ИЖ" },
  { name: "Артём Горчев", role: "Frontend Architect", initials: "АГ" },
  { name: "Вадим Белозеров", role: "Backend Engineer", initials: "ВБ" },
  { name: "Кирилл", role: "3D & Design", initials: "К" },
];

function TeamCard({ member, index }: { member: (typeof team)[0]; index: number }) {
  return (
    <motion.div
      className="group relative cursor-hover"
      variants={alternateFly(index)}
      whileHover={{ y: -12, scale: 1.03, rotate: index % 2 === 0 ? 2 : -2 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
    >
      <div className="relative border border-black bg-white p-6 transition-shadow duration-300 group-hover:shadow-[0_0_0_2px_#0047AB]">
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <motion.rect
            x="1"
            y="1"
            width="98"
            height="98"
            fill="none"
            stroke="#0047AB"
            strokeWidth="0.5"
            initial={{ pathLength: 0 }}
            whileHover={{ pathLength: 1 }}
            transition={{ duration: 0.6 }}
          />
        </svg>

        <motion.div
          className="relative mx-auto mb-6 flex h-32 w-32 items-center justify-center overflow-hidden bg-gradient-to-br from-gray-200 to-gray-400 grayscale"
          variants={popIn}
        >
          <span className="text-4xl font-bold text-white">{member.initials}</span>
        </motion.div>

        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-black">{member.name}</h3>
            <p className="mt-1 font-mono text-sm text-text-secondary">
              {member.role}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="online-pulse h-2 w-2 rounded-full bg-black" />
            <span className="font-mono text-sm text-text-secondary">
              В сети
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Team() {
  return (
    <section data-section="6" className="relative px-6 py-32">
      <motion.h2
        className="section-heading mb-20"
        variants={revealHeading}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        Команда
      </motion.h2>

      <motion.div
        className="mx-auto grid max-w-6xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        {team.map((member, i) => (
          <TeamCard key={member.name} member={member} index={i} />
        ))}
      </motion.div>
    </section>
  );
}
