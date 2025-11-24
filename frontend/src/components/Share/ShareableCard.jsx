import { useState, useRef } from 'react';
import { Share2, Download, Copy, Twitter, Facebook, Linkedin, X } from 'lucide-react';
import html2canvas from 'html2canvas';

export const ShareableCard = ({ score, scoreChange, isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const cardRef = useRef(null);
  
  if (!isOpen) return null;
  
  const getScoreColor = (score) => {
    if (score >= 800) return 'from-green-500 to-emerald-600';
    if (score >= 740) return 'from-blue-500 to-cyan-600';
    if (score >= 670) return 'from-yellow-500 to-orange-500';
    if (score >= 580) return 'from-orange-500 to-red-500';
    return 'from-red-500 to-red-700';
  };
  
  const getScoreLabel = (score) => {
    if (score >= 800) return 'Exceptional';
    if (score >= 740) return 'Very Good';
    if (score >= 670) return 'Good';
    if (score >= 580) return 'Fair';
    return 'Poor';
  };
  
  const downloadAsImage = async () => {
    if (cardRef.current) {
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: '#ffffff',
        scale: 2,
      });
      
      const link = document.createElement('a');
      link.download = `credit-score-${score}.png`;
      link.href = canvas.toDataURL();
      link.click();
    }
  };
  
  const copyToClipboard = async () => {
    const text = `I just simulated my credit score on Smart Credit Score Simulator!\n\n🎯 Score: ${score}\n📈 Change: ${scoreChange > 0 ? '+' : ''}${scoreChange} points\n\nTry it yourself at: ${window.location.origin}`;
    
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  const shareToTwitter = () => {
    const text = `I just simulated my credit score: ${score} (${scoreChange > 0 ? '+' : ''}${scoreChange} points)!\n\nCheck out this Smart Credit Score Simulator 📊✨`;
    const url = window.location.origin;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
  };
  
  const shareToFacebook = () => {
    const url = window.location.origin;
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
  };
  
  const shareToLinkedIn = () => {
    const url = window.location.origin;
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
  };
  
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        {/* Background overlay */}
        <div 
          className="fixed inset-0 transition-opacity bg-gray-900 bg-opacity-75"
          onClick={onClose}
        />

        {/* Modal panel */}
        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary-600 to-purple-600 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Share2 className="w-6 h-6 text-white" />
                <h3 className="text-xl font-bold text-white">
                  Share Your Results
                </h3>
              </div>
              <button
                onClick={onClose}
                className="text-white hover:text-gray-200 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="px-6 py-6">
            {/* Shareable Card Preview */}
            <div 
              ref={cardRef}
              className="mb-6 p-8 bg-white rounded-xl border-2 border-gray-200 shadow-lg"
            >
              <div className="text-center">
                <div className="mb-4">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary-100 to-purple-100 rounded-full">
                    <span className="text-2xl">📊</span>
                    <span className="font-bold text-navy-900">Smart Credit Score Simulator</span>
                  </div>
                </div>
                
                <div className={`mx-auto w-48 h-48 rounded-full bg-gradient-to-br ${getScoreColor(score)} flex items-center justify-center mb-6 shadow-2xl`}>
                  <div className="text-center">
                    <div className="text-6xl font-bold text-white mb-2">
                      {score}
                    </div>
                    <div className="text-xl font-semibold text-white opacity-90">
                      {getScoreLabel(score)}
                    </div>
                  </div>
                </div>
                
                {scoreChange !== 0 && (
                  <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xl font-bold ${
                    scoreChange > 0 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-red-100 text-red-700'
                  }`}>
                    <span>{scoreChange > 0 ? '↑' : '↓'}</span>
                    <span>{scoreChange > 0 ? '+' : ''}{scoreChange} points</span>
                  </div>
                )}
                
                <div className="mt-6 text-sm text-gray-600">
                  <p>Understanding credit scores through simulation</p>
                  <p className="font-semibold text-primary-600 mt-2">{window.location.hostname}</p>
                </div>
              </div>
            </div>
            
            {/* Share Options */}
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-3">Share via:</h4>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <button
                  onClick={shareToTwitter}
                  className="flex items-center justify-center gap-2 p-3 bg-sky-50 hover:bg-sky-100 border-2 border-sky-200 rounded-xl transition-all"
                >
                  <Twitter className="w-5 h-5 text-sky-600" />
                  <span className="font-semibold text-sky-700">Twitter</span>
                </button>
                
                <button
                  onClick={shareToFacebook}
                  className="flex items-center justify-center gap-2 p-3 bg-blue-50 hover:bg-blue-100 border-2 border-blue-200 rounded-xl transition-all"
                >
                  <Facebook className="w-5 h-5 text-blue-600" />
                  <span className="font-semibold text-blue-700">Facebook</span>
                </button>
                
                <button
                  onClick={shareToLinkedIn}
                  className="flex items-center justify-center gap-2 p-3 bg-indigo-50 hover:bg-indigo-100 border-2 border-indigo-200 rounded-xl transition-all"
                >
                  <Linkedin className="w-5 h-5 text-indigo-600" />
                  <span className="font-semibold text-indigo-700">LinkedIn</span>
                </button>
                
                <button
                  onClick={copyToClipboard}
                  className="flex items-center justify-center gap-2 p-3 bg-gray-50 hover:bg-gray-100 border-2 border-gray-200 rounded-xl transition-all"
                >
                  <Copy className="w-5 h-5 text-gray-600" />
                  <span className="font-semibold text-gray-700">
                    {copied ? 'Copied!' : 'Copy Text'}
                  </span>
                </button>
              </div>
              
              <button
                onClick={downloadAsImage}
                className="w-full flex items-center justify-center gap-2 p-3 bg-gradient-to-r from-primary-500 to-purple-500 hover:from-primary-600 hover:to-purple-600 text-white font-semibold rounded-xl transition-all shadow-md hover:shadow-lg"
              >
                <Download className="w-5 h-5" />
                Download as Image
              </button>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-6 py-4">
            <p className="text-xs text-gray-600 text-center">
              💡 Tip: Download the card as an image to share on Instagram or save for your records!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShareableCard;

