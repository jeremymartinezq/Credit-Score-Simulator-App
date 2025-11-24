import { useState } from 'react';
import { ArrowRight, X, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import useSimulationStore from '../../store/useSimulationStore';

export const ComparisonView = ({ isOpen, onClose }) => {
  const {
    currentScore,
    result,
    utilization,
    paymentHistory,
    accountAge,
    inquiries,
  } = useSimulationStore();
  
  if (!isOpen || !result) return null;
  
  const beforeScore = currentScore;
  const afterScore = result.result_score;
  const scoreDiff = afterScore - beforeScore;
  
  const getChangeIcon = (change) => {
    if (change > 0) return <TrendingUp className="w-4 h-4 text-green-600" />;
    if (change < 0) return <TrendingDown className="w-4 h-4 text-red-600" />;
    return <Minus className="w-4 h-4 text-gray-400" />;
  };
  
  const getChangeColor = (change) => {
    if (change > 0) return 'text-green-600';
    if (change < 0) return 'text-red-600';
    return 'text-gray-600';
  };
  
  const factors = [
    { label: 'Credit Utilization', value: `${utilization}%`, impact: 'High' },
    { label: 'Payment History', value: `${paymentHistory}%`, impact: 'Critical' },
    { label: 'Credit Age', value: `${Math.floor(accountAge/12)}y ${accountAge%12}m`, impact: 'Medium' },
    { label: 'Hard Inquiries', value: inquiries, impact: 'Low' },
  ];
  
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        {/* Background overlay */}
        <div 
          className="fixed inset-0 transition-opacity bg-gray-900 bg-opacity-75"
          onClick={onClose}
        />

        {/* Modal panel */}
        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-5xl sm:w-full">
          {/* Header */}
          <div className="bg-gradient-to-r from-navy-700 to-primary-600 px-6 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-white mb-1">
                  Before & After Comparison
                </h3>
                <p className="text-white text-sm opacity-90">
                  See exactly how your simulation affects your credit score
                </p>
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
            {/* Score Comparison - Hero Section */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {/* Before */}
              <div className="text-center p-6 bg-gray-50 rounded-xl border-2 border-gray-200">
                <p className="text-sm font-semibold text-gray-600 mb-2">BEFORE</p>
                <p className="text-5xl font-bold text-gray-700 mb-2">{beforeScore}</p>
                <p className="text-xs text-gray-500">Current Credit Score</p>
              </div>
              
              {/* Arrow & Change */}
              <div className="flex flex-col items-center justify-center">
                <ArrowRight className="w-8 h-8 text-primary-600 mb-3" />
                <div className={`text-center px-4 py-2 rounded-lg ${
                  scoreDiff > 0 ? 'bg-green-100' : scoreDiff < 0 ? 'bg-red-100' : 'bg-gray-100'
                }`}>
                  <p className={`text-3xl font-bold ${getChangeColor(scoreDiff)}`}>
                    {scoreDiff > 0 ? '+' : ''}{scoreDiff}
                  </p>
                  <p className="text-xs font-semibold text-gray-600 mt-1">
                    {scoreDiff > 0 ? 'INCREASE' : scoreDiff < 0 ? 'DECREASE' : 'NO CHANGE'}
                  </p>
                </div>
              </div>
              
              {/* After */}
              <div className={`text-center p-6 rounded-xl border-2 ${
                scoreDiff > 0 
                  ? 'bg-green-50 border-green-500' 
                  : scoreDiff < 0 
                    ? 'bg-red-50 border-red-500' 
                    : 'bg-gray-50 border-gray-200'
              }`}>
                <p className="text-sm font-semibold text-gray-600 mb-2">AFTER</p>
                <p className={`text-5xl font-bold mb-2 ${
                  scoreDiff > 0 ? 'text-green-700' : scoreDiff < 0 ? 'text-red-700' : 'text-gray-700'
                }`}>
                  {afterScore}
                </p>
                <p className="text-xs text-gray-500">Projected Credit Score</p>
              </div>
            </div>
            
            {/* Impact Summary */}
            <div className="mb-6">
              <h4 className="text-lg font-bold text-navy-900 mb-3">What Changed?</h4>
              <div className="p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
                <p className="text-sm text-blue-900 leading-relaxed">
                  {result.insights 
                    ? (typeof result.insights === 'string' ? result.insights : result.insights[0])
                    : 'Your simulation has been processed. See the detailed breakdown below.'}
                </p>
              </div>
            </div>
            
            {/* Current Factors */}
            <div className="mb-6">
              <h4 className="text-lg font-bold text-navy-900 mb-3">Your Current Credit Profile</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {factors.map((factor, index) => (
                  <div key={index} className="p-4 bg-white border-2 border-gray-200 rounded-xl">
                    <p className="text-xs font-semibold text-gray-600 mb-1">{factor.label}</p>
                    <p className="text-2xl font-bold text-navy-900 mb-1">{factor.value}</p>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      factor.impact === 'Critical' ? 'bg-red-100 text-red-700' :
                      factor.impact === 'High' ? 'bg-orange-100 text-orange-700' :
                      factor.impact === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {factor.impact} Impact
                    </span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Insights */}
            {result.insights && (
              <div>
                <h4 className="text-lg font-bold text-navy-900 mb-3">Key Insights</h4>
                <div className="p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
                  <p className="text-sm text-blue-900 leading-relaxed whitespace-pre-line">
                    {typeof result.insights === 'string' ? result.insights : result.insights.join('\n')}
                  </p>
                </div>
              </div>
            )}
            
            {/* Score Range Visual */}
            <div className="mt-6 p-4 bg-gradient-to-r from-red-50 via-yellow-50 via-green-50 to-blue-50 rounded-xl border border-gray-200">
              <p className="text-xs font-semibold text-gray-600 mb-2 text-center">
                Credit Score Ranges
              </p>
              <div className="relative h-12">
                {/* Range bars */}
                <div className="absolute inset-0 flex">
                  <div className="flex-1 bg-red-200 border-r border-white"></div>
                  <div className="flex-1 bg-orange-200 border-r border-white"></div>
                  <div className="flex-1 bg-yellow-200 border-r border-white"></div>
                  <div className="flex-1 bg-green-200 border-r border-white"></div>
                  <div className="flex-1 bg-blue-200"></div>
                </div>
                
                {/* Score markers */}
                <div className="absolute inset-0 flex items-center justify-between px-2 text-xs font-bold text-gray-700">
                  <span>300</span>
                  <span>580</span>
                  <span>670</span>
                  <span>740</span>
                  <span>800</span>
                  <span>850</span>
                </div>
                
                {/* Before marker */}
                <div 
                  className="absolute top-0 transform -translate-x-1/2"
                  style={{ left: `${((beforeScore - 300) / 550) * 100}%` }}
                >
                  <div className="w-0.5 h-full bg-gray-600"></div>
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-gray-600 text-white text-xs font-bold px-2 py-1 rounded whitespace-nowrap">
                    Before: {beforeScore}
                  </div>
                </div>
                
                {/* After marker */}
                <div 
                  className="absolute top-0 transform -translate-x-1/2"
                  style={{ left: `${((afterScore - 300) / 550) * 100}%` }}
                >
                  <div className={`w-0.5 h-full ${scoreDiff > 0 ? 'bg-green-600' : scoreDiff < 0 ? 'bg-red-600' : 'bg-gray-600'}`}></div>
                  <div className={`absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-white text-xs font-bold px-2 py-1 rounded whitespace-nowrap ${
                    scoreDiff > 0 ? 'bg-green-600' : scoreDiff < 0 ? 'bg-red-600' : 'bg-gray-600'
                  }`}>
                    After: {afterScore}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-6 py-4">
            <button
              onClick={onClose}
              className="w-full btn-primary"
            >
              Close Comparison
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonView;

