import { motion } from "motion/react";

export const fadeUp = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
  },
};

export const slideIn = {
  hidden: { opacity: 0, x: -12 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Stagger({ as = "div", children, className, ...props }) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.08, delayChildren: 0.05 },
        },
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      {...props}
    >
      {children}
    </Component>
  );
}

export function Item({ as = "div", children, className, variants = fadeUp, ...props }) {
  const Component = motion[as];
  return (
    <Component className={className} variants={variants} {...props}>
      {children}
    </Component>
  );
}
