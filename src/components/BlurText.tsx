"use client";

import { Children, Fragment, isValidElement, cloneElement, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

interface BlurTextProps {
  children: ReactNode;
  className?: string;
  /** Delay before the first word starts animating (seconds) */
  delay?: number;
  /** Stagger between consecutive words (seconds) */
  stagger?: number;
  /** Duration of each word's blur-to-focus transition (seconds) */
  duration?: number;
  /** Animate immediately on mount (recommended for above-the-fold hero text) */
  immediate?: boolean;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

/**
 * Smooth Blur-By-Word text reveal animation.
 * Splits text nodes (including inside inline <span> elements) into words that
 * transition from slightly blurred & transparent to sharp focus with staggered timing.
 * Respects `prefers-reduced-motion` and causes zero layout shift.
 */
export function BlurText({
  children,
  className,
  delay = 0,
  stagger = 0.045,
  duration = 0.55,
  immediate = false,
}: BlurTextProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return className ? <span className={className}>{children}</span> : <>{children}</>;
  }

  let wordIndex = 0;

  const renderNode = (node: ReactNode, keyPrefix: string): ReactNode => {
    if (typeof node === "string" || typeof node === "number") {
      const str = String(node);
      const tokens = str.split(/(\s+)/);
      return tokens.map((token, idx) => {
        if (!token) return null;
        if (/^\s+$/.test(token)) {
          return <Fragment key={`${keyPrefix}-sp-${idx}`}>{token}</Fragment>;
        }
        const currentDelay = delay + wordIndex * stagger;
        wordIndex += 1;

        return (
          <motion.span
            key={`${keyPrefix}-w-${idx}`}
            className="blur-word"
            initial={{ opacity: 0, filter: "blur(8px)", y: 5 }}
            {...(immediate
              ? { animate: { opacity: 1, filter: "blur(0px)", y: 0 } }
              : {
                  whileInView: { opacity: 1, filter: "blur(0px)", y: 0 },
                  viewport: { once: true, amount: 0.2 },
                })}
            transition={{
              duration,
              delay: currentDelay,
              ease: EASE_OUT_EXPO,
            }}
          >
            {token}
          </motion.span>
        );
      });
    }

    if (Array.isArray(node)) {
      return node.map((child, idx) => (
        <Fragment key={`${keyPrefix}-arr-${idx}`}>{renderNode(child, `${keyPrefix}-${idx}`)}</Fragment>
      ));
    }

    if (isValidElement<{ children?: ReactNode }>(node)) {
      const childContent = node.props.children;
      if (childContent === undefined || childContent === null) {
        return node;
      }
      return cloneElement(
        node,
        { key: node.key ?? keyPrefix },
        Children.map(childContent, (c, idx) => renderNode(c, `${keyPrefix}-el-${idx}`)),
      );
    }

    return node;
  };

  const rendered = Children.map(children, (child, idx) => renderNode(child, `bt-${idx}`));

  return className ? <span className={className}>{rendered}</span> : <>{rendered}</>;
}
