import React, { useEffect, useRef, useState } from 'react';
import { Info } from 'lucide-react';
import { ILLUSTRATIVE_STATS, StatItem } from '../data/globalSellingData';

const AnimatedCounter: React.FC<{ item: StatItem; shouldAnimate: boolean }> = ({
  item,
  shouldAnimate,
}) => {
  const [displayValue, setDisplayValue] = useState<number>(item.value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !shouldAnimate || hasAnimated.current) {
      setDisplayValue(item.value);
      return;
    }

    hasAnimated.current = true;
    const duration = 900;
    const startTime = performance.now();

    let frameId: number;
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(item.value * eased);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(item.value);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [shouldAnimate, item.value]);

  const formatted =
    item.decimals && item.decimals > 0
      ? displayValue.toFixed(item.decimals)
      : Math.round(displayValue).toLocaleString('en-US');

  return (
    <span className="font-display font-extrabold tabular-nums text-[#FF6200] tracking-[-0.03em] leading-none text-[28px] md:text-[26px] lg:text-[34px] whitespace-nowrap">
      {item.prefix || ''}
      {formatted}
      {item.suffix}
    </span>
  );
};

export const StatsSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div id="stats" ref={sectionRef} className="mt-14 scroll-mt-24">
      {/* Warm Stone Rounded Card with Vertical Hairline Dividers (Matches Screenshot) */}
      <div className="bg-[#F7F5F0] rounded-2xl px-4 py-8 sm:px-6 lg:px-8 sm:py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 divide-y sm:divide-y-0 md:divide-x divide-[#161E27]/20">
          {ILLUSTRATIVE_STATS.map((stat) => (
            <div
              key={stat.id}
              className="py-5 sm:py-4 lg:py-1 px-4 text-center flex flex-col items-center justify-start"
            >
              <AnimatedCounter item={stat} shouldAnimate={inView} />
              <h3 className="mt-3 text-[13.5px] font-bold text-[#161E27] leading-snug">
                {stat.label}
              </h3>
              <p className="mt-1 text-[12px] text-[#334155] leading-relaxed max-w-[190px]">
                {stat.caption}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Transparent Illustrative Benchmark Notice */}
      <div className="mt-3.5 flex items-start gap-2 text-[11.5px] text-slate-500">
        <Info className="w-3.5 h-3.5 text-[#FF6200] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-snug">
          <strong className="font-semibold text-[#161E27]">Illustrative Sample Benchmarks:</strong>{' '}
          These editable numbers illustrate potential market scale for planning purposes only and do not represent verified marketplace statistics or guaranteed seller results.
        </p>
      </div>
    </div>
  );
};
