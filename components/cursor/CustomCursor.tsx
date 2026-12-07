"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCustomCursor } from "@/hooks/useCustomCursor";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function CustomCursor() {
  const { position, variant, isVisible, isPressed, isTouch } = useCustomCursor();
  const prefersReducedMotion = useReducedMotion();

  if (isTouch || prefersReducedMotion) {
    return null;
  }

  const isHidden = !isVisible || variant === "hidden";
  const isView = variant === "view";
  const isButton = variant === "button";
  const isLink = variant === "link";
  const isText = variant === "text";

  const size = isView ? 76 : isText ? 56 : isButton || isLink ? 48 : 14;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-[99999] flex items-center justify-center font-display font-medium select-none will-change-transform"
      style={{
        borderRadius: "9999px",
        mixBlendMode: isView ? "normal" : "difference",
      }}
      animate={{
        x: position.x,
        y: position.y,
        translateX: "-50%",
        translateY: "-50%",
        width: size,
        height: size,
        backgroundColor: isView ? "#C8FF3D" : "#FFFFFF",
        scale: isHidden ? 0 : isPressed ? 0.85 : 1,
        opacity: isHidden ? 0 : 1,
      }}
      transition={{
        type: "spring",
        stiffness: 450,
        damping: 30,
        mass: 0.15,
      }}
    >
      <AnimatePresence>
        {isView && !isHidden && (
          <motion.span
            key="view-label"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.15 }}
            className="text-[11px] uppercase font-bold tracking-widest text-[#0A0A0A] select-none"
          >
            VIEW
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}


