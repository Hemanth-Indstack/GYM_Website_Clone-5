export const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (d = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: d, ease: "easeOut" },
  }),
};

export const fadeDown = {
  hidden: { opacity: 0, y: -40 },
  visible: (d = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: d, ease: "easeOut" },
  }),
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: (d = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.9, delay: d, ease: "easeOut" },
  }),
};

export const flipInX = {
  hidden: { opacity: 0, rotateX: -20 },
  visible: (d = 0) => ({
    opacity: 1,
    rotateX: 0,
    transition: { duration: 1, delay: d, ease: "easeOut" },
  }),
};
export const fadeLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: (d = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.9,
      delay: d,
      ease: "easeOut",
    },
  }),
};

export const fadeRight = {
  hidden: { opacity: 0, x: 50 },
  visible: (d = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.9,
      delay: d,
      ease: "easeOut",
    },
  }),
};
export const popFromUp = {
  hidden: { opacity: 0, y: -60 },
  visible: (d = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      delay: d,
      ease: "easeOut",
    },
  }),
};

export const popFromDown = {
  hidden: { opacity: 0, y: 60 },
  visible: (d = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      delay: d,
      ease: "easeOut",
    },
  }),
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.2,
    },
  },
};

export const imageReveal = {
  hidden: {
    opacity: 0,
    scale: 1.15,
    y: 40,
  },
  visible: (d = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 1,
      delay: d,
      ease: "easeOut",
    },
  }),
};
