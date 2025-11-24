import { HelpCircle } from 'lucide-react';
import { useState } from 'react';

export const Tooltip = ({ content, children, position = 'top' }) => {
  const [show, setShow] = useState(false);
  
  const positionClasses = {
    top: 'bottom-full left-1/2 transform -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 transform -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 transform -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 transform -translate-y-1/2 ml-2',
  };
  
  const arrowClasses = {
    top: 'top-full left-1/2 transform -translate-x-1/2 -mt-1',
    bottom: 'bottom-full left-1/2 transform -translate-x-1/2 -mb-1 rotate-180',
    left: 'left-full top-1/2 transform -translate-y-1/2 -ml-1 rotate-90',
    right: 'right-full top-1/2 transform -translate-y-1/2 -mr-1 -rotate-90',
  };
  
  return (
    <div className="relative inline-block">
      <div 
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
        onClick={() => setShow(!show)}
        className="cursor-help inline-flex items-center"
      >
        {children || <HelpCircle className="w-4 h-4 text-gray-400 hover:text-gray-600 transition-colors" />}
      </div>
      {show && (
        <>
          <div 
            className="fixed inset-0 z-40"
            onClick={() => setShow(false)}
          />
          <div className={`absolute z-50 ${positionClasses[position]} px-3 py-2 bg-gray-900 text-white text-sm rounded-lg shadow-xl max-w-xs animate-fadeIn`}>
            <div className="leading-relaxed">{content}</div>
            <div className={`absolute ${arrowClasses[position]}`}>
              <div className="w-2 h-2 bg-gray-900 transform rotate-45"></div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Tooltip;

