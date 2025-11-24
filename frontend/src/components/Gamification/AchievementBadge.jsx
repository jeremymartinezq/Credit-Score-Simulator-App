export const AchievementBadge = ({ achievement, unlocked = false, size = 'md' }) => {
  const sizes = {
    sm: 'w-12 h-12 text-2xl',
    md: 'w-16 h-16 text-3xl',
    lg: 'w-20 h-20 text-4xl',
  };
  
  const textSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };
  
  return (
    <div className={`flex flex-col items-center ${unlocked ? 'opacity-100' : 'opacity-30'}`}>
      <div className={`
        ${sizes[size]}
        rounded-full
        flex items-center justify-center
        ${unlocked 
          ? achievement.rare 
            ? 'bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg' 
            : 'bg-gradient-to-br from-primary-500 to-primary-600 shadow-md'
          : 'bg-gray-200'
        }
        transition-all duration-300
        ${unlocked ? 'hover:scale-110 cursor-pointer hover-grow' : ''}
      `}>
        <span className="filter drop-shadow-md">
          {unlocked ? achievement.icon : '🔒'}
        </span>
      </div>
      <p className={`${textSizes[size]} font-semibold text-gray-800 mt-1 text-center max-w-24`}>
        {achievement.title}
      </p>
      {unlocked && achievement.rare && (
        <span className="text-xs font-bold text-purple-600 mt-0.5">
          RARE
        </span>
      )}
    </div>
  );
};

export default AchievementBadge;

