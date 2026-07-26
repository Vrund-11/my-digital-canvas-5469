export function FloatingShapes() {
  return (
    <>
      {/* Blue zigzag top-left */}
      <div className="absolute -top-6 -left-4 sm:-left-10 animate-float-slow z-10">
        <svg width="90" height="90" viewBox="0 0 100 100" fill="none">
          <path d="M10 60 L30 30 L50 60 L70 30 L90 60 L90 78 L70 48 L50 78 L30 48 L10 78 Z" fill="#3B82F6" />
          <path d="M10 60 L30 30 L50 60 L70 30 L90 60 L90 78 L70 48 L50 78 L30 48 L10 78 Z" fill="#60A5FA" opacity="0.5" transform="translate(3,3)" />
        </svg>
      </div>
      {/* Pink square bottom-left */}
      <div className="absolute bottom-8 -left-4 sm:-left-6 animate-float-mid z-10">
        <svg width="80" height="80" viewBox="0 0 100 100" fill="none">
          <rect x="15" y="15" width="70" height="70" rx="8" fill="#EC4899" transform="rotate(15 50 50)" />
          <rect x="27" y="27" width="46" height="46" rx="6" fill="#F8FAFC" transform="rotate(15 50 50)" />
        </svg>
      </div>
      {/* Red ring top-right */}
      <div className="absolute -top-2 -right-2 sm:-right-6 animate-float-mid z-10">
        <svg width="90" height="90" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="34" stroke="#EF4444" strokeWidth="14" />
          <circle cx="50" cy="50" r="34" stroke="#FCA5A5" strokeWidth="4" opacity="0.6" />
        </svg>
      </div>
      {/* Yellow triangle bottom-right */}
      <div className="absolute -bottom-4 -right-2 sm:-right-8 animate-float-slow z-10">
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
          <path d="M50 15 L88 82 L12 82 Z" fill="#F59E0B" />
          <path d="M50 30 L74 74 L26 74 Z" fill="#FBBF24" opacity="0.5" />
        </svg>
      </div>
    </>
  );
}
