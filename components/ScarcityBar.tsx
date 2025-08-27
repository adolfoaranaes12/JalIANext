'use client';

import { useState, useEffect } from 'react';
import dayjs from 'dayjs';

export default function ScarcityBar() {
  const [timeLeft, setTimeLeft] = useState('');
  const [spotsLeft, setSpotsLeft] = useState(5);

  useEffect(() => {
    const updateCountdown = () => {
      const endDate = process.env.NEXT_PUBLIC_PILOT_WINDOW_END;
      if (!endDate) return;

      const now = dayjs();
      const end = dayjs(endDate);
      const diff = end.diff(now, 'second');

      if (diff <= 0) {
        setTimeLeft('Offer expired');
        return;
      }

      const days = Math.floor(diff / (24 * 60 * 60));
      const hours = Math.floor((diff % (24 * 60 * 60)) / (60 * 60));
      const minutes = Math.floor((diff % (60 * 60)) / 60);

      if (days > 0) {
        setTimeLeft(`${days}d ${hours}h ${minutes}m`);
      } else if (hours > 0) {
        setTimeLeft(`${hours}h ${minutes}m`);
      } else {
        setTimeLeft(`${minutes}m`);
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gradient-to-r from-red-600 to-red-700 text-white py-3 px-4 rounded-lg shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center">
            <span className="text-2xl mr-2">🔥</span>
            <span className="font-semibold kit-glow-warning">
              Only {spotsLeft} pilot spots left this month
            </span>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <div className="text-sm opacity-90">Offer ends in</div>
            <div className="font-bold text-lg">{timeLeft}</div>
          </div>
          <div className="bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm font-medium">
            Limited Time
          </div>
        </div>
      </div>
    </div>
  );
}
