import { useEffect, useState } from 'react';
import { Trophy, X } from 'lucide-react';

export const AchievementNotification = ({ achievement, onClose }) => {
  const [show, setShow] = useState(false);
  
  useEffect(() => {
    // Trigger animation
    setTimeout(() => setShow(true), 100);
    
    // Auto-dismiss after 5 seconds
    const timer = setTimeout(() => {
      setShow(false);
      setTimeout(onClose, 300);
    }, 5000);
    
    return () => clearTimeout(timer);
  }, [onClose]);
  
  return (
    <div className={`
      fixed top-20 right-6 z-50
      max-w-sm
      transition-all duration-300 transform
      ${show ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}
    `}>
      <div className={`
        rounded-lg shadow-2xl overflow-hidden
        ${achievement.rare 
          ? 'bg-gradient-to-br from-purple-500 to-pink-500' 
          : 'bg-gradient-to-br from-primary-500 to-primary-600'
        }
        p-4
        animate-bounce
      `}>
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-12 h-12 bg-white rounded-full flex items-center justify-center text-3xl">
            {achievement.icon}
          </div>
          
          <div className="flex-1">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-white text-xs font-semibold uppercase tracking-wider mb-1">
                  Achievement Unlocked! {achievement.rare && '⭐'}
                </p>
                <h4 className="text-white font-bold text-lg leading-tight">
                  {achievement.title}
                </h4>
                <p className="text-white text-sm opacity-90 mt-1">
                  {achievement.description}
                </p>
              </div>
              
              <button
                onClick={() => {
                  setShow(false);
                  setTimeout(onClose, 300);
                }}
                className="text-white hover:text-gray-200 transition-colors flex-shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
        
        {achievement.rare && (
          <div className="mt-2 text-center">
            <span className="inline-block bg-white text-purple-600 text-xs font-bold px-3 py-1 rounded-full">
              🌟 RARE ACHIEVEMENT 🌟
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default AchievementNotification;

