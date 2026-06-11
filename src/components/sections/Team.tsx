"use client";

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
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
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

        <div className="relative mx-auto mb-6 flex h-32 w-32 items-center justify-center overflow-hidden bg-gradient-to-br from-gray-200 to-gray-400 grayscale">
          <span className="text-4xl font-bold text-white">{member.initials}</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-black">{member.name}</h3>
            <p className="mt-1 font-mono text-xs text-text-secondary">
              {member.role}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="online-pulse h-2 w-2 rounded-full bg-black" />
            <span className="font-mono text-[10px] text-text-secondary">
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
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7 }}
      >
        Команда
      </motion.h2>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((member, i) => (
          <TeamCard key={member.name} member={member} index={i} />
        ))}
      </div>
    </section>
  );
}
