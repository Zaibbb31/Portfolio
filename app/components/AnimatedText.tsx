"use client";

import { Children, Fragment, isValidElement, type ReactElement, type ReactNode } from "react";
import { motion, MotionConfig, type Variants } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

type TextTag = "h1" | "h2" | "h3" | "p" | "span";

const containerVariants = (stagger: number, delay: number): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

const wordVariants: Variants = {
  hidden: { opacity: 0, y: "0.35em", filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: EASE },
  },
};

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE, delay },
  }),
};

/** Honours the OS "reduce motion" setting for every animation below it. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

function splitWords(children: ReactNode): ReactNode[] {
  const out: ReactNode[] = [];
  Children.toArray(children).forEach((child, i) => {
    if (typeof child === "string" || typeof child === "number") {
      String(child)
        .split(/(\s+)/)
        .forEach((part, j) => {
          if (part === "") return;
          out.push(/^\s+$/.test(part) ? " " : <Word key={`${i}-${j}`}>{part}</Word>);
        });
    } else if (isValidElement(child)) {
      if (child.type === Fragment) {
        out.push(...splitWords((child as ReactElement<{ children?: ReactNode }>).props.children));
      } else if (child.type === "br") {
        out.push(child);
      } else {
        out.push(<Word key={`el-${i}`}>{child}</Word>);
      }
    }
  });
  return out;
}

function Word({ children }: { children: ReactNode }) {
  return (
    <motion.span variants={wordVariants} className="inline-block will-change-transform">
      {children}
    </motion.span>
  );
}

interface RevealTextProps {
  as?: TextTag;
  className?: string;
  children: ReactNode;
  /** Seconds between each word. */
  stagger?: number;
  delay?: number;
  /** Animate on mount instead of when scrolled into view. */
  immediate?: boolean;
}

/**
 * Word-by-word reveal (fade + rise + de-blur). Plain strings are split into
 * words; inline elements such as <span> are kept whole and animate as one word.
 */
export function RevealText({
  as = "p",
  className,
  children,
  stagger = 0.05,
  delay = 0,
  immediate = false,
}: RevealTextProps) {
  const Tag = motion[as];
  const trigger = immediate
    ? { animate: "visible" }
    : { whileInView: "visible", viewport: { once: true, margin: "0px 0px -10% 0px" } };

  return (
    <Tag
      className={className}
      initial="hidden"
      {...trigger}
      variants={containerVariants(stagger, delay)}
    >
      {splitWords(children)}
    </Tag>
  );
}

type BlockTag = "div" | "ul" | "li" | "p" | "span" | "footer";

interface FadeUpProps {
  as?: BlockTag;
  className?: string;
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
}

/** Fades a block of text up into place once it enters the viewport. */
export function FadeUp({ as = "div", className, children, delay = 0, immediate = false }: FadeUpProps) {
  const Tag = motion[as];
  const trigger = immediate
    ? { animate: "visible" }
    : { whileInView: "visible", viewport: { once: true, margin: "0px 0px -10% 0px" } };

  return (
    <Tag
      className={className}
      initial="hidden"
      {...trigger}
      variants={fadeUpVariants}
      custom={delay}
    >
      {children}
    </Tag>
  );
}

interface StaggerListProps {
  as?: "ul" | "div";
  className?: string;
  children: ReactNode;
  stagger?: number;
}

/** Parent for <StaggerItem>s: children fade up one after another. */
export function StaggerList({ as = "ul", className, children, stagger = 0.08 }: StaggerListProps) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      variants={containerVariants(stagger, 0)}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({
  as = "li",
  className,
  children,
}: {
  as?: "li" | "div";
  className?: string;
  children: ReactNode;
}) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={fadeUpVariants}>
      {children}
    </Tag>
  );
}
