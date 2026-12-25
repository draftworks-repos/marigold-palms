import React from 'react';

interface MarigoldProps {
  className?: string;
  size?: number;
  petalColor?: string;
  centerColor?: string;
  strokeColor?: string;
}

/**
 * Original layered SVG marigold blossom used as the resort emblem and editorial ornament.
 */
export function MarigoldMark({
  className = '',
  size = 28,
  petalColor = '#D9603B',
  centerColor = '#F5DC8C',
  strokeColor = '#3A2530',
}: MarigoldProps) {
  const outerPetals = Array.from({ length: 12 }, (_, i) => i * 30);
  const innerPetals = Array.from({ length: 8 }, (_, i) => i * 45 + 22.5);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g transform="translate(32 32)">
        {outerPetals.map((deg) => (
          <path
            key={`o-${deg}`}
            d="M0 -6 C-6 -14 -8 -24 0 -27 C8 -24 6 -14 0 -6 Z"
            fill={petalColor}
            fillOpacity="0.92"
            stroke={strokeColor}
            strokeWidth="1.2"
            transform={`rotate(${deg})`}
          />
        ))}
        {innerPetals.map((deg) => (
          <path
            key={`i-${deg}`}
            d="M0 -5 C-4.5 -10.5 -5.5 -17.5 0 -19.5 C5.5 -17.5 4.5 -10.5 0 -5 Z"
            fill={centerColor}
            stroke={strokeColor}
            strokeWidth="1.1"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="6" fill="#3A2530" />
        <circle cx="-1.5" cy="-1.5" r="1.4" fill="#FBF4E6" fillOpacity="0.65" />
      </g>
    </svg>
  );
}

interface BirdProps {
  className?: string;
  color?: string;
  flip?: boolean;
}

/**
 * Original SVG soaring coastal bird silhouette for hero and editorial accents.
 */
export function GlidingBird({
  className = '',
  color = '#3A2530',
  flip = false,
}: BirdProps) {
  return (
    <svg
      viewBox="0 0 110 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g transform={flip ? 'translate(110 0) scale(-1 1)' : undefined}>
        <path
          d="M4 18 C22 8 38 14 52 29 C58 24 68 12 88 8 C96 6 102 6 106 8 C90 12 78 21 67 34 C71 36 74 39 76 42 C68 39 60 39 54 41 C49 44 42 47 35 48 C41 42 44 37 45 33 C31 21 18 18 4 18 Z"
          fill={color}
          fillOpacity="0.88"
        />
        <path
          d="M12 16 C28 10 42 15 53 26"
          stroke="#FBF4E6"
          strokeWidth="1.1"
          strokeOpacity="0.45"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

/**
 * Smaller minimal twin-wing bird accent for compact slots and horizontal dividers.
 */
export function SmallBird({
  className = '',
  color = '#3A2530',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 60 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 16 C12 4 24 6 30 16 C37 5 49 3 57 12 C48 9 38 11 31 21 C24 11 13 11 3 16 Z"
        fill={color}
      />
    </svg>
  );
}
