interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = '' }: BrandMarkProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      {/* Icône de santé (cœur & onde de vitalité) en bronze mat */}
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="29"
          height="29"
          rx="2"
          fill="#23252A"
          stroke="#A67C52"
          strokeWidth="1.5"
        />
        <path
          d="M16 23.5C16 23.5 8.5 18.6 8.5 13.1C8.5 10.7 10.3 9 12.6 9C14.1 9 15.3 9.8 16 11C16.7 9.8 17.9 9 19.4 9C21.7 9 23.5 10.7 23.5 13.1C23.5 18.6 16 23.5 16 23.5Z"
          stroke="#C49A6C"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10.5 15.6H13.1L14.5 13L16.4 18L18.1 14.7L19.2 15.6H21.5"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <span className="font-display text-2xl font-extrabold tracking-wide text-white leading-none lowercase">
        furious<span className="text-[#C49A6C]">boost</span>fit
      </span>
    </span>
  );
}
