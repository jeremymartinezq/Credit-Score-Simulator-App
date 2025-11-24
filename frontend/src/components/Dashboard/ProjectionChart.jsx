import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const ProjectionChart = ({ timeline }) => {
  const months = ['0', '6', '13', '16', '24'];
  
  // If timeline has 12 months, map to display points
  const dataPoints = timeline && timeline.length === 12 
    ? [timeline[0], timeline[5], timeline[8], timeline[10], timeline[11]]
    : [720, 740, 755, 765, 775]; // Default data

  const data = {
    labels: months,
    datasets: [
      {
        label: 'Credit Score',
        data: dataPoints,
        borderColor: '#0ea5e9',
        backgroundColor: 'rgba(14, 165, 233, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointRadius: 6,
        pointHoverRadius: 8,
        pointBackgroundColor: '#0ea5e9',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: '#0ea5e9',
        borderWidth: 1,
        displayColors: false,
        callbacks: {
          title: (context) => {
            return `Month ${context[0].label}`;
          },
          label: (context) => {
            return `Score: ${context.parsed.y}`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        title: {
          display: true,
          text: 'Months',
          color: '#6b7280',
          font: {
            size: 12,
            weight: 'bold',
          },
        },
      },
      y: {
        min: 680,
        max: 800,
        ticks: {
          stepSize: 20,
          callback: function(value) {
            return value;
          },
        },
        grid: {
          color: '#f3f4f6',
        },
        title: {
          display: true,
          text: 'Credit Score',
          color: '#6b7280',
          font: {
            size: 12,
            weight: 'bold',
          },
        },
      },
    },
  };

  return (
    <div className="h-80 w-full">
      <Line data={data} options={options} />
    </div>
  );
};

export default ProjectionChart;

