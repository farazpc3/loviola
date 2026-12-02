import { cn } from '@/lib/utils';

export default function Logo({
  className = 'h-10 w-auto',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={cn('text-gray-900 dark:text-gray-100', className)}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Shop Horny"
    >
      <defs>
        <linearGradient id="brandGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF8A65" />
          <stop offset="100%" stopColor="#E91E63" />
        </linearGradient>
      </defs>

      {/* 
        ARTISTIC BORDERING POLYGON 
        This organic shape frames the text. 
        It has rounded corners and a slight tilt for a dynamic look.
      */}
      <path
        d="M 25,15 
           C 50,5 80,10 100,25 
           C 115,40 115,75 100,95 
           C 85,115 45,115 20,100 
           C 5,85 5,35 25,15 Z"
        fill="none"
        stroke="url(#brandGradient)"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="rotate(-3 60 60)"
      />

      {/* 
        TEXT GROUP 
        Stacked vertically and centered inside the polygon.
      */}
      <g>
        {/* "Shop" - Bold & Dominant */}
        <text
          x="60"
          y="55"
          textAnchor="middle"
          fontFamily="'Inter', 'Helvetica Neue', 'Segoe UI', sans-serif"
          fontWeight="900"
          fontSize="32"
          fill="currentColor"
          letterSpacing="-1"
        >
          Shop
        </text>

        {/* "Horny" - Light & Elegant */}
        <text
          x="60"
          y="80"
          textAnchor="middle"
          fontFamily="'Inter', 'Helvetica Neue', 'Segoe UI', sans-serif"
          fontWeight="300"
          fontSize="22"
          fill="currentColor"
          letterSpacing="2"
        >
          Horny
        </text>
      </g>

      {/* Artistic Accent: A small spark/dot at the bottom right of the polygon */}
      <circle cx="95" cy="90" r="4" fill="url(#brandGradient)" />
    </svg>
  );
}
