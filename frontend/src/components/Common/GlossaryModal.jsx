import { X, Book } from 'lucide-react';
import { creditGlossary } from '../../data/creditGlossary';

export const GlossaryModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        {/* Background overlay */}
        <div 
          className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75"
          onClick={onClose}
        />

        {/* Modal panel */}
        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-3xl sm:w-full">
          {/* Header */}
          <div className="bg-gradient-to-r from-navy-700 to-primary-600 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Book className="w-6 h-6 text-white" />
                <h3 className="text-2xl font-bold text-white">
                  Credit Terms Glossary
                </h3>
              </div>
              <button
                onClick={onClose}
                className="text-white hover:text-gray-200 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <p className="text-white text-sm mt-1 opacity-90">
              Your guide to understanding credit score factors
            </p>
          </div>

          {/* Content */}
          <div className="px-6 py-4 max-h-96 overflow-y-auto">
            <div className="space-y-6">
              {Object.entries(creditGlossary).map(([term, info]) => (
                <div key={term} className="border-b border-gray-200 pb-4 last:border-b-0">
                  <h4 className="text-lg font-bold text-navy-900 mb-2">
                    {term}
                  </h4>
                  
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="font-semibold text-gray-700">Definition: </span>
                      <span className="text-gray-600">{info.definition}</span>
                    </div>
                    
                    <div>
                      <span className="font-semibold text-gray-700">Example: </span>
                      <span className="text-gray-600 italic">{info.example}</span>
                    </div>
                    
                    <div className="flex items-start gap-2">
                      <span className="font-semibold text-gray-700 whitespace-nowrap">Optimal Range: </span>
                      <span className="text-green-600 font-medium">{info.optimalRange}</span>
                    </div>
                    
                    <div className="bg-blue-50 border-l-4 border-blue-500 p-3 rounded">
                      <span className="font-semibold text-blue-900">Impact: </span>
                      <span className="text-blue-800">{info.impact}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-6 py-4">
            <button
              onClick={onClose}
              className="w-full btn-primary"
            >
              Got it, thanks!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlossaryModal;

