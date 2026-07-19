"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";

export function AnimatedNumber({
  value,
  duration = 1200,
  className,
}: {
  value: string;
  duration?: number;
  className?: string;
}) {
  const parsed = useMemo(() => {
    const match = value.match(/^(\d+)(\+?)$/);
    return {
      target: match ? Number(match[1]) : 0,
      suffix: match ? match[2] : "",
      hasCount: Boolean(match),
    };
  }, [value]);

  const [display, setDisplay] = useState(
    parsed.hasCount ? `0${parsed.suffix}` : value
  );
  const [visible, setVisible] = useState(false);
  const elementRef = useRef<HTMLSpanElement | null>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    if (!parsed.hasCount) {
      setDisplay(value);
      return;
    }

    const node = elementRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [parsed, value]);

  useEffect(() => {
    if (!visible || !parsed.hasCount) return;

    const start = performance.now();
    const target = parsed.target;

    const animate = (timestamp: number) => {
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 2);
      const current = Math.round(target * eased);
      setDisplay(`${current}${parsed.suffix}`);

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [visible, parsed, duration]);

  return (
    <span ref={elementRef} className={clsx(className)}>
      {display}
    </span>
  );
}
