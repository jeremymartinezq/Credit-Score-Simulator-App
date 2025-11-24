import Joyride, { STATUS } from 'react-joyride';
import { useState, useEffect } from 'react';

export const OnboardingTour = () => {
  const [runTour, setRunTour] = useState(false);
  
  useEffect(() => {
    // Check if user has seen the tour
    const hasSeenTour = localStorage.getItem('hasSeenTour');
    if (!hasSeenTour) {
      // Delay tour start to allow page to render
      const timer = setTimeout(() => {
        setRunTour(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);
  
  const steps = [
    {
      target: 'body',
      content: (
        <div>
          <h2 className="text-2xl font-bold mb-2">Welcome to Smart Credit Score Simulator! 🎉</h2>
          <p className="text-base">
            Let's take a quick tour to show you how to use this powerful credit education tool.
            This will only take 60 seconds!
          </p>
        </div>
      ),
      placement: 'center',
      disableBeacon: true,
    },
    {
      target: '.scenario-presets',
      content: (
        <div>
          <h3 className="text-lg font-bold mb-2">🎯 Start with Quick Scenarios</h3>
          <p>
            Click any scenario card to instantly load realistic credit profiles.
            Perfect for exploring different financial situations!
          </p>
        </div>
      ),
      placement: 'bottom',
    },
    {
      target: '.credit-factors',
      content: (
        <div>
          <h3 className="text-lg font-bold mb-2">🎚️ Adjust Credit Factors</h3>
          <p>
            Use these sliders to change credit factors like utilization and payment history.
            Hover over the <strong>?</strong> icons for detailed explanations!
          </p>
        </div>
      ),
      placement: 'right',
    },
    {
      target: '.action-buttons',
      content: (
        <div>
          <h3 className="text-lg font-bold mb-2">⚡ Simulate Major Events</h3>
          <p>
            Toggle these buttons to see the impact of life events like missing a payment
            or paying off debt.
          </p>
        </div>
      ),
      placement: 'right',
    },
    {
      target: '.run-simulation-btn',
      content: (
        <div>
          <h3 className="text-lg font-bold mb-2">▶️ Run Your Simulation</h3>
          <p>
            Click this button to calculate how your changes affect your credit score.
            Results appear instantly!
          </p>
        </div>
      ),
      placement: 'top',
    },
    {
      target: '.credit-gauge',
      content: (
        <div>
          <h3 className="text-lg font-bold mb-2">📊 Your Credit Score</h3>
          <p>
            Watch your credit score update here with smooth animations.
            Reach 800+ and you'll see confetti! 🎊
          </p>
        </div>
      ),
      placement: 'bottom',
    },
    {
      target: '.projection-chart',
      content: (
        <div>
          <h3 className="text-lg font-bold mb-2">📈 12-Month Projection</h3>
          <p>
            This chart shows how your score could change over the next year
            based on your current factors.
          </p>
        </div>
      ),
      placement: 'top',
    },
    {
      target: 'body',
      content: (
        <div>
          <h2 className="text-2xl font-bold mb-2">🚀 You're All Set!</h2>
          <p className="text-base mb-3">
            Start by selecting a scenario or adjusting the sliders, then hit "Run Simulation"
            to see the magic happen!
          </p>
          <p className="text-sm text-gray-600">
            <strong>Pro tip:</strong> Check out the Credit Glossary button for detailed explanations
            of all credit terms.
          </p>
        </div>
      ),
      placement: 'center',
    },
  ];
  
  const handleJoyrideCallback = (data) => {
    const { status } = data;
    const finishedStatuses = [STATUS.FINISHED, STATUS.SKIPPED];
    
    if (finishedStatuses.includes(status)) {
      localStorage.setItem('hasSeenTour', 'true');
      setRunTour(false);
    }
  };
  
  return (
    <Joyride
      steps={steps}
      run={runTour}
      continuous
      showProgress
      showSkipButton
      callback={handleJoyrideCallback}
      styles={{
        options: {
          primaryColor: '#0ea5e9',
          zIndex: 10000,
          arrowColor: '#fff',
          backgroundColor: '#fff',
          overlayColor: 'rgba(0, 0, 0, 0.5)',
          textColor: '#1f2937',
        },
        buttonNext: {
          backgroundColor: '#0ea5e9',
          fontSize: 14,
          borderRadius: '0.5rem',
          padding: '10px 20px',
        },
        buttonBack: {
          color: '#6b7280',
          marginRight: 10,
        },
        buttonSkip: {
          color: '#6b7280',
        },
        tooltip: {
          borderRadius: '0.75rem',
          padding: 20,
        },
        tooltipContent: {
          padding: '10px 0',
        },
      }}
      locale={{
        back: 'Previous',
        close: 'Close',
        last: 'Finish',
        next: 'Next',
        skip: 'Skip Tour',
      }}
    />
  );
};

export default OnboardingTour;

