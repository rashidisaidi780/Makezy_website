interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
}

export default function Logo({ size = 'md' }: LogoProps) {
  const sizeMap = {
    sm: 'h-40 w-40',
    md: 'h-40 w-40',
    lg: 'h-30 w-30',
  };

  return (
    <div className="flex items-center space-x-3 cursor-pointer">
      <img 
        src="/makezy_logo.png" 
        alt="Makezy Logo"
        className={`${sizeMap[size]} object-contain`}
      />
      <div>
        <span className="text-2xl font-bold text-white">
          Makezy
        </span>
        <p className="text-xs font-semibold text-yellow-400">Tech Innovation</p>
      </div>
    </div>
  );
}
