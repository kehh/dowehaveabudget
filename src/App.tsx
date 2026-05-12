import { useState, useEffect } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const TARGET_DATE = new Date('2026-05-12T19:30:00+10:00'); // May 12, 2026, 7:30 PM AEST

function App() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());
  const [isReleased, setIsReleased] = useState(false);

  function calculateTimeLeft(): TimeLeft {
    const difference = +TARGET_DATE - +new Date();
    
    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      if (now >= TARGET_DATE) {
        setIsReleased(true);
        clearInterval(timer);
      } else {
        setTimeLeft(calculateTimeLeft());
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
      <h1 className="text-2xl md:text-3xl font-medium mb-8 tracking-tight">
        Do we have a budget?
      </h1>

      <div className="flex flex-col items-center">
        <div className={`text-[12rem] md:text-[20rem] font-black leading-none mb-8 ${isReleased ? 'text-green-600' : 'text-budget-blue'}`}>
          {isReleased ? 'YES' : 'NO'}
        </div>

        {!isReleased && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mt-4">
            <TimeUnit value={timeLeft.days} label="days" />
            <TimeUnit value={timeLeft.hours} label="hours" />
            <TimeUnit value={timeLeft.minutes} label="minutes" />
            <TimeUnit value={timeLeft.seconds} label="seconds" />
          </div>
        )}

        {isReleased && (
          <a
            href="https://budget.gov.au"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 px-8 py-4 bg-budget-blue text-white rounded-full font-bold text-xl hover:bg-opacity-90 transition-all uppercase tracking-widest"
          >
            Read the Budget
          </a>
        )}
      </div>

      <footer className="absolute bottom-8 text-sm opacity-50 flex flex-col items-center gap-2">
        <p>Targeting May 12, 2026 - 7:30 PM AEST</p>
        <p>Source: <a href="https://budget.gov.au" className="underline">budget.gov.au</a></p>
      </footer>
    </div>
  );
}

function TimeUnit({ value, label }: { value: number | undefined; label: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-4xl md:text-6xl font-bold">
        {value !== undefined ? String(value).padStart(2, '0') : '--'}
      </span>
      <span className="text-xs md:text-sm uppercase tracking-widest font-medium opacity-60">
        {label}
      </span>
    </div>
  );
}

export default App;
