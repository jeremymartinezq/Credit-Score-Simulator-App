import { useEffect, useRef, useState } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import CountUp from 'react-countup';
import Confetti from 'react-confetti';

ChartJS.register(ArcElement, Tooltip, Legend);

const CreditScoreGauge = ({ score }) => {
  const [previousScore, setPreviousScore] = useState(score);
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });

  // Update window size for confetti
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Trigger confetti on milestone achievements
  useEffect(() => {
    if (score >= 800 && previousScore < 800) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
    }
    setPreviousScore(score);
  }, [score]);
  
  // Determine color based on score
  const getScoreColor = (score) => {
    if (score >= 800) return { color: '#10b981', label: 'Exceptional' };
    if (score >= 740) return { color: '#3b82f6', label: 'Very Good' };
    if (score >= 670) return { color: '#6366f1', label: 'Good' };
    if (score >= 580) return { color: '#f59e0b', label: 'Fair' };
    return { color: '#ef4444', label: 'Poor' };
  };

  const { color, label } = getScoreColor(score);

  // Calculate percentage for gauge (score range: 300-850)
  const percentage = ((score - 300) / (850 - 300)) * 100;

  const data = {
    datasets: [
      {
        data: [percentage, 100 - percentage],
        backgroundColor: [color, '#e5e7eb'],
        borderWidth: 0,
        circumference: 180,
        rotation: 270,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    cutout: '75%',
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: false,
      },
    },
  };

  return (
    <div className="relative">
      {/* Confetti for reaching 800+ */}
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={200}
        />
      )}
      
      <div className="w-full max-w-sm mx-auto">
        <Doughnut data={data} options={options} />
        
        {/* Score Display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ top: '40%' }}>
          <div className="text-6xl font-bold text-navy-900 transition-all duration-500" style={{ color }}>
            <CountUp
              start={previousScore}
              end={score}
              duration={2}
              separator=","
            />
          </div>
          <div className="text-lg font-semibold text-gray-600 mt-1">
            Credit Score
          </div>
          <div className="text-sm font-medium text-gray-500 mt-1">
            {label}
          </div>
        </div>
      </div>

      {/* Score Range Legend */}
      <div className="mt-6 grid grid-cols-2 gap-2 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <span className="text-gray-600">300-579: Poor</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-amber-500"></div>
          <span className="text-gray-600">580-669: Fair</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-indigo-600"></div>
          <span className="text-gray-600">670-739: Good</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-500"></div>
          <span className="text-gray-600">740-799: Very Good</span>
        </div>
        <div className="flex items-center gap-2 col-span-2">
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="text-gray-600">800-850: Exceptional</span>
        </div>
      </div>
    </div>
  );
};

export default CreditScoreGauge;

