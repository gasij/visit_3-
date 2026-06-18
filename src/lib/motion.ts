import type { Transition, Variants } from "framer-motion";

export const ease = [0.22, 1, 0.36, 1] as const;

export const viewport = {
  once: true,
  amount: 0.12,
  margin: "0px 0px -60px 0px",
} as const;

export const spring: Transition = {
  type: "spring",
  stiffness: 70,
  damping: 16,
  mass: 0.9,
};

export const smooth: Transition = {
  duration: 0.9,
  ease,
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14, delayChildren: 0.08 },
  },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 90 },
  visible: {
    opacity: 1,
    y: 0,
    transition: spring,
  },
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -70 },
  visible: {
    opacity: 1,
    y: 0,
    transition: spring,
  },
};

export const slideLeft: Variants = {
  hidden: { opacity: 0, x: -120, rotate: -6 },
  visible: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: spring,
  },
};

export const slideRight: Variants = {
  hidden: { opacity: 0, x: 120, rotate: 6 },
  visible: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: spring,
  },
};

export const flyIn: Variants = {
  hidden: { opacity: 0, y: 140, scale: 0.82, rotate: -10 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: { ...spring, stiffness: 60 },
  },
};

export const flyInRight: Variants = {
  hidden: { opacity: 0, x: 100, y: 60, rotate: 8 },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    rotate: 0,
    transition: spring,
  },
};

export const flyInLeft: Variants = {
  hidden: { opacity: 0, x: -100, y: 60, rotate: -8 },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    rotate: 0,
    transition: spring,
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.75, y: 50 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: spring,
  },
};

export const revealHeading: Variants = {
  hidden: {
    opacity: 0,
    y: 80,
    clipPath: "inset(100% 0 0 0)",
  },
  visible: {
    opacity: 1,
    y: 0,
    clipPath: "inset(0% 0 0 0)",
    transition: { duration: 1, ease },
  },
};

export const popIn: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 200, damping: 14 },
  },
};

export function alternateFly(index: number): Variants {
  return index % 2 === 0 ? flyInLeft : flyInRight;
}

export function alternateSlide(index: number): Variants {
  return index % 2 === 0 ? slideLeft : slideRight;
}
