import { useEffect } from 'react';
import './splash.css';

const BALLOONS = [
  { left: '6%', delay: '0s', color: '#ff2d95', size: '5.4rem', duration: '7.5s' },
  { left: '16%', delay: '1.2s', color: '#ffe56a', size: '3.6rem', duration: '9s' },
  { left: '78%', delay: '0.4s', color: '#67e8f9', size: '4.8rem', duration: '8s' },
  { left: '88%', delay: '1.8s', color: '#c4b5fd', size: '3.2rem', duration: '6.8s' },
  { left: '70%', delay: '0.8s', color: '#fb7185', size: '2.6rem', duration: '10s' },
] as const;

type ConfettiKind = 'rect' | 'dot' | 'slash';

const CONFETTI_TABLE = `
8% 0s 6.2s #ff4d8d -22deg rect
14% 1.1s 7.4s #ffe56a 18deg dot
21% 0.4s 5.6s #67e8f9 40deg rect
28% 2.2s 8.1s #fff -8deg slash
35% 0.8s 6.8s #c4b5fd 12deg dot
42% 1.6s 7.9s #fb7185 -30deg rect
49% 0.2s 5.9s #ffe56a 26deg slash
56% 2.6s 8.4s #22d3ee -14deg dot
63% 1.3s 6.5s #ff2d95 8deg rect
71% 0.6s 7.2s #fff7c2 -36deg slash
78% 1.9s 5.4s #a78bfa 20deg dot
86% 0.9s 8.8s #f97316 -6deg rect
93% 2.1s 6.1s #ffe56a 32deg slash
4% 3s 7.7s #67e8f9 14deg dot
18% 3.4s 6.4s #ff4d8d -28deg rect
46% 2.8s 9s #fff 6deg slash
67% 3.2s 5.8s #fb7185 -16deg dot
82% 2.4s 7.6s #c4b5fd 24deg rect
`.trim();

function confettiKind(value: string): ConfettiKind {
  if (value === 'rect' || value === 'dot' || value === 'slash') return value;
  throw new Error(`Unknown confetti kind: ${value}`);
}

const CONFETTI = CONFETTI_TABLE.split('\n').map((row) => {
  const [left, delay, duration, color, rotate, kind] = row.split(' ');
  return {
    left: left ?? '',
    delay: delay ?? '',
    duration: duration ?? '',
    color: color ?? '',
    rotate: rotate ?? '',
    kind: confettiKind(kind ?? ''),
  };
});

const RIBBON = 'Happy Birth Yusur ✦ Happy Birth Yusur ✦ Happy Birth Yusur ✦ Happy Birth Yusur ✦ ';

export function SplashPage() {
  useEffect(() => {
    document.title = 'Happy Birth Yusur';
  }, []);

  return (
    <main className="splash">
      <div className="splash-sky" aria-hidden="true">
        <div className="splash-burst" />
        <div className="splash-glow splash-glow-left" />
        <div className="splash-glow splash-glow-right" />
        {BALLOONS.map((balloon) => (
          <span
            key={balloon.left}
            className="splash-balloon"
            style={{
              left: balloon.left,
              animationDelay: balloon.delay,
              animationDuration: balloon.duration,
              background: balloon.color,
              width: balloon.size,
              height: `calc(${balloon.size} * 1.18)`,
            }}
          />
        ))}
        {CONFETTI.map((piece) => (
          <span
            key={`${piece.left}-${piece.delay}`}
            className={`splash-confetti splash-confetti-${piece.kind}`}
            style={{
              left: piece.left,
              animationDelay: piece.delay,
              animationDuration: piece.duration,
              background: piece.color,
              color: piece.color,
              transform: `rotate(${piece.rotate})`,
            }}
          />
        ))}
      </div>

      <p className="splash-ribbon splash-ribbon-top" aria-hidden="true">
        <span>{RIBBON}</span>
        <span>{RIBBON}</span>
      </p>

      <h1 className="splash-title">
        <span className="splash-happy">Happy</span> <span className="splash-birth">Birth</span>{' '}
        <span className="splash-yusur">Yusur</span>
      </h1>

      <p className="splash-ribbon splash-ribbon-bottom" aria-hidden="true">
        <span>{RIBBON}</span>
        <span>{RIBBON}</span>
      </p>
    </main>
  );
}
