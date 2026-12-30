import { useEffect, useState } from 'react';

/**
 * Mechanical odometer rolling counter that animates each numeric digit vertically.
 * Supports strings like "1240", "-7.8 kg", "92%", "4.9★", or formatted currency "3,750".
 */
export default function OdometerNumber({ value, trigger = true, className = '' }) {
  const [settled, setSettled] = useState(false);
  const str = String(value);

  useEffect(() => {
    if (!trigger) return;
    const id = requestAnimationFrame(() => setSettled(true));
    return () => cancelAnimationFrame(id);
  }, [trigger, str]);

  return (
    <span className={`inline-flex items-baseline tabular-nums ${className}`}>
      {str.split('').map((char, i) => {
        const isDigit = /[0-9]/.test(char);
        if (!isDigit) {
          return (
            <span key={`sep-${i}`} className="inline-block">
              {char}
            </span>
          );
        }

        const digit = Number(char);
        const offsetPercent = settled ? -(digit * 10) : 0;

        return (
          <span key={`digit-${i}-${str.length}`} className="odometer-digit-viewport">
            <span
              className="odometer-digit-track"
              style={{
                transform: `translateY(${offsetPercent}%)`,
                transitionDelay: `${i * 40}ms`,
              }}
            >
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                <span key={n} className="block h-[1.05em] leading-[1.05em] text-center">
                  {n}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}
