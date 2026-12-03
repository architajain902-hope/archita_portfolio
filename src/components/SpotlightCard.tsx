import {
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  staggerIndex?: number;
}

export function SpotlightCard({
  children,
  className = '',
  staggerIndex,
  onMouseMove,
  style,
  ...rest
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(
    staggerIndex === undefined || staggerIndex <= 2
  );

  useEffect(() => {
    if (revealed) return;
    const node = cardRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: '80px 0px', threshold: 0.05 }
    );

    observer.observe(node);

    // Safety fallback so cards never remain hidden in non-scrolling environments
    const fallbackTimer = window.setTimeout(() => {
      setRevealed(true);
    }, 900);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, [revealed]);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    event.currentTarget.style.setProperty('--spot-x', `${x}px`);
    event.currentTarget.style.setProperty('--spot-y', `${y}px`);
    onMouseMove?.(event);
  };

  const staggerStyle =
    staggerIndex !== undefined && revealed
      ? {
          animationDelay: `${Math.min(staggerIndex, 6) * 55}ms`,
          ...style,
        }
      : style;

  return (
    <div
      ref={cardRef}
      {...rest}
      style={staggerStyle}
      onMouseMove={handleMouseMove}
      className={`spotlight-card bento-spring ${
        staggerIndex !== undefined
          ? revealed
            ? 'animate-bento-in'
            : 'opacity-0 translate-y-2'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
